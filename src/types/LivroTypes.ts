export type CategoriaLivro = "ficcao" | "tecnico" | "historia" | "infantil"

export interface LivroDados {
    titulo: string,
    autor: string,
    anoPublicacao: number,
    categoria: CategoriaLivro,
    disponivel: boolean,
}