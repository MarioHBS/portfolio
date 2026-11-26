import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";

type Props = {
  href: string;
  children: ReactNode;
  className?: string;
};

/** Todo link para fora do site: abre em nova aba, com `rel` seguro e aviso para leitor de tela. */
export default async function ExternalLink({ href, children, className }: Props) {
  const t = await getTranslations("Common");

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <span className="visually-hidden">
        {" "}
        {t("external")}
      </span>
    </a>
  );
}
