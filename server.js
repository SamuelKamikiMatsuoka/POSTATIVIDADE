const express = require("express");
const app = express();
const PORT = 8080;

app.use(express.json());

app.post("/soma", (req, res) => {
  try {
    const { numero1, numero2, numero3 } = req.body;

    const numerosParaSomar = [
      { nome: "numero1", valor: numero1 },
      { nome: "numero2", valor: numero2 },
      { nome: "numero3", valor: numero3 },
    ];

    const camposInvalidos = numerosParaSomar.filter(
      (item) => isNaN(item.valor) || isNaN(item.valor)
    );

    if (camposInvalidos.length > 0) {
      const nomesCamposInvalidos = camposInvalidos.map((item) => item.nome);

      return res.status(400).json({
        error: "Valores Inválidos",
        mensagem: "Todos os campos devem ser valores numéricos válidos.",
        camposComProblema: nomesCamposInvalidos,
      });
    }

    const resultadoSoma = numero1 + numero2 + numero3;

    res.status(200).json({
      status: "Sucesso",
      mensagem: "Soma realizada com êxito.",
      resultado: resultadoSoma,
    });
  } catch (error) {
    console.error("Erro na rota /soma:", error.message);
    res.status(500).json({
      error: "Erro Interno do Servidor",
      detalhe: error.message,
    });
  }
});

app.listen(PORT, () => {
  console.log(`[Projeto 2] Servidor rodando em http://localhost:${PORT}`);
});
