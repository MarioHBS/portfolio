import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { sitemapPaths } from "./helpers/site";

const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];
const SIZES = [
  { width: 360, height: 740 },
  { width: 1280, height: 800 },
];
const PATHS = [...sitemapPaths("out"), "/404.html", "/"];
const KEYBOARD_PATHS = ["/pt/", "/pt/projetos/", "/pt/projetos/fiado/", "/pt/contato/"];

/** A raiz redireciona no cliente: sem os chunks do Next, ela fica parada para a análise. */
async function open(page: Page, path: string) {
  if (path === "/") await page.route("**/_next/**/*.js", (route) => route.abort());
  await page.goto(path);
}

for (const scheme of ["light", "dark"] as const) {
  for (const viewport of SIZES) {
    test.describe(`axe: ${scheme}, ${viewport.width} px`, () => {
      test.use({ colorScheme: scheme, viewport });

      for (const path of PATHS) {
        test(`${path} sem violações`, async ({ page }) => {
          await open(page, path);
          const { violations } = await new AxeBuilder({ page }).withTags(TAGS).analyze();
          expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`)).toEqual([]);
          const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
          expect(overflow).toBeLessThanOrEqual(0);
        });
      }
    });
  }
}

test.describe("teclado", () => {
  for (const path of KEYBOARD_PATHS) {
    test(`${path}: Tab alcança todo controle, com foco visível`, async ({ page }) => {
      await page.goto(path);
      // Um grupo de rádios é uma só parada de Tab.
      const expected = await page.evaluate(() => {
        const groups = new Set<string>();
        return [...document.querySelectorAll<HTMLElement>("a[href], button, input, select, textarea")].filter((el) => {
          if (el.matches(":disabled") || !el.checkVisibility()) return false;
          if (!(el instanceof HTMLInputElement) || el.type !== "radio") return true;
          if (groups.has(el.name)) return false;
          groups.add(el.name);
          return true;
        }).length;
      });

      const stops = new Set<number>();
      for (let step = 0; step < expected; step += 1) {
        await page.keyboard.press("Tab");
        const focus = await page.evaluate(() => {
          const el = document.activeElement as HTMLElement;
          const style = getComputedStyle(el);
          return {
            index: [...document.querySelectorAll("*")].indexOf(el),
            outline: style.outlineStyle !== "none" && parseFloat(style.outlineWidth) > 0,
            html: el.outerHTML.slice(0, 120),
          };
        });
        expect(focus.outline, focus.html).toBe(true);
        stops.add(focus.index);
      }
      expect(stops.size).toBe(expected);
    });
  }

  test("os rádios dos filtros andam por setas, com foco visível", async ({ page }) => {
    await page.goto("/pt/projetos/");
    const radios = page.getByRole("group", { name: "Área" }).getByRole("radio");
    await radios.first().focus();
    await page.keyboard.press("ArrowDown");
    await expect(radios.nth(1)).toBeFocused();
    await expect(radios.nth(1)).toBeChecked();
    expect(await radios.nth(1).evaluate((el) => getComputedStyle(el).outlineStyle)).not.toBe("none");
  });
});

test.describe("movimento reduzido", () => {
  test.use({ contextOptions: { reducedMotion: "reduce" } });

  for (const path of KEYBOARD_PATHS) {
    test(`${path} sem transição nem animação`, async ({ page }) => {
      await page.goto(path);
      const moving = await page.evaluate(() =>
        [...document.querySelectorAll("*")]
          .filter((el) => {
            const style = getComputedStyle(el);
            return [style.transitionDuration, style.animationDuration].some((value) =>
              value.split(",").some((part) => parseFloat(part) > 0),
            );
          })
          .map((el) => el.outerHTML.slice(0, 120)),
      );
      expect(moving).toEqual([]);
    });
  }
});
