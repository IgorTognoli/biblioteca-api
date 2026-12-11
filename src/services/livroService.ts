import type { CategoriaLivro } from "../types/LivroTypes.js"

export function validarAnoPublicacao(ano: number): boolean {
   if (ano < 1450) {
        return false;

   } else if (ano > new Date().getFullYear()) {
        return false;

   } 

    return true;
}

export function calcularPrazoEmprestrimo(categoria: CategoriaLivro, prazo: number): number {
    if (categoria == "ficcao") {
        return prazo = 7

    } else if (categoria == "tecnico") {
        return prazo = 14

    } else if (categoria == "historia") {
        return prazo = 10

    } else if (categoria == "infantil") {
        return prazo = 7
        
    }

    return prazo
}