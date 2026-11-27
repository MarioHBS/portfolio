import { createProcessor } from "@mdx-js/mdx";
import { SECTION_COUNT } from "./schema";

/**
 * Divide o corpo de um estudo de caso na introdução (o que vem antes do 1º `##`) e nas seções, uma por `##`
 * da raiz. O `##` dentro de bloco de código não divide. `checkContent` garante os 7 títulos antes do build;
 * o erro daqui é a rede de segurança.
 */
export function splitBody(body: string): { intro: string; sections: string[] } {
  const tree = createProcessor({ format: "mdx" }).parse(body);
  const starts = tree.children.flatMap((node) =>
    node.type === "heading" && node.depth === 2 ? [node.position?.start.offset ?? 0] : [],
  );
  if (starts.length !== SECTION_COUNT) {
    throw new Error(`o corpo precisa ter exatamente ${SECTION_COUNT} títulos \`##\` (tem ${starts.length})`);
  }
  return {
    intro: body.slice(0, starts[0]).trim(),
    sections: starts.map((start, index) => body.slice(start, starts[index + 1]).trim()),
  };
}
