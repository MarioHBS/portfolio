import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { CV_FILES, cvSourceFile } from "../../src/content/cv";

const FIXTURE = join("tests", "fixtures", "content-valid", "content");

// Cada saída leva só a variante do currículo do seu modo, byte a byte.
describe.each([
  ["out", "content", false],
  ["out-conservative", "content", true],
  ["out-fixture", FIXTURE, false],
  ["out-fixture-conservative", FIXTURE, true],
])("currículo em %s", (dir, content, conservative) => {
  it("tem exatamente os dois arquivos, iguais à variante do modo", () => {
    expect(readdirSync(join(dir, "cv")).sort()).toEqual(CV_FILES.map((cv) => cv.file).sort());
    for (const { file, source } of CV_FILES) {
      const published = readFileSync(join(dir, "cv", file));
      expect(published.equals(readFileSync(join(content, "cv", cvSourceFile(source, conservative)))), file).toBe(true);
    }
  });
});
