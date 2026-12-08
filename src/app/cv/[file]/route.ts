import { readFile } from "node:fs/promises";
import path from "node:path";
import { CV_FILES, cvSourceFile } from "@/content/cv";
import { resolveContentDir } from "@/content/load";
import { isConservativeMode } from "@/content/mode";

// Gerada no build (exportação estática): só a variante do modo sai no site; a outra não tem URL.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return CV_FILES.map(({ file }) => ({ file }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const cv = CV_FILES.find((item) => item.file === file);
  if (!cv) return new Response(null, { status: 404 });
  const source = path.join(resolveContentDir(), "cv", cvSourceFile(cv.source, isConservativeMode()));
  return new Response(new Uint8Array(await readFile(source)), { headers: { "content-type": "application/pdf" } });
}
