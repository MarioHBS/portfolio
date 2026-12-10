import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const config = [
  ...nextVitals,
  ...nextTs,
  {
    // Texto visível vem dos catálogos (messages/), nunca fixo no JSX.
    files: ["src/**/*.tsx"],
    rules: {
      "react/jsx-no-literals": ["error", { allowedStrings: ["·", "/"] }],
    },
  },
  {
    ignores: [
      ".next/**",
      "out/**",
      "out-fixture/**",
      "out-fixture-conservative/**",
      "out-conservative/**",
      "node_modules/**",
      "next-env.d.ts",
      "playwright-report/**",
      ".lighthouseci/**",
      "lighthouserc.cjs",
      "test-results/**",
    ],
  },
];

export default config;
