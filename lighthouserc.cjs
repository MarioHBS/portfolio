// Lighthouse sobre `out/` no perfil celular (spec 008, §4.7).
// Nunca use `upload.target: "temporary-public-storage"`: publica o relatório.
const { chromium } = require("@playwright/test");

const PATHS = ["/pt/", "/en/", "/eo/sobre/", "/pt/projetos/", "/pt/projetos/fiado/", "/pt/contato/"];
const minimum = ["error", { minScore: 0.9, aggregationMethod: "median" }];

module.exports = {
  ci: {
    collect: {
      staticDistDir: "out",
      chromePath: chromium.executablePath(),
      numberOfRuns: 3,
      url: PATHS.map((path) => `http://localhost${path}`),
    },
    assert: {
      assertions: {
        "categories:performance": minimum,
        "categories:accessibility": minimum,
        "categories:best-practices": minimum,
        "categories:seo": minimum,
      },
    },
    upload: { target: "filesystem", outputDir: ".lighthouseci/reports" },
  },
};
