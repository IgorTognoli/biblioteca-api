import type { Request, Response } from "express";
import { Livro } from "../models/Livro.js";
import type { CategoriaLivro } from "../types/LivroTypes.js";

import {
    validarAnoPublicacao,
    calcularPrazoEmprestrimo
} from "../services/livroService.js";

const livros: Livro[] = [];

let proximoId = 1;

// 01 - LISTAR TODOS OS LIVROS
export function listarLivros(req: Request, res: Response) {
    return res.status(200).json(livros);
}

// 02 - BUSCAR LIVRO PELO ID
export function buscarLivroPorId(req: Request, res: Response) {
    const id = Number(req.params.id);

    const livro = livros.find(l => l.getId() === id);

    if (!livro) {
        return res.status(404).json({
            mensagem: "Livro não encontrado."
        });
    }

    return res.status(200).json(livro);
}

// 03 - CADASTRAR LIVRO
export function cadastrarLivro(req: Request, res: Response) {
    const {
        id,
        titulo,
        autor,
        anoPublicacao,
        categoria,
        disponivel,
    } = req.body;

    if (!titulo || !autor || !anoPublicacao || !categoria) {
        return res.status(400).json({
            mensagem: "Preencha todos os campos obrigatórios."
        });
    }

    if (!validarAnoPublicacao(Number(anoPublicacao))) {
        return res.status(400).json({
            mensagem: "Ano de publicação inválido."
        });
    }

    const novoLivro = new Livro(
        Number(id),
        titulo,
        autor,
        Number(anoPublicacao),
        categoria as CategoriaLivro,
        disponivel,
    );

    livros.push(novoLivro);

    const prazo = calcularPrazoEmprestrimo(
        categoria as CategoriaLivro,
        0
    );

    proximoId++;

    return res.status(201).json({
        mensagem: "Livro cadastrado com sucesso!",
        livro: novoLivro,
        prazoEmprestimo: prazo
    });
}

// 04 - ATUALIZAR LIVRO
export function atualizarLivro(req: Request, res: Response) {
    const id = Number(req.params.id);

    const indice = livros.findIndex(l => l.getId() === id);

    if (indice === -1) {
        return res.status(404).json({
            mensagem: "Livro não encontrado."
        });
    }

    const {
        titulo,
        autor,
        anoPublicacao,
        categoria,
        disponivel
    } = req.body;

    if (!titulo || !autor || !anoPublicacao || !categoria) {
        return res.status(400).json({
            mensagem: "Preencha todos os campos obrigatórios."
        });
    }

    if (!validarAnoPublicacao(Number(anoPublicacao))) {
        return res.status(400).json({
            mensagem: "Ano de publicação inválido."
        });
    }

    const livroAtualizado = new Livro(
        id,
        titulo,
        autor,
        Number(anoPublicacao),
        categoria as CategoriaLivro,
        disponivel ?? livros[indice]!.getDisponivel()
    );

    livros[indice] = livroAtualizado;

    return res.status(200).json({
        mensagem: "Livro atualizado com sucesso!",
        livro: livroAtualizado
    });
}

// 05 - EXCLUIR LIVRO
export function excluirLivro(req: Request, res: Response) {
    const id = Number(req.params.id);

    const indice = livros.findIndex(l => l.getId() === id);

    if (indice === -1) {
        return res.status(404).json({
            mensagem: "Livro não encontrado."
        });
    }

    livros.splice(indice, 1);

    return res.status(200).json({
        mensagem: "Livro excluído com sucesso!"
    });
}