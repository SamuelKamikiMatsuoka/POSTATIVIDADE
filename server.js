const express = require("express");
const app = express();
const PORT = 8080;

app.use(express.json());

app.post("/mensagem", (req, res) => {
  try {
    const { nomePessoa, idadePessoa, timeFavorito } = req.body;

    if (!nomePessoa || !idadePessoa || !timeFavorito) {
      return res.status(400).json({
        error: "Dados Incompletos",
        mensagem:
          'Por favor envie "nomePessoa", "idadePessoa" e "timeFavorito" no corpo da requisição.',
      });
    }

    if ( isNaN(idadePessoa)  || idadePessoa < 0) {
      return res.status(400).json({
        error: "tipo de dado não valido",
        mensagem: 'O campo "idadePessoa" deve ser um número positivo.',
      });
    }

    const frasePersonalizada = `Olá, ${nomePessoa}! Você tem ${idadePessoa} anos e torce para o ${timeFavorito}!`;

    res.status(200).json({
      status: "Sucesso",
      mensagem: frasePersonalizada,
    });
  } catch (error) {
    console.error("Erro na rota /mensagem:", error.message);
    res.status(500).json({
      error: "Erro Interno do Servidor",
      detalhe: error.message,
    });
  }
});

app.listen(PORT, () => {
  console.log(` Servidor rodando no http://localhost:${PORT}`);
});
