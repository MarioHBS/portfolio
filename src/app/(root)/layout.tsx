import type { ReactNode } from "react";
import ThemeScript from "@/components/ThemeScript/ThemeScript";
import "@/styles/global.css";

// Só a raiz `/` usa este layout: uma página que redireciona para /pt/, /en/ ou /eo/.
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body>{children}</body>
    </html>
  );
}
