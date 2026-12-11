# 📚 Biblioteca API

> API REST para gerenciamento de livros, desenvolvida com **Node.js, Express e TypeScript**.

![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=white)
![REST API](https://img.shields.io/badge/REST-API-2563EB?style=flat-square)

---

## ✨ Sobre o projeto

A **Biblioteca API** é uma aplicação backend desenvolvida para gerenciar o catálogo de uma biblioteca por meio de uma API REST.

Construída com TypeScript e Express, a aplicação implementa operações CRUD completas, permitindo cadastrar, consultar, atualizar e excluir livros.

O projeto também conta com regras de negócio específicas, como validação do ano de publicação e cálculo automático do prazo de empréstimo conforme a categoria do livro.

Os registros são armazenados em memória, sem necessidade de conexão com banco de dados.

## 🚀 Funcionalidades

- [x] Cadastro de livros.
- [x] Listagem de todos os livros.
- [x] Busca de livros por ID.
- [x] Atualização de registros.
- [x] Exclusão de livros.
- [x] Validação do ano de publicação.
- [x] Cálculo do prazo de empréstimo por categoria.
- [x] Armazenamento em memória.

## 🛠️ Tecnologias

| Tecnologia | Finalidade |
|---|---|
| Node.js | Ambiente de execução |
| TypeScript | Tipagem estática |
| Express 5 | Construção da API |
| tsx | Execução do TypeScript |
| Postman | Testes das requisições |

## 🏗️ Estrutura do projeto

```text
src/
├── controllers/
│   └── livroController.ts
├── models/
│   └── Livro.ts
├── routers/
│   └── livroRouter.ts
├── services/
│   └── livroService.ts
├── types/
│   └── LivroTypes.ts
└── app.ts
```

### Organização das camadas

| Camada | Responsabilidade |
|---|---|
| Models | Representação da entidade Livro |
| Controllers | Gerenciamento das requisições e respostas |
| Routers | Definição dos endpoints |
| Services | Regras de negócio e validações |
| Types | Definição dos tipos e categorias |
| App | Inicialização e configuração do servidor |

## 🔌 Endpoints

Todos os endpoints utilizam o prefixo `/api/livros`.

| Método | Endpoint | Descrição |
|---|---|---|
| `GET` | `/api/livros` | Lista todos os livros |
| `GET` | `/api/livros/:id` | Busca um livro por ID |
| `POST` | `/api/livros` | Cadastra um livro |
| `PUT` | `/api/livros/:id` | Atualiza um livro |
| `DELETE` | `/api/livros/:id` | Exclui um livro |

## 📖 Regras de negócio

### Validação de publicação

O ano de publicação deve ser igual ou superior a 1450 e não pode ultrapassar o ano atual.

### Prazo de empréstimo

O prazo é determinado automaticamente de acordo com a categoria do livro.

| Categoria | Prazo |
|---|---:|
| Ficção | 7 dias |
| Técnico | 14 dias |
| História | 10 dias |
| Infantil | 7 dias |

## 📝 Exemplo de requisição

**Cadastrar um livro**

`POST /api/livros`

```json
{
  "titulo": "Clean Code",
  "autor": "Robert C. Martin",
  "anoPublicacao": 2008,
  "categoria": "tecnico"
}
```

A disponibilidade inicial do livro é definida automaticamente como `true`.

## ⚙️ Como executar

### Pré-requisitos

- Node.js
- npm
- Git

**1. Clone o repositório**

```bash
git clone https://github.com/IgorTognoli/biblioteca-api.git
```

**2. Entre na pasta**

```bash
cd biblioteca-api
```

**3. Instale as dependências**

```bash
npm install
```

**4. Inicie o servidor**

```bash
npm run dev
```

A API estará disponível em:

`http://localhost:3000`

## 🧪 Testes

Os testes das requisições podem ser realizados utilizando o Postman.

URL base:

`http://localhost:3000/api/livros`

Para requisições `POST` e `PUT`, utilize o formato JSON e o cabeçalho `Content-Type: application/json`.

## 💾 Armazenamento

Os livros são armazenados em um array em memória, permitindo a manipulação dos registros sem a necessidade de um banco de dados.

**Importante:** os dados não são persistentes. Ao reiniciar o servidor, todos os registros cadastrados são perdidos.

## 📚 Aprendizados

Este projeto proporcionou a aplicação prática de conceitos fundamentais do desenvolvimento backend:

- Desenvolvimento de APIs REST.
- Programação orientada a objetos.
- TypeScript e tipagem estática.
- Arquitetura em camadas.
- Operações CRUD.
- Manipulação de arrays e objetos.
- Validação de dados.
- Métodos HTTP e códigos de resposta.

---

## 👨‍💻 Autor

**Igor Tognoli**

Projeto desenvolvido para fins acadêmicos e de aprendizado em desenvolvimento backend.

---