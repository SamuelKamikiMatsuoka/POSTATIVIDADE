
const express = require('express');
const app = express();
const PORT = 8081;
app.post('/mensagem', (req, res) => {
    try {
        const { nomeUser, idadeUser, timeUSer } = req.body;
        console.log(nome, idade, time);
        res.status(201).json({ message: `Ola ${nomeUser}, Você tem ${idadeUser} anos e torce para o ${timeUser}!`});

    } catch (error) {
       console.error(error);
        res.status(500).json({ message: 'Ocorreu um erro ao processar', errorMessage: error.message}) 
    }
})
app.listen(PORT, () => {
    console.log(`Server rodando na: http://localhost:${PORT}`);
})
