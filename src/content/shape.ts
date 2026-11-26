type Kind = "null" | "array" | "object" | "string" | "number" | "boolean" | "undefined";

function kindOf(value: unknown): Kind {
  if (value === null) return "null";
  if (Array.isArray(value)) return "array";
  if (value === undefined) return "undefined";
  if (typeof value === "object") return "object";
  if (typeof value === "string") return "string";
  if (typeof value === "number") return "number";
  if (typeof value === "boolean") return "boolean";
  return "undefined";
}

/**
 * Compara a ESTRUTURA de dois valores (chaves dos objetos, comprimento dos arrays, tipo das folhas),
 * ignorando os valores. Devolve um texto por diferença, começando pelo caminho (`about.timeline[1].title`).
 * Existe porque `flattenKeys` de `src/i18n/keys.ts` trata array como folha.
 */
export function diffShape(a: unknown, b: unknown, path = ""): string[] {
  const here = path || "(raiz)";
  const kindA = kindOf(a);
  const kindB = kindOf(b);
  if (kindA !== kindB) return [`${here}: tipos diferentes (${kindA} ≠ ${kindB})`];

  if (kindA === "array") {
    const listA = a as unknown[];
    const listB = b as unknown[];
    const out: string[] = [];
    if (listA.length !== listB.length) out.push(`${here}: comprimento ${listA.length} ≠ ${listB.length}`);
    for (let index = 0; index < Math.min(listA.length, listB.length); index += 1) {
      out.push(...diffShape(listA[index], listB[index], `${path}[${index}]`));
    }
    return out;
  }

  if (kindA === "object") {
    const objA = a as Record<string, unknown>;
    const objB = b as Record<string, unknown>;
    const keys = [...new Set([...Object.keys(objA), ...Object.keys(objB)])].sort();
    return keys.flatMap((key) => {
      const child = path ? `${path}.${key}` : key;
      if (!(key in objB)) return [`${child}: só em A`];
      if (!(key in objA)) return [`${child}: só em B`];
      return diffShape(objA[key], objB[key], child);
    });
  }

  return [];
}
