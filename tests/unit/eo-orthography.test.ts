import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { parseProjectFile } from "@/content/frontmatter";

// O Esperanto usa as letras reais ĉ ĝ ĥ ĵ ŝ ŭ: nunca o sistema x, e sempre em Unicode NFC
// (ĉ digitado como c + U+0302 cai fora das faixas das fontes). Gramática fica com a revisão do dono.

const X_SYSTEM = /[cghjsu]x/i;

/** Palavras que têm a sequência por outro motivo. */
const EXCEPTIONS = new Set([
  "UX", // sigla de user experience
  "Linux", // nome de tecnologia
]);

const PROJECTS = path.join("content", "projects");
const projectFiles = readdirSync(PROJECTS)
  .map((slug) => ({ slug, file: path.join(PROJECTS, slug, "eo.mdx") }))
  .filter(({ file }) => existsSync(file));
const jsonFiles = [path.join("messages", "eo.json"), path.join("content", "site", "eo.json")].filter(existsSync);

function strings(value: unknown): string[] {
  if (typeof value === "string") return [value];
  return Object.values(value as Record<string, unknown>).flatMap(strings);
}

/** Texto que uma pessoa lê: sem blocos de código nem URLs. */
function xWords(texts: string[]): string[] {
  const prose = texts.join("\n").replace(/```[\s\S]*?```|`[^`\n]*`|https?:\/\/\S+/g, " ");
  return prose.split(/[^\p{L}]+/u).filter((word) => X_SYSTEM.test(word) && !EXCEPTIONS.has(word));
}

describe("ortografia do Esperanto", () => {
  it.each(jsonFiles)("%s: sem sistema x", (file) => {
    expect(xWords(strings(JSON.parse(readFileSync(file, "utf8"))))).toEqual([]);
  });

  it.each(projectFiles)("$file: sem sistema x", ({ slug, file }) => {
    const project = parseProjectFile(readFileSync(file, "utf8"), file, slug, "eo");
    const alts = project.screenshots.map((shot) => shot.alt);
    expect(xWords([project.title, project.summary, ...alts, project.body])).toEqual([]);
  });

  it.each([...jsonFiles, ...projectFiles.map(({ file }) => file)])("%s: em Unicode NFC", (file) => {
    const text = readFileSync(file, "utf8");
    expect(text === text.normalize("NFC")).toBe(true);
  });
});
