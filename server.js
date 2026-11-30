// ==========================================
// server.js
// Servidor web feito com Express
// ==========================================

const express = require("express");
const path = require("path");
const { responder } = require("./bot/cerebro");

const app = express();
const PORTA = 3000;

// Permite receber JSON no corpo das requisições
app.use(express.json());

// Entrega os arquivos da pasta "public" (HTML, CSS, JS)
app.use(express.static(path.join(__dirname, "public")));

// Rota do chat: recebe a mensagem e devolve a resposta do bot
app.post("/api/chat", (req, res) => {
  const { mensagem, modo } = req.body;

  // Validação: não aceita mensagem vazia
  if (!mensagem || !mensagem.trim()) {
    return res.status(400).json({ erro: "Mensagem vazia" });
  }

  res.json({ resposta: responder(mensagem, modo) });
});

// Liga o servidor
app.listen(PORTA, () => {
  console.log("CineBot rodando em http://localhost:" + PORTA);
});