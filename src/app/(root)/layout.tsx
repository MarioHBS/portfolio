import type { ReactNode } from "react";
import "@/styles/global.css";

// Só a raiz `/` usa este layout: uma página que redireciona para /pt/ ou /en/.
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        {/* eslint-disable-next-line @next/next/no-sync-scripts -- precisa bloquear a pintura (sem flash de tema) */}
        <script src="/theme-init.js" />
      </head>
      <body>{children}</body>
    </html>
  );
}
