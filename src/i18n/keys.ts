/** Chaves aninhadas de um objeto como "A.b.c", em ordem alfabética. */
export function flattenKeys(obj: unknown, prefix = ""): string[] {
  if (obj === null || typeof obj !== "object" || Array.isArray(obj)) {
    return prefix ? [prefix] : [];
  }
  const keys = Object.entries(obj as Record<string, unknown>).flatMap(([key, value]) =>
    flattenKeys(value, prefix ? `${prefix}.${key}` : key),
  );
  return keys.sort();
}

/** Compara o conjunto de chaves de dois catálogos. */
export function diffKeys(a: unknown, b: unknown): { onlyInA: string[]; onlyInB: string[] } {
  const keysA = new Set(flattenKeys(a));
  const keysB = new Set(flattenKeys(b));
  return {
    onlyInA: [...keysA].filter((key) => !keysB.has(key)).sort(),
    onlyInB: [...keysB].filter((key) => !keysA.has(key)).sort(),
  };
}
