import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import { compile, createProcessor } from "@mdx-js/mdx";
import { MESSAGES_FILE, routing, type Locale } from "@/i18n/routing";
import { ContentError, formatZodIssues, parseProjectFile } from "./frontmatter";
import { classifyHref, projectSlugOf } from "./href";
import { CV_MAX_BYTES, CV_SOURCE_FILES } from "./cv";
import { contentLabel } from "./load";
import {
  MDX_COMPONENTS,
  PROJECT_INVARIANT_KEYS,
  SECTION_COUNT,
  SLUG_PATTERN,
  SVG_ELEMENTS,
  siteSchema,
  type Project,
  type SiteContent,
} from "./schema";
import { diffShape } from "./shape";

export type CheckOptions = {
  contentDir: string;
  publicDir: string;
};

type Entry = { name: string; isDirectory: boolean };

async function listEntries(dir: string): Promise<Entry[] | null> {
  try {
    const entries = await readdir(dir, { withFileTypes: true });
    return entries.map((entry) => ({ name: entry.name, isDirectory: entry.isDirectory() }));
  } catch {
    return null;
  }
}

async function exists(file: string): Promise<boolean> {
  try {
    return (await stat(file)).isFile();
  } catch {
    return false;
  }
}

/** JSON com as chaves ordenadas, para comparar valores sem depender da ordem. */
function canonical(value: unknown): string {
  return JSON.stringify(value, (_key, item: unknown) =>
    item !== null && typeof item === "object" && !Array.isArray(item)
      ? Object.fromEntries(Object.entries(item).sort(([a], [b]) => a.localeCompare(b)))
      : item,
  );
}

function firstLine(message: string): string {
  return message.split("\n")[0];
}

function problemsOf(error: unknown, label: string): string[] {
  if (error instanceof ContentError) return error.details.map((detail) => `${error.file}: ${detail}`);
  return [`${label}: ${error instanceof Error ? firstLine(error.message) : String(error)}`];
}

function projectInvariants(project: Project): Record<string, unknown> {
  const picked: Record<string, unknown> = {};
  for (const key of PROJECT_INVARIANT_KEYS) picked[key] = project[key];
  picked.screenshots = project.screenshots.map((shot) => ({ src: shot.src, width: shot.width, height: shot.height }));
  return picked;
}

/** Nó da árvore mdast/MDX, só com o que as regras do corpo leem. */
type BodyNode = {
  type: string;
  name?: string | null;
  depth?: number;
  url?: string;
  value?: unknown;
  attributes?: { type: string; name?: string; value?: unknown }[];
  children?: BodyNode[];
};

type Context = {
  /** Pai direto; `undefined` só para os filhos da raiz. */
  parent?: BodyNode;
  /** Se um `Diagram` pode aparecer aqui sem sair dentro de um parágrafo ou de um título. */
  block: boolean;
  /** Nome do elemento JSX mais próximo acima, a partir do `Diagram`; `undefined` fora de um diagrama. */
  element?: string;
  /** Dentro de um `<svg>` de um diagrama. */
  inSvg: boolean;
};

const MARKDOWN_NODES = new Set([
  "heading",
  "paragraph",
  "text",
  "emphasis",
  "strong",
  "inlineCode",
  "code",
  "blockquote",
  "list",
  "listItem",
  "link",
  "break",
  "thematicBreak",
]);

/** Nós que podem conter um `Diagram` (o parágrafo, só quando é formado por JSX e espaço). */
const BLOCK_CONTAINERS = new Set(["blockquote", "list", "listItem"]);

const FORBIDDEN_ATTRIBUTES = new Set(["href", "xlinkhref", "xlink:href", "src", "style", "dangerouslysetinnerhtml"]);

const MESSAGES = {
  image: "imagem no corpo não é permitida; use `screenshots` no front matter",
  reference: "use link em linha `[texto](url)`",
  expression: "expressões `{…}` não são permitidas no corpo",
  esm: "o corpo não pode ter import nem export",
  nestedHeading: "título só na raiz do corpo",
  diagramTitle: "`<Diagram>` precisa de `title`",
  diagramBlock: "`<Diagram>` precisa ficar sozinho num bloco, com linha em branco antes e depois",
  diagramText: "no diagrama, escreva o texto numa linha: `<text>Rótulo</text>`",
};

function isElement(node: BodyNode): boolean {
  return node.type === "mdxJsxFlowElement" || node.type === "mdxJsxTextElement";
}

/** Texto só de espaço em branco no sentido do HTML (o mesmo critério com que o MDX desembrulha parágrafos). */
function isBlank(node: BodyNode): boolean {
  return node.type === "text" && /^[\t\n\f\r ]*$/.test(String(node.value));
}

function onlyElements(paragraph: BodyNode): boolean {
  return (paragraph.children ?? []).every((child) => child.type === "mdxJsxTextElement" || isBlank(child));
}

function checkAttributes(node: BodyNode, report: (message: string) => void): void {
  for (const attribute of node.attributes ?? []) {
    if (attribute.type !== "mdxJsxAttribute") {
      report(`atributo \`{${String(attribute.value)}}\` não permitido no corpo`);
      continue;
    }
    const name = attribute.name ?? "";
    const lower = name.toLowerCase();
    const value = attribute.value;
    const textOrEmpty = value === null || value === undefined || typeof value === "string";
    // O escape de CSS (barra invertida) esconderia um `url(`.
    const unsafeValue = typeof value === "string" && (/url\((?!#)/i.test(value) || value.includes("\\"));
    if (!textOrEmpty || unsafeValue || FORBIDDEN_ATTRIBUTES.has(lower) || lower.startsWith("on")) {
      report(`atributo \`${name}\` não permitido no corpo`);
    }
  }
}

function elementAllowed(name: string, context: Context): boolean {
  const component = (MDX_COMPONENTS as readonly string[]).includes(name);
  if (context.element === undefined) return component;
  if (context.inSvg) return (SVG_ELEMENTS as readonly string[]).includes(name);
  return name === "svg";
}

/**
 * Regras do corpo de um estudo de caso, sobre a árvore inteira. JSX escrito à mão não passa pelo mapa de
 * componentes e sairia cru no HTML, por isso as listas de nós, elementos e atributos são positivas.
 * Devolve os problemas e os slugs citados em links internos, conferidos depois de ler todos os projetos.
 */
function walkBody(nodes: BodyNode[]): { problems: string[]; linkedSlugs: string[] } {
  const problems = new Set<string>();
  const linkedSlugs = new Set<string>();
  const report = (message: string) => problems.add(message);

  function visit(node: BodyNode, context: Context): void {
    const { parent } = context;
    const inDiagram = context.element !== undefined;
    let refused = false;
    const refuse = (message: string) => {
      report(message);
      refused = true;
    };

    if (node.type === "image" || node.type === "imageReference" || (isElement(node) && node.name === "img")) {
      refuse(MESSAGES.image);
    } else if (["definition", "linkReference", "footnoteReference", "footnoteDefinition"].includes(node.type)) {
      refuse(MESSAGES.reference);
    } else if (node.type === "mdxFlowExpression" || node.type === "mdxTextExpression") {
      refuse(MESSAGES.expression);
    } else if (node.type === "mdxjsEsm") {
      refuse(MESSAGES.esm);
    } else if (node.type === "heading" && parent !== undefined) {
      refuse(MESSAGES.nestedHeading);
    } else if (node.type === "link") {
      const url = node.url ?? "";
      if (classifyHref(url) === "invalid") {
        refuse(
          `link \`${url}\` fora dos formatos permitidos (\`https://…\`, \`/projetos\`, \`/sobre\`, \`/contato\` ou \`/projetos/<slug>\`)`,
        );
      } else {
        const slug = projectSlugOf(url);
        if (slug !== null) linkedSlugs.add(slug);
      }
    }

    if (isElement(node)) {
      const name = node.name ?? "";
      if (name !== "img") {
        if (!elementAllowed(name, context)) report(`elemento \`<${name}>\` não permitido no corpo`);
        checkAttributes(node, report);
      }
      if (name === "Diagram" && !inDiagram) {
        const title = node.attributes?.find((item) => item.name === "title")?.value;
        if (typeof title !== "string" || title.trim() === "") report(MESSAGES.diagramTitle);
        if (!context.block) report(MESSAGES.diagramBlock);
      }
    } else if (!refused && inDiagram) {
      const label = node.type === "text" && parent?.type === "mdxJsxTextElement" && context.element !== "Diagram";
      const wrapper = node.type === "paragraph" && onlyElements(node);
      if (!isBlank(node) && !label && !wrapper) report(MESSAGES.diagramText);
    } else if (!refused && !MARKDOWN_NODES.has(node.type)) {
      report(`\`${node.type}\` não é permitido no corpo`);
    }

    const element = isElement(node) && (inDiagram || node.name === "Diagram") ? (node.name ?? "") : context.element;
    // O parágrafo só de JSX some na compilação: o que está dentro dele continua em posição de bloco.
    const keepsBlock =
      isElement(node) || BLOCK_CONTAINERS.has(node.type) || (node.type === "paragraph" && onlyElements(node));
    const block = context.block && keepsBlock;
    const inSvg = context.inSvg || (inDiagram && isElement(node) && node.name === "svg");
    for (const child of node.children ?? []) visit(child, { parent: node, block, element, inSvg });
  }

  for (const node of nodes) visit(node, { block: true, inSvg: false });
  return { problems: [...problems], linkedSlugs: [...linkedSlugs] };
}

async function checkBody(project: Project, label: string): Promise<{ problems: string[]; linkedSlugs: string[] }> {
  if (!project.featured) {
    const problems = project.body.trim() === "" ? [] : [`${label}: o corpo precisa ficar vazio quando featured é false`];
    return { problems, linkedSlugs: [] };
  }
  try {
    await compile(project.body);
  } catch (error) {
    const message = firstLine(error instanceof Error ? error.message : String(error));
    return { problems: [`${label}: MDX inválido: ${message}`], linkedSlugs: [] };
  }
  const tree = createProcessor({ format: "mdx" }).parse(project.body);
  const nodes = tree.children as unknown as BodyNode[];
  const problems: string[] = [];
  const sections = nodes.filter((node) => node.type === "heading" && node.depth === 2).length;
  if (sections !== SECTION_COUNT) {
    problems.push(`${label}: o corpo precisa ter exatamente ${SECTION_COUNT} títulos \`##\` (tem ${sections})`);
  }
  if (nodes.some((node) => node.type === "heading" && node.depth === 1)) {
    problems.push(`${label}: o corpo não pode ter título \`#\` (o h1 da página vem de title)`);
  }
  const walked = walkBody(nodes);
  problems.push(...walked.problems.map((message) => `${label}: ${message}`));
  return { problems, linkedSlugs: walked.linkedSlugs };
}

type BodyLink = { label: string; source: Project; slug: string };

/** Segunda passada: o alvo de cada link `/projetos/<slug>` precisa ter página, em qualquer modo. */
function checkBodyLinks(links: BodyLink[], slugs: string[], projects: Map<string, Project>): string[] {
  return links.flatMap(({ label, source, slug }) => {
    const prefix = `${label}: link para \`/projetos/${slug}\`:`;
    if (!slugs.includes(slug)) return [`${prefix} o projeto não existe`];
    const target = projects.get(slug);
    // Alvo que não pôde ser lido já tem o próprio problema na lista.
    if (!target) return [];
    if (!target.featured) return [`${prefix} o projeto não é destaque e não tem página`];
    if (target.hideWhenConservative && !source.hideWhenConservative) {
      return [`${prefix} o projeto fica oculto no modo conservador, e este não (o link quebraria)`];
    }
    return [];
  });
}

async function checkScreenshots(project: Project, label: string, publicDir: string): Promise<string[]> {
  const problems: string[] = [];
  for (const shot of project.screenshots) {
    const [, , slug] = shot.src.split("/");
    if (slug !== project.slug) {
      problems.push(`${label}: a captura ${shot.src} deveria estar em /projects/${project.slug}/`);
    }
    if (!(await exists(path.join(publicDir, ...shot.src.split("/"))))) {
      problems.push(`${label}: a captura ${shot.src} não existe em ${path.basename(path.resolve(publicDir))}/`);
    }
  }
  return problems;
}

async function checkProjects(contentDir: string, publicDir: string, problems: string[]): Promise<string[]> {
  const projectsDir = path.join(contentDir, "projects");
  const entries = await listEntries(projectsDir);
  if (entries === null) {
    problems.push(`${contentLabel(contentDir, "projects")}: pasta não existe`);
    return [];
  }

  const slugs: string[] = [];
  const readable = new Map<string, Project>();
  const bodyLinks: BodyLink[] = [];
  const expected = new Map<string, Locale>(routing.locales.map((locale) => [`${MESSAGES_FILE[locale]}.mdx`, locale]));

  for (const entry of entries.filter((item) => item.isDirectory && !item.name.startsWith(".")).sort(byName)) {
    const folder = contentLabel(contentDir, "projects", entry.name);
    if (!SLUG_PATTERN.test(entry.name)) {
      problems.push(`${folder}: o nome da pasta não é um slug válido (minúsculas, números e hífen)`);
      continue;
    }
    slugs.push(entry.name);

    const inside = (await listEntries(path.join(projectsDir, entry.name))) ?? [];
    let layoutOk = true;
    for (const fileName of expected.keys()) {
      if (!inside.some((item) => item.name === fileName && !item.isDirectory)) {
        problems.push(`${folder}/${fileName}: arquivo não existe`);
        layoutOk = false;
      }
    }
    for (const item of inside) {
      if (!expected.has(item.name) || item.isDirectory) {
        problems.push(`${folder}/${item.name}: entrada inesperada (a pasta só tem ${[...expected.keys()].join(" e ")})`);
        layoutOk = false;
      }
    }
    if (!layoutOk) continue;

    const parsed = new Map<Locale, Project>();
    for (const [fileName, locale] of expected) {
      const label = `${folder}/${fileName}`;
      try {
        const raw = await readFile(path.join(projectsDir, entry.name, fileName), "utf8");
        parsed.set(locale, parseProjectFile(raw, label, entry.name, locale));
      } catch (error) {
        problems.push(...problemsOf(error, label));
      }
    }
    const [first] = parsed.values();
    if (first) readable.set(entry.name, first);
    if (parsed.size !== expected.size) continue;

    const [base, ...others] = routing.locales.map((locale) => parsed.get(locale) as Project);
    for (const other of others) {
      const a = projectInvariants(base);
      const b = projectInvariants(other);
      for (const key of Object.keys(a)) {
        if (canonical(a[key]) !== canonical(b[key])) {
          problems.push(
            `${folder}/${MESSAGES_FILE[other.locale]}.mdx: o campo "${key}" difere de ${MESSAGES_FILE[base.locale]}.mdx`,
          );
        }
      }
    }
    for (const project of parsed.values()) {
      const label = `${folder}/${MESSAGES_FILE[project.locale]}.mdx`;
      const body = await checkBody(project, label);
      problems.push(...body.problems, ...(await checkScreenshots(project, label, publicDir)));
      bodyLinks.push(...body.linkedSlugs.map((slug) => ({ label, source: project, slug })));
    }
  }
  problems.push(...checkBodyLinks(bodyLinks, slugs, readable));
  return slugs;
}

function byName(a: Entry, b: Entry): number {
  return a.name.localeCompare(b.name);
}

function siteInvariants(site: SiteContent): Record<string, unknown> {
  return {
    "contact.github": site.contact.github,
    "contact.linkedin": site.contact.linkedin,
    "contact.email": site.contact.email,
    "about.stack": site.about.stack.map((group) => ({
      area: group.area,
      items: group.items.map((item) => ({ name: item.name, evidence: item.evidence })),
    })),
  };
}

async function checkSite(contentDir: string, slugs: string[], problems: string[]): Promise<void> {
  const siteDir = path.join(contentDir, "site");
  const entries = await listEntries(siteDir);
  if (entries === null) {
    problems.push(`${contentLabel(contentDir, "site")}: pasta não existe`);
    return;
  }

  const expected = routing.locales.map((locale) => `${MESSAGES_FILE[locale]}.json`);
  for (const entry of entries.filter((item) => !item.name.startsWith("."))) {
    if (!expected.includes(entry.name) || entry.isDirectory) {
      problems.push(`${contentLabel(contentDir, "site", entry.name)}: entrada inesperada (a pasta só tem ${expected.join(" e ")})`);
    }
  }

  const parsed = new Map<Locale, SiteContent>();
  for (const locale of routing.locales) {
    const fileName = `${MESSAGES_FILE[locale]}.json`;
    const label = contentLabel(contentDir, "site", fileName);
    if (!(await exists(path.join(siteDir, fileName)))) {
      problems.push(`${label}: arquivo não existe`);
      continue;
    }
    let data: unknown;
    try {
      data = JSON.parse(await readFile(path.join(siteDir, fileName), "utf8"));
    } catch (error) {
      problems.push(`${label}: JSON inválido: ${error instanceof Error ? firstLine(error.message) : String(error)}`);
      continue;
    }
    const result = siteSchema.safeParse(data);
    if (!result.success) {
      problems.push(...formatZodIssues(result.error).map((issue) => `${label}: ${issue}`));
      continue;
    }
    parsed.set(locale, result.data);
    for (const group of result.data.about.stack) {
      for (const item of group.items) {
        for (const slug of item.evidence) {
          if (!slugs.includes(slug)) problems.push(`${label}: about.stack "${item.name}" cita o projeto "${slug}", que não existe`);
        }
      }
    }
  }
  if (parsed.size !== routing.locales.length) return;

  const [baseLocale, ...otherLocales] = routing.locales;
  const base = parsed.get(baseLocale) as SiteContent;
  for (const locale of otherLocales) {
    const other = parsed.get(locale) as SiteContent;
    const label = contentLabel(contentDir, "site", `${MESSAGES_FILE[locale]}.json`);
    const against = `${MESSAGES_FILE[baseLocale]}.json`;
    for (const difference of diffShape(base, other)) {
      problems.push(`${label}: a estrutura difere de ${against} em ${difference}`);
    }
    const a = siteInvariants(base);
    const b = siteInvariants(other);
    for (const key of Object.keys(a)) {
      if (canonical(a[key]) !== canonical(b[key])) problems.push(`${label}: o campo "${key}" difere de ${against}`);
    }
  }
}

/** `content/cv/` tem exatamente os PDFs do currículo, cada um um PDF de tamanho razoável. */
async function checkCv(contentDir: string, problems: string[]): Promise<void> {
  const cvDir = path.join(contentDir, "cv");
  const entries = await listEntries(cvDir);
  if (entries === null) {
    problems.push(`${contentLabel(contentDir, "cv")}: pasta não existe`);
    return;
  }
  for (const entry of entries.filter((item) => !item.name.startsWith("."))) {
    if (!CV_SOURCE_FILES.includes(entry.name) || entry.isDirectory) {
      problems.push(`${contentLabel(contentDir, "cv", entry.name)}: entrada inesperada (a pasta só tem ${CV_SOURCE_FILES.join(", ")})`);
    }
  }
  for (const fileName of CV_SOURCE_FILES) {
    const label = contentLabel(contentDir, "cv", fileName);
    if (!(await exists(path.join(cvDir, fileName)))) {
      problems.push(`${label}: arquivo não existe`);
      continue;
    }
    const bytes = await readFile(path.join(cvDir, fileName));
    if (!bytes.subarray(0, 5).equals(Buffer.from("%PDF-"))) problems.push(`${label}: não é um PDF`);
    if (bytes.length > CV_MAX_BYTES) problems.push(`${label}: passa de ${CV_MAX_BYTES / 1024} KB`);
  }
}

/**
 * Valida o conteúdo inteiro (projetos, site e currículo) e devolve a lista de problemas; vazia = ok.
 * Não lança por problema de conteúdo.
 */
export async function checkContent({ contentDir, publicDir }: CheckOptions): Promise<string[]> {
  if ((await listEntries(contentDir)) === null) return [`${contentLabel(contentDir)}: pasta não existe`];
  const problems: string[] = [];
  const slugs = await checkProjects(contentDir, publicDir, problems);
  await checkSite(contentDir, slugs, problems);
  await checkCv(contentDir, problems);
  return problems;
}
