import express from "express";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        mensagem: "API funcionando!"
    });
});

app.listen(3000, () => {
    console.log("(http://localhost:3000) Servidor executando na porta 3000.");
});