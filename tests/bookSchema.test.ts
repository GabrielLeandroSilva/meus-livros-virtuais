import { describe, expect, it } from "vitest";

import { bookSchema } from "../src/features/books/bookSchema";

describe("bookSchema", () => {
  it("aceita um livro mínimo e aplica os padrões de status e nota", () => {
    const result = bookSchema.safeParse({ titulo: "Dom Casmurro", autor: "Machado de Assis" });

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.status).toBe("quero_ler");
      expect(result.data.nota).toBe(0);
    }
  });

  it("aceita o livro completo com ISBN, editora, ano, páginas e capa", () => {
    const result = bookSchema.safeParse({
      titulo: "Clean Code",
      autor: "Robert C. Martin",
      editora: "Alta Books",
      ano: 2009,
      isbn: "9788576082675",
      genero: "Engenharia de software",
      paginas: 425,
      status: "lendo",
      nota: 4,
      descricao: "Boas práticas de código.",
      coverUrl: "https://covers.openlibrary.org/b/isbn/9788576082675-L.jpg",
    });

    expect(result.success).toBe(true);
  });

  it("exige título e autor", () => {
    const semTitulo = bookSchema.safeParse({ titulo: "", autor: "Autor" });
    const semAutor = bookSchema.safeParse({ titulo: "Título", autor: "" });

    expect(semTitulo.success).toBe(false);
    expect(semAutor.success).toBe(false);
  });

  it("valida ano, páginas, nota e status", () => {
    const base = { titulo: "Livro", autor: "Autor" };

    expect(bookSchema.safeParse({ ...base, ano: 999 }).success).toBe(false);
    expect(bookSchema.safeParse({ ...base, ano: 2101 }).success).toBe(false);
    expect(bookSchema.safeParse({ ...base, paginas: 0 }).success).toBe(false);
    expect(bookSchema.safeParse({ ...base, paginas: 12.5 }).success).toBe(false);
    expect(bookSchema.safeParse({ ...base, nota: 6 }).success).toBe(false);
    expect(bookSchema.safeParse({ ...base, nota: -1 }).success).toBe(false);
    expect(bookSchema.safeParse({ ...base, nota: 5 }).success).toBe(true);
    expect(bookSchema.safeParse({ ...base, status: "abandonado" }).success).toBe(false);
    expect(bookSchema.safeParse({ ...base, status: "lido" }).success).toBe(true);
  });

  it("aceita coverUrl vazia ou URL válida e rejeita texto que não é URL", () => {
    const base = { titulo: "Livro", autor: "Autor" };

    expect(bookSchema.safeParse({ ...base, coverUrl: "" }).success).toBe(true);
    expect(bookSchema.safeParse({ ...base, coverUrl: "https://exemplo.com/capa.jpg" }).success).toBe(true);
    expect(bookSchema.safeParse({ ...base, coverUrl: "capa.jpg" }).success).toBe(false);
  });
});
