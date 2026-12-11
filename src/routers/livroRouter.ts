import { Router } from "express";

import {
    listarLivros,
    buscarLivroPorId,
    cadastrarLivro,
    atualizarLivro,
    excluirLivro
} from "../controllers/livroController.js";

const router = Router();

// LISTAR TODOS OS LIVROS
router.get("/", listarLivros);

// BUSCAR LIVRO POR ID
router.get("/:id", buscarLivroPorId);

// CADASTRAR LIVRO
router.post("/", cadastrarLivro);

// ATUALIZAR LIVRO
router.put("/:id", atualizarLivro);

// EXCLUIR LIVRO
router.delete("/:id", excluirLivro);

export default router;