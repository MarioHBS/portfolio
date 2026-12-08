import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { loadProjects, loadSite } from "@/content/load";
import { routing, type Locale } from "@/i18n/routing";

// Conteúdo real da etapa 005 (spec §4.1, §4.8 e §4.9). Lê `content/`, `messages/` e `public/` do projeto.
const LOCALES: readonly Locale[] = routing.locales;

/** Os 5 destaques, na ordem de `order` (etapa 005, spec §4.1). */
const EXPECTED_SLUGS = ["antologias-bilo", "app-60-conexao-babacu", "fiado", "hub-gestao-projetos", "sddkit"] as const;

/**
 * Destaques cuja ficha ainda não chegou (tarefas 7 e 8 do todo). Cada tarefa remove o seu slug daqui ao
 * terminar; com a lista vazia, os 5 precisam existir.
 */
const PENDING_SLUGS: readonly string[] = [];

/** Linhas da tabela "Outros projetos", na ordem de `order` (etapa 007, spec §4.4). */
const TABLE_SLUGS = [
  "rebalanceamento-inteligente",
  "placar-interativo",
  "pacman-party",
  "iesm-controle-frequencia",
  "reserva-lugar",
  "honeypot-labsac",
];

const EXPECTED_LINKS: Record<string, Record<string, string>> = {
  ...Object.fromEntries(TABLE_SLUGS.map((slug) => [slug, {}])),
  "placar-interativo": { code: "https://github.com/MarioHBS/placar_iterativo_app" },
  "antologias-bilo": { demo: "https://www.editorabilo.com.br/" },
  "app-60-conexao-babacu": {},
  fiado: {},
  "hub-gestao-projetos": {},
  sddkit: { code: "https://github.com/MarioHBS/Protocolo-SDD" },
};

const PRESENT_SLUGS = EXPECTED_SLUGS.filter((slug) => !PENDING_SLUGS.includes(slug));
const ALL_SLUGS: string[] = [...PRESENT_SLUGS, ...TABLE_SLUGS];

const TEXT_EXTENSIONS = new Set([".json", ".mdx", ".md", ".svg", ".txt", ".ts", ".tsx", ".css"]);

function walk(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });
}

const posix = (file: string) => file.split(path.sep).join("/");
const textFiles = (dir: string) => walk(dir).filter((file) => TEXT_EXTENSIONS.has(path.extname(file).toLowerCase()));

/** Palavras do corpo, sem os blocos `<Diagram>` (o texto do desenho não conta como prosa). */
function countWords(body: string): number {
  const prose = body.replace(/<Diagram[\s\S]*?<\/Diagram>/g, " ");
  return prose.split(/\s+/).filter((word) => /[\p{L}\p{N}]/u.test(word)).length;
}

describe("conteúdo real: projetos (§4.1)", () => {
  for (const locale of LOCALES) {
    it(`${locale}: os destaques existentes estão nos slugs e na ordem esperados`, async () => {
      const projects = await loadProjects(locale, { conservative: false });
      expect(projects.map((project) => project.slug)).toEqual(ALL_SLUGS);
      expect(projects.filter((project) => project.featured).map((project) => project.slug)).toEqual(PRESENT_SLUGS);
    });

    it(`${locale}: só o sddkit é oculto no modo conservador`, async () => {
      const all = await loadProjects(locale, { conservative: false });
      const visible = await loadProjects(locale, { conservative: true });
      const hidden = all.filter((project) => !visible.some((other) => other.slug === project.slug));
      expect(hidden.map((project) => project.slug)).toEqual(["sddkit"]);
    });

    it(`${locale}: os links são exatamente os de §4.1`, async () => {
      for (const project of await loadProjects(locale, { conservative: false })) {
        expect(project.links, project.slug).toEqual(EXPECTED_LINKS[project.slug]);
      }
    });

    it(`${locale}: cada estudo de caso tem de 250 a 600 palavras`, async () => {
      const projects = await loadProjects(locale, { conservative: false });
      for (const project of projects.filter((project) => project.featured)) {
        const words = countWords(project.body);
        expect(words, `${project.slug} (${locale})`).toBeGreaterThanOrEqual(250);
        expect(words, `${project.slug} (${locale})`).toBeLessThanOrEqual(600);
      }
    });
  }

  it("PENDING_SLUGS só lista slugs esperados (as tarefas 7 e 8 esvaziam a lista; vazia, os 5 são exigidos)", () => {
    for (const slug of PENDING_SLUGS) expect(EXPECTED_SLUGS as readonly string[]).toContain(slug);
  });
});

describe("conteúdo real: stack por evidência (§4.8)", () => {
  for (const locale of LOCALES) {
    it(`${locale}: cada item cita um estudo de caso que o menciona no stack e que segue visível no modo conservador`, async () => {
      const all = await loadProjects(locale, { conservative: false });
      const visibleSlugs = new Set((await loadProjects(locale, { conservative: true })).map((project) => project.slug));
      const site = await loadSite(locale, { conservative: false });
      for (const group of site.about.stack) {
        for (const item of group.items) {
          const label = `${group.area}/${item.name} (${locale})`;
          expect(item.evidence.length, label).toBeGreaterThan(0);
          for (const slug of item.evidence) {
            const project = all.find((other) => other.slug === slug);
            expect(project, `${label}: evidência ${slug} inexistente`).toBeDefined();
            expect(project?.stack, `${label}: o estudo de caso ${slug} não cita o item`).toContain(item.name);
          }
          expect(
            item.evidence.some((slug) => visibleSlugs.has(slug)),
            `${label}: sem evidência no modo conservador`,
          ).toBe(true);
        }
      }
    });
  }

  it("não há grupo dados-ia na stack", async () => {
    const site = await loadSite(LOCALES[0], { conservative: false });
    expect(site.about.stack.map((group) => group.area)).not.toContain("dados-ia");
  });
});

describe("conteúdo real: K Entre Nós (Q-003)", () => {
  const PATTERN = /k[\s-]*entre[\s-]*n[óo]s/i;
  const ROOTS = ["content", "messages", "public"];

  it("aparece só na entrada do cargo na linha do tempo, uma vez por idioma", async () => {
    for (const locale of LOCALES) {
      const site = await loadSite(locale, { conservative: false });
      const matches = site.about.timeline.filter((entry) => PATTERN.test(`${entry.title} ${entry.description}`));
      expect(matches, locale).toHaveLength(1);
      expect(matches[0].title).toMatch(/CTO/);
    }
  });

  it("não aparece em nenhum outro arquivo nem nome de arquivo de content/, messages/ e public/", () => {
    for (const root of ROOTS) {
      for (const file of walk(root)) {
        expect(PATTERN.test(path.basename(file)), `nome de ${posix(file)}`).toBe(false);
        if (!TEXT_EXTENSIONS.has(path.extname(file).toLowerCase())) continue;
        let text = readFileSync(file, "utf8");
        if (posix(file).startsWith("content/site/")) {
          // Tira só a entrada permitida da linha do tempo; o resto do arquivo precisa estar limpo.
          const data = JSON.parse(text) as { about: { timeline: { title: string; description: string }[] } };
          data.about.timeline = data.about.timeline.filter((entry) => !PATTERN.test(`${entry.title} ${entry.description}`));
          text = JSON.stringify(data);
        }
        expect(PATTERN.test(text), posix(file)).toBe(false);
      }
    }
  });
});

describe("conteúdo real: dados pessoais e menções proibidas", () => {
  const EMAIL = /[\w.+-]+@[\w-]+(\.[\w-]+)+/;
  const PHONE = /(\+\d{1,3}[\s-]?)?\(?\d{2}\)?[\s-]?9?\d{4}[-\s]\d{4}/;

  it("não há e-mail fora de content/site", () => {
    for (const root of ["content", "messages", "public"]) {
      for (const file of textFiles(root)) {
        if (posix(file).startsWith("content/site/")) continue;
        expect(EMAIL.test(readFileSync(file, "utf8")), posix(file)).toBe(false);
      }
    }
  });

  it("não há telefone em content/", () => {
    for (const file of textFiles("content")) {
      expect(PHONE.test(readFileSync(file, "utf8")), posix(file)).toBe(false);
    }
  });

  it("o texto do site e dos 4 projetos fora o sddkit não cita IA, Claude nem assistentes (só a frase aiStatement de Sobre, que o modo conservador omite)", () => {
    const FORBIDDEN = /\b(IA|AI)\b|Claude|assistente|assistant|asistant|[Aa]rtefarit\p{L}* inteligent/u;
    const files = [...textFiles(path.join("content", "site"))];
    for (const slug of ALL_SLUGS.filter((slug) => slug !== "sddkit")) {
      files.push(...textFiles(path.join("content", "projects", slug)));
    }
    for (const file of files) {
      let text = readFileSync(file, "utf8");
      if (posix(file).startsWith("content/site/")) {
        const data = JSON.parse(text) as { about: { method: { aiStatement?: string } } };
        delete data.about.method.aiStatement;
        text = JSON.stringify(data);
      }
      expect(FORBIDDEN.test(text), posix(file)).toBe(false);
    }
    // messages/ guarda o rótulo da área "Dados/IA"; só os termos de assistentes são proibidos ali.
    for (const file of textFiles("messages")) {
      expect(/Claude|assistente|assistant|asistant/i.test(readFileSync(file, "utf8")), posix(file)).toBe(false);
    }
  });

  it("o texto do site e dos outros 4 projetos não cita sddkit nem Protocolo-SDD (a página do sddkit é a exceção)", () => {
    const FORBIDDEN = /sddkit|Protocolo-SDD/i;
    const files = [...textFiles(path.join("content", "site")), ...textFiles("messages")];
    for (const slug of ALL_SLUGS.filter((slug) => slug !== "sddkit")) {
      files.push(...textFiles(path.join("content", "projects", slug)));
    }
    for (const file of files) {
      let text = readFileSync(file, "utf8");
      if (posix(file).startsWith("content/site/")) {
        // O slug pode aparecer só como evidência da stack, que o modo conservador filtra.
        const data = JSON.parse(text) as { about: { stack: { items: { evidence: string[] }[] }[] } };
        for (const group of data.about.stack) for (const item of group.items) item.evidence = [];
        text = JSON.stringify(data);
      }
      expect(FORBIDDEN.test(text), posix(file)).toBe(false);
    }
  });
});

describe("conteúdo real: imagens de public/projects", () => {
  const IMAGES = walk(path.join("public", "projects")).filter((file) => /\.(png|jpe?g|webp|avif)$/i.test(file));

  function chunkNames(file: string): string[] {
    const data = readFileSync(file);
    const ext = path.extname(file).toLowerCase();
    const names: string[] = [];
    if (ext === ".png") {
      for (let pos = 8; pos < data.length; ) {
        const length = data.readUInt32BE(pos);
        names.push(data.toString("latin1", pos + 4, pos + 8));
        pos += 12 + length;
      }
    } else if (ext === ".webp") {
      for (let pos = 12; pos < data.length; ) {
        const length = data.readUInt32LE(pos + 4);
        names.push(data.toString("latin1", pos, pos + 4));
        pos += 8 + length + (length & 1);
      }
    } else if (ext === ".jpg" || ext === ".jpeg") {
      for (let pos = 2; pos + 4 <= data.length && data[pos] === 0xff; ) {
        const marker = data[pos + 1];
        names.push(`FF${marker.toString(16).toUpperCase()}`);
        if (marker === 0xda) break;
        pos += 2 + data.readUInt16BE(pos + 2);
      }
    }
    return names;
  }

  it("há capturas para ler", () => {
    expect(IMAGES.length).toBeGreaterThan(0);
  });

  it("nenhuma tem EXIF, XMP ou bloco de texto", () => {
    const FORBIDDEN = new Set(["tEXt", "iTXt", "zTXt", "eXIf", "EXIF", "XMP ", "FFE1", "FFFE"]);
    for (const file of IMAGES) {
      const found = chunkNames(file).filter((name) => FORBIDDEN.has(name));
      expect(found, posix(file)).toEqual([]);
    }
  });

  it("nenhuma passa de 300 KB", () => {
    for (const file of IMAGES) {
      expect(statSync(file).size, posix(file)).toBeLessThanOrEqual(300 * 1024);
    }
  });
});
