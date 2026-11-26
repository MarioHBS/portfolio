import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import { compile, createProcessor } from "@mdx-js/mdx";
import { MESSAGES_FILE, routing, type Locale } from "@/i18n/routing";
import { ContentError, formatZodIssues, parseProjectFile } from "./frontmatter";
import { contentLabel } from "./load";
import {
  PROJECT_INVARIANT_KEYS,
  SECTION_COUNT,
  SLUG_PATTERN,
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

async function checkBody(project: Project, label: string): Promise<string[]> {
  if (!project.featured) {
    return project.body.trim() === "" ? [] : [`${label}: o corpo precisa ficar vazio quando featured é false`];
  }
  try {
    await compile(project.body);
  } catch (error) {
    return [`${label}: MDX inválido: ${firstLine(error instanceof Error ? error.message : String(error))}`];
  }
  const tree = createProcessor({ format: "mdx" }).parse(project.body);
  const nodes = tree.children as unknown as { type: string; depth?: number }[];
  const problems: string[] = [];
  const sections = nodes.filter((node) => node.type === "heading" && node.depth === 2).length;
  if (sections !== SECTION_COUNT) {
    problems.push(`${label}: o corpo precisa ter exatamente ${SECTION_COUNT} títulos \`##\` (tem ${sections})`);
  }
  if (nodes.some((node) => node.type === "heading" && node.depth === 1)) {
    problems.push(`${label}: o corpo não pode ter título \`#\` (o h1 da página vem de title)`);
  }
  if (nodes.some((node) => node.type === "mdxjsEsm")) {
    problems.push(`${label}: o corpo não pode ter import nem export`);
  }
  return problems;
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
      problems.push(...(await checkBody(project, label)), ...(await checkScreenshots(project, label, publicDir)));
    }
  }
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

/**
 * Valida o conteúdo inteiro (projetos e site) e devolve a lista de problemas; vazia = ok.
 * Não lança por problema de conteúdo.
 */
export async function checkContent({ contentDir, publicDir }: CheckOptions): Promise<string[]> {
  if ((await listEntries(contentDir)) === null) return [`${contentLabel(contentDir)}: pasta não existe`];
  const problems: string[] = [];
  const slugs = await checkProjects(contentDir, publicDir, problems);
  await checkSite(contentDir, slugs, problems);
  return problems;
}
