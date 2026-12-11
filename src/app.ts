import express from "express";
import router from "./routers/livroRouter.js"

const app = express();

app.use(express.json());

app.use("/livros", router);

app.get("/", (req, res) => {
    res.json({
        mensagem: "API funcionando!"
    });
});

app.listen(3000, () => {
    console.log("(http://localhost:3000) Servidor executando na porta 3000.");
});