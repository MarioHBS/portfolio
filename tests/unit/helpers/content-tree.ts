import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

export const FIXTURE_ROOT = path.resolve("tests/fixtures/content-valid");
export const FIXTURE_CONTENT = path.join(FIXTURE_ROOT, "content");
export const FIXTURE_PUBLIC = path.join(FIXTURE_ROOT, "public");

export type Tree = {
  contentDir: string;
  publicDir: string;
  /** Reescreve um arquivo de `content/` (caminho relativo a `content/`). */
  edit: (relative: string, change: (text: string) => string) => void;
  cleanup: () => void;
};

/** Copia a fixture para um diretório temporário (a fixture e o `content/` real nunca são alterados). */
export function makeTree(): Tree {
  const root = mkdtempSync(path.join(tmpdir(), "content-"));
  cpSync(FIXTURE_ROOT, root, { recursive: true });
  const contentDir = path.join(root, "content");
  return {
    contentDir,
    publicDir: path.join(root, "public"),
    edit(relative, change) {
      const file = path.join(contentDir, relative);
      writeFileSync(file, change(readFileSync(file, "utf8")));
    },
    cleanup() {
      rmSync(root, { recursive: true, force: true });
    },
  };
}

// Os testes mexem em JSON de formato livre: `any` é o jeito mais curto de editar um campo aninhado.
/* eslint-disable @typescript-eslint/no-explicit-any */
/** Edita um JSON de `content/` como objeto. */
export function editJson(tree: Tree, relative: string, change: (data: any) => void): void {
  tree.edit(relative, (text) => {
    const data = JSON.parse(text);
    change(data);
    return JSON.stringify(data, null, 2);
  });
}
