import type { CategoriaLivro } from "../types/LivroTypes.js";

export function validarAnoPublicacao(ano: number): boolean {
    if (ano < 1450 || ano > new Date().getFullYear()) {
        return false;
    }

    return true;
}

export function calcularPrazoEmprestrimo(
    categoria: CategoriaLivro,
    prazo: number
): number {

    if (categoria === "ficcao") {
        return 7;

    } else if (categoria === "tecnico") {
        return 14;

    } else if (categoria === "historia") {
        return 10;

    } else if (categoria === "infantil") {
        return 7;
    }

    return prazo;
}