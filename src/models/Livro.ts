import type { CategoriaLivro } from "../types/LivroTypes.js"

export class Livro {

    private id: number;
    private titulo: string;
    private autor: string;
    private anoPublicacao: number;
    private categoria: CategoriaLivro;
    private disponivel: boolean;

    constructor(
        id: number,
        titulo: string,
        autor: string,
        anoPublicacao: number,
        categoria: CategoriaLivro,
        disponivel: boolean,
    ) {
        this.id = id;
        this.titulo = titulo;
        this.autor = autor;
        this.anoPublicacao = anoPublicacao;
        this.categoria = categoria;
        this.disponivel = disponivel;
    }

    getId(): number {
        return this.id;
    }

    getTitulo(): string {
        return this.titulo;
    }

    getAutor(): string {
        return this.autor;
    }

    getAnoPublicacao(): number {
        return this.anoPublicacao;
    }

    getCategoria(): CategoriaLivro {
        return this.categoria;
    }

    getDisponivel(): boolean {
        return this.disponivel;
    }

}