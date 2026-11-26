"use client";

import { useSyncExternalStore } from "react";
import { decodeEmail } from "@/content/email";

const subscribe = () => () => {};

/**
 * E-mail ofuscado: no servidor e antes da hidratação (e sem JavaScript) mostra só o `fallback`;
 * no navegador decodifica o endereço e mostra o link `mailto:`.
 */
export default function EmailLink({ encoded, fallback }: { encoded: string; fallback: string }) {
  const address = useSyncExternalStore(
    subscribe,
    () => decodeEmail(encoded),
    () => null,
  );

  return address ? <a href={`mailto:${address}`}>{address}</a> : <span>{fallback}</span>;
}
