import { z } from "zod";
import type { Locale } from "@/i18n/routing";
import { AREAS, PROJECT_TYPES } from "./taxonomy";

export { AREAS, PROJECT_TYPES, type Area, type ProjectType } from "./taxonomy";

/** Quantidade fixa de seções (`##`) do corpo de um estudo de caso. */
export const SECTION_COUNT = 7;

/** Componentes JSX permitidos no corpo de um estudo de caso. */
export const MDX_COMPONENTS = ["Diagram"] as const;

/** Elementos de desenho permitidos no corpo, e só dentro de um `Diagram`. */
export const SVG_ELEMENTS = [
  "svg",
  "g",
  "path",
  "rect",
  "circle",
  "ellipse",
  "line",
  "polyline",
  "polygon",
  "text",
  "tspan",
  "defs",
  "marker",
  "linearGradient",
  "stop",
  "title",
  "desc",
] as const;

/** O slug de um projeto é o nome da sua pasta em `content/projects/`. */
export const SLUG_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;

/** Caminho público de uma captura: `/projects/<slug>/<arquivo>`. */
export const SCREENSHOT_SRC_PATTERN = /^\/projects\/[a-z0-9-]+\/[A-Za-z0-9._-]+\.(png|jpe?g|webp|avif|svg)$/;

/** Campos do front matter que não mudam de idioma e por isso precisam ser iguais nos arquivos de todos os idiomas. */
export const PROJECT_INVARIANT_KEYS = ["areas", "type", "featured", "order", "period", "stack", "links", "hideWhenConservative"] as const;

const text = (max?: number) => {
  const base = z.string().trim().min(1);
  return max === undefined ? base : base.max(max);
};

const httpsUrl = z.url({ protocol: /^https$/ });

const screenshotSchema = z.strictObject({
  src: z.string().regex(SCREENSHOT_SRC_PATTERN),
  width: z.int().positive(),
  height: z.int().positive(),
  alt: text(250),
});

const periodSchema = z
  .strictObject({
    start: z.int().min(2000),
    end: z.int().optional(),
  })
  .refine((period) => period.end === undefined || period.end >= period.start, {
    message: "end precisa ser maior ou igual a start",
    path: ["end"],
  });

export const projectFrontmatterSchema = z
  .strictObject({
    title: text(80),
    summary: text(280),
    areas: z
      .array(z.enum(AREAS))
      .min(1)
      .max(AREAS.length)
      .refine((areas) => new Set(areas).size === areas.length, { message: "áreas repetidas" }),
    type: z.enum(PROJECT_TYPES),
    featured: z.boolean(),
    order: z.int().min(1),
    period: periodSchema,
    stack: z.array(text()).min(1),
    links: z.strictObject({
      code: httpsUrl.optional(),
      demo: httpsUrl.optional(),
      store: httpsUrl.optional(),
    }),
    screenshots: z.array(screenshotSchema),
    /** Omitido do site no modo conservador (D-012): marca o sddkit e o que destaca IA. */
    hideWhenConservative: z.boolean().optional(),
  })
  .refine((project) => !project.featured || project.screenshots.length >= 1, {
    message: "um destaque (featured: true) precisa de ao menos uma captura",
    path: ["screenshots"],
  });

export type ProjectFrontmatter = z.infer<typeof projectFrontmatterSchema>;

/** Um projeto carregado: front matter validado, mais slug, idioma e corpo MDX (sem o front matter). */
export type Project = ProjectFrontmatter & { slug: string; locale: Locale; body: string };

export const siteSchema = z.strictObject({
  home: z.strictObject({
    name: text(),
    title: text(),
    positioning: text(),
    availability: text(),
    facts: z.array(z.strictObject({ label: text(), value: text() })),
  }),
  about: z.strictObject({
    summary: text(),
    timeline: z.array(z.strictObject({ period: text(), title: text(), description: text() })),
    method: z.strictObject({
      text: text(),
      aiStatement: text().optional(),
    }),
    stack: z.array(
      z.strictObject({
        area: z.enum(AREAS),
        items: z.array(
          z.strictObject({
            name: text(),
            evidence: z.array(z.string().regex(SLUG_PATTERN)),
          }),
        ),
      }),
    ),
  }),
  contact: z.strictObject({
    availability: text(),
    github: httpsUrl,
    linkedin: httpsUrl.optional(),
    email: z
      .strictObject({
        user: z.string().regex(/^[A-Za-z0-9._%+-]+$/),
        domain: z.string().regex(/^[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/),
      })
      .optional(),
  }),
});

export type SiteContent = z.infer<typeof siteSchema>;
