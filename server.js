
import express from 'express';
const app = express();
const porta = 8080; 


app.use(express.json());


app.post('/mensagem', (req, res) => {
  const { nome, idade, time } = req.body;

try {
    if (!nome || !idade || !time) {
    return res.status(400).json({ error: 'Todos os dados (nome, idade, time) são obrigatórios.' });
    
} catch (error) {
     res.status(200).json({ mensagem: frase });
}
  
  const frase = `Olá, ${nome}! Você tem ${idade} anos e torce para o ${time}!`;


}
});


app.listen(porta, () => {
  console.log(`Servidor rodando em http://localhost:${porta}`);
});


