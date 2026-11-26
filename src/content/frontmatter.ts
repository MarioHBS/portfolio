import { parse } from "yaml";
import type { z } from "zod";
import type { Locale } from "@/i18n/routing";
import { projectFrontmatterSchema, type Project } from "./schema";

/** Erro de conteúdo. `file` é o caminho relativo ao pai de `contentDir` (ex.: `content/projects/x/en.mdx`). */
export class ContentError extends Error {
  readonly file: string;
  readonly details: string[];

  constructor(file: string, details: string | string[]) {
    const list = Array.isArray(details) ? details : [details];
    super(list.length === 1 ? `${file}: ${list[0]}` : `${file}:\n${list.map((item) => `  - ${item}`).join("\n")}`);
    this.name = "ContentError";
    this.file = file;
    this.details = list;
  }
}

/** Uma linha por problema do `zod`, no formato `<campo>: <mensagem>`. */
export function formatZodIssues(error: z.ZodError): string[] {
  return error.issues.flatMap((issue) => {
    const where = issue.path.map(String).join(".");
    if (issue.code === "unrecognized_keys") {
      return issue.keys.map((key) => `${where ? `${where}.` : ""}${key}: chave desconhecida`);
    }
    return [`${where || "(raiz)"}: ${issue.message}`];
  });
}

function firstLine(message: string): string {
  return message.split("\n")[0];
}

/** Separa o front matter YAML (entre duas linhas `---`) do corpo. */
export function splitFrontmatter(raw: string, file: string): { data: Record<string, unknown>; body: string } {
  const lines = raw.replace(/^﻿/, "").replace(/\r\n?/g, "\n").split("\n");
  if (lines[0].trimEnd() !== "---") {
    throw new ContentError(file, "o arquivo precisa começar com uma linha `---` (front matter)");
  }
  const end = lines.findIndex((line, index) => index > 0 && line.trimEnd() === "---");
  if (end === -1) {
    throw new ContentError(file, "falta a linha `---` que fecha o front matter");
  }

  let data: unknown;
  try {
    data = parse(lines.slice(1, end).join("\n"));
  } catch (error) {
    throw new ContentError(file, `YAML inválido: ${firstLine(error instanceof Error ? error.message : String(error))}`);
  }
  if (data === null || typeof data !== "object" || Array.isArray(data)) {
    throw new ContentError(file, "o front matter precisa ser um objeto (chave: valor)");
  }

  return { data: data as Record<string, unknown>, body: lines.slice(end + 1).join("\n").replace(/^\n+/, "") };
}

/** Lê e valida um arquivo `<slug>/<idioma>.mdx`. */
export function parseProjectFile(raw: string, file: string, slug: string, locale: Locale): Project {
  const { data, body } = splitFrontmatter(raw, file);
  const result = projectFrontmatterSchema.safeParse(data);
  if (!result.success) {
    throw new ContentError(file, formatZodIssues(result.error));
  }
  return { ...result.data, slug, locale, body };
}
