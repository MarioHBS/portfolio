import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { MESSAGES_FILE, type Locale } from "@/i18n/routing";
import { ContentError, formatZodIssues, parseProjectFile } from "./frontmatter";
import { SLUG_PATTERN, siteSchema, type Project, type SiteContent } from "./schema";

export type ContentOptions = {
  /** Pasta de conteúdo; por padrão `content/` na raiz do projeto (`process.cwd()`). */
  contentDir?: string;
};

export function resolveContentDir(opts?: ContentOptions): string {
  return opts?.contentDir ?? path.join(process.cwd(), "content");
}

/**
 * Caminho usado nas mensagens de erro: relativo ao diretório pai de `contentDir`,
 * com `/` e começando pelo nome da pasta de conteúdo (ex.: `content/projects/x/en.mdx`).
 */
export function contentLabel(contentDir: string, ...parts: string[]): string {
  return [path.basename(path.resolve(contentDir)), ...parts].join("/");
}

function isMissing(error: unknown): boolean {
  return typeof error === "object" && error !== null && "code" in error && error.code === "ENOENT";
}

async function readText(absolutePath: string, label: string): Promise<string> {
  try {
    return await readFile(absolutePath, "utf8");
  } catch (error) {
    if (isMissing(error)) throw new ContentError(label, "arquivo não existe");
    throw error;
  }
}

/** Slugs (nomes de pasta válidos de `content/projects/`) em ordem alfabética. Sem a pasta, devolve `[]`. */
export async function listProjectSlugs(opts?: ContentOptions): Promise<string[]> {
  const projectsDir = path.join(resolveContentDir(opts), "projects");
  let entries;
  try {
    entries = await readdir(projectsDir, { withFileTypes: true });
  } catch (error) {
    if (isMissing(error)) return [];
    throw error;
  }
  return entries
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith(".") && SLUG_PATTERN.test(entry.name))
    .map((entry) => entry.name)
    .sort();
}

export async function loadProject(slug: string, locale: Locale, opts?: ContentOptions): Promise<Project> {
  const contentDir = resolveContentDir(opts);
  const fileName = `${MESSAGES_FILE[locale]}.mdx`;
  const label = contentLabel(contentDir, "projects", slug, fileName);
  if (!SLUG_PATTERN.test(slug)) throw new ContentError(label, "slug inválido");
  const raw = await readText(path.join(contentDir, "projects", slug, fileName), label);
  return parseProjectFile(raw, label, slug, locale);
}

/** Todos os projetos no idioma, ordenados por `order` e, em empate, pelo slug. Falha se qualquer um estiver quebrado. */
export async function loadProjects(locale: Locale, opts?: ContentOptions): Promise<Project[]> {
  const slugs = await listProjectSlugs(opts);
  const projects = await Promise.all(slugs.map((slug) => loadProject(slug, locale, opts)));
  return projects.sort((a, b) => a.order - b.order || a.slug.localeCompare(b.slug));
}

export async function loadSite(locale: Locale, opts?: ContentOptions): Promise<SiteContent> {
  const contentDir = resolveContentDir(opts);
  const fileName = `${MESSAGES_FILE[locale]}.json`;
  const label = contentLabel(contentDir, "site", fileName);
  const raw = await readText(path.join(contentDir, "site", fileName), label);

  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch (error) {
    throw new ContentError(label, `JSON inválido: ${error instanceof Error ? error.message : String(error)}`);
  }
  const result = siteSchema.safeParse(data);
  if (!result.success) throw new ContentError(label, formatZodIssues(result.error));
  return result.data;
}
