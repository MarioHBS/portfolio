import type { Locale } from "@/i18n/routing";

/** Currículo servido em `/cv/<file>`; o PDF vem de `content/cv/<source>[.conservador].pdf`. */
export type Cv = { file: string; source: "pt-BR" | "en"; language: "pt" | "en" };

const PT: Cv = { file: "curriculo-mario-henrique-pt.pdf", source: "pt-BR", language: "pt" };
const EN: Cv = { file: "resume-mario-henrique-en.pdf", source: "en", language: "en" };

/** Currículo de cada idioma do site; em Esperanto vai o inglês. */
export const CV: Record<Locale, Cv> = { pt: PT, en: EN, eo: EN };

export const CV_FILES: readonly Cv[] = [PT, EN];

export const CV_MAX_BYTES = 300 * 1024;

/** Nome do PDF em `content/cv/` para o modo do site (D-012 vale também para o currículo). */
export function cvSourceFile(source: Cv["source"], conservative: boolean): string {
  return `${source}${conservative ? ".conservador" : ""}.pdf`;
}

export const CV_SOURCE_FILES = CV_FILES.flatMap(({ source }) => [cvSourceFile(source, false), cvSourceFile(source, true)]);
