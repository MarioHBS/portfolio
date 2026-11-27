import { evaluate } from "@mdx-js/mdx";
import * as runtime from "react/jsx-runtime";
import { mdxComponents } from "./components";

/**
 * Renderiza um trecho do corpo de um estudo de caso, no build. `evaluate` executa o conteúdo como código:
 * só o conteúdo do próprio repositório passa por aqui, depois das regras de `checkContent`.
 */
export default async function MdxContent({ source }: { source: string }) {
  const { default: Content } = await evaluate(source, { ...runtime, baseUrl: import.meta.url });
  return <Content components={mdxComponents} />;
}
