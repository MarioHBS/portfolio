import { describe, expect, it } from "vitest";
import { decodeEmail, encodeEmail } from "@/content/email";

const EMAIL = { user: "nome.sobrenome+site", domain: "example.com" };

describe("encodeEmail e decodeEmail", () => {
  it("fazem a ida e a volta", () => {
    expect(decodeEmail(encodeEmail(EMAIL))).toBe("nome.sobrenome+site@example.com");
  });

  it("o texto codificado não traz o endereço, o usuário nem o domínio em claro", () => {
    const encoded = encodeEmail(EMAIL);
    expect(encoded).not.toContain("@");
    expect(encoded).not.toContain(EMAIL.user);
    expect(encoded).not.toContain(EMAIL.domain);
    expect(encoded).not.toContain("nome");
  });

  it("devolve null para texto que não é base64", () => {
    expect(decodeEmail("isto não é base64!")).toBeNull();
  });

  it("devolve null para base64 que não resulta em x@y", () => {
    expect(decodeEmail(btoa("semarroba"))).toBeNull();
    expect(decodeEmail(btoa("dois@@arrobas"))).toBeNull();
    expect(decodeEmail(btoa("com espaco@x"))).toBeNull();
    expect(decodeEmail("")).toBeNull();
  });
});
