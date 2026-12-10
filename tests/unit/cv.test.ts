import { readFileSync } from "node:fs";
import path from "node:path";
import { extractText, getDocumentProxy, getMeta } from "unpdf";
import { describe, expect, it, vi } from "vitest";
import { CV_FILES, cvSourceFile } from "@/content/cv";

// Texto dos PDFs que o site oferece para download. `CV_DIR` permite apontar o teste para outra pasta.
// O teste não lista detalhes sigilosos: confere o que pode aparecer, não cita o que não pode.
// A primeira leitura de um PDF carrega o pdf.js e pode passar dos 5 s padrão.
vi.setConfig({ testTimeout: 30_000 });

const DIR = process.env.CV_DIR ?? path.join("content", "cv");
const PHONES = [/\(\d{2}\)\s?\d{4,5}-?\d{4}/, /\+55[\s().-]*\d/, /\b9\d{4}-?\d{4}\b/];
const EMAIL = /[\w.+-]+@[\w-]+\.\w+/;
const EMPLOYER = /k[\s-]*entre[\s-]*n[óo]s/gi;

const squash = (text: string) => text.replace(/’/g, "'").replace(/\s+/g, " ");

async function read(file: string) {
  const pdf = await getDocumentProxy(new Uint8Array(readFileSync(path.join(DIR, file))));
  const { text, totalPages } = await extractText(pdf, { mergePages: true });
  const { info } = await getMeta(pdf);
  const links: string[] = [];
  for (let number = 1; number <= totalPages; number++) {
    const annotations = await (await pdf.getPage(number)).getAnnotations();
    links.push(...annotations.flatMap((annotation) => (typeof annotation.url === "string" ? [annotation.url] : [])));
  }
  return { text: squash(text), title: String(info.Title ?? ""), links, totalPages };
}

// Endereço público que o currículo leva, no idioma dele (spec 009, §4.2).
const SITE_LINKS = {
  "pt-BR": "https://mariohbs.vercel.app/pt/",
  en: "https://mariohbs.vercel.app/en/",
} as const;

for (const { source } of CV_FILES) {
  const site = JSON.parse(readFileSync(path.join("content", "site", `${source}.json`), "utf8"));
  const role = site.about.timeline.find((entry: { title: string }) => entry.title.match(EMPLOYER));
  const statement = squash(site.about.method.aiStatement);

  describe.each([false, true])(`currículo ${source}, conservador: %s`, (conservative) => {
    const file = cvSourceFile(source, conservative);

    it("não tem telefone, e-mail nem link de e-mail ou telefone", async () => {
      const { text, title, links } = await read(file);
      for (const pattern of PHONES) expect(`${text} ${title}`).not.toMatch(pattern);
      expect(`${text} ${title}`).not.toMatch(EMAIL);

      expect(links.filter((url) => /^(mailto|tel):/i.test(url))).toEqual([]);
    });

    it("traz o link do site no idioma do currículo e tem 2 páginas", async () => {
      const { links, totalPages } = await read(file);
      expect(links).toContain(SITE_LINKS[source]);
      expect(totalPages).toBe(2);
    });

    it("cita o empregador atual uma única vez, com o título e a frase publicados no site", async () => {
      const { text } = await read(file);
      expect(text.match(EMPLOYER)).toHaveLength(1);
      expect(text).toContain(squash(role.title));
      expect(text).toContain(squash(role.description));
    });

    it(conservative ? "não fala de IA" : "traz a frase sobre IA do site", async () => {
      const { text } = await read(file);
      if (!conservative) return expect(text).toContain(statement);
      expect(text).not.toMatch(/\b(IA|AI)\b/);
      expect(text).not.toMatch(/Gemini|Claude|sddkit|Protocolo-SDD/i);
    });
  });
}
