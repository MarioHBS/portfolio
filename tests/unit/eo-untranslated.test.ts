import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

// Nenhum texto em Esperanto pode ser cópia do pt-BR ou do en. Lê só os arquivos eo que já existem:
// a presença deles é exigida por checkContent e content-real.

/** Caminhos que o checkContent já obriga a serem iguais nos idiomas (siteInvariants). */
const INVARIANT = /^(contact\.(github|linkedin|email)|about\.stack)(\.|$)/;

const FILES = [
  {
    name: "messages",
    path: (language: string) => `messages/${language}.json`,
    /** Exceções: só nomes próprios, termos técnicos e placeholders. */
    exceptions: {
      "Common.siteName": "nome próprio",
      "Common.footer.copyright": "só placeholders",
      "Common.links.github": "marca",
      "Common.links.linkedin": "marca",
      "Projects.period.single": "só placeholder",
      "Projects.period.range": "só placeholders",
      "Areas.web": "termo técnico",
      "Areas.mobile": "termo técnico",
      "Projects.filters.type": "\"Tipo\" é a mesma palavra em português e em Esperanto",
      "Project.meta.type": "\"Tipo\" é a mesma palavra em português e em Esperanto",
    },
  },
  {
    name: "content/site",
    path: (language: string) => `content/site/${language}.json`,
    exceptions: {
      "home.name": "nome próprio",
      "home.facts.2.label": "termo técnico (Mobile)",
      "about.timeline.0.period": "só números",
    },
  },
];

function leaves(value: unknown, prefix = ""): [string, string][] {
  if (typeof value === "string") return [[prefix, value]];
  return Object.entries(value as Record<string, unknown>).flatMap(([key, child]) =>
    leaves(child, prefix ? `${prefix}.${key}` : key),
  );
}

const read = (file: string) => new Map(leaves(JSON.parse(readFileSync(file, "utf8"))));

for (const { name, path, exceptions } of FILES) {
  describe.skipIf(!existsSync(path("eo")))(`${name}: o Esperanto não copia outro idioma`, () => {
    const copies = () => {
      const eo = read(path("eo"));
      const others = [read(path("pt-BR")), read(path("en"))];
      return [...eo]
        .filter(([key, value]) => !INVARIANT.test(key) && others.some((other) => other.get(key) === value))
        .map(([key]) => key);
    };

    it("nenhum valor é igual ao de pt-BR ou en fora das exceções", () => {
      expect(copies().filter((key) => !(key in exceptions))).toEqual([]);
    });

    it("nenhuma exceção sobra", () => {
      expect(Object.keys(exceptions).filter((key) => !copies().includes(key))).toEqual([]);
    });
  });
}
