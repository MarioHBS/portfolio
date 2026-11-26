import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  // `next/image` na exportação estática não tem otimizador: as capturas saem como <img> comum.
  images: { unoptimized: true },
  // Só os builds de variante (scripts/build-variant.mjs) definem `NEXT_DIST_DIR`; no build normal fica `out/`.
  distDir: process.env.NEXT_DIST_DIR || undefined,
};

export default withNextIntl(nextConfig);
