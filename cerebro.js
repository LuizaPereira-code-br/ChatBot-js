// ==========================================
// bot/cerebro.js
// Lógica do chatbot (baseada em regras, sem IA)
// ==========================================

const { intencoes, nomesGeneros, filmes, respostas } = require("./dados");

// Modos de conversa permitidos
const modosValidos = ["normal", "formal", "informal", "giria"];

// Deixa o texto minúsculo, sem acento e sem pontuação
function normalizar(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")                  // separa letra do acento
    .replace(/[\u0300-\u036f]/g, "")   // remove os acentos
    .replace(/[^a-z0-9\s]/g, " ");     // troca pontuação por espaço
}

// Sorteia um item de uma lista
function escolherAleatorio(lista) {
  return lista[Math.floor(Math.random() * lista.length)];
}

// Descobre o que o usuário quis dizer
function detectarIntencao(texto) {
  // Espaços nas pontas evitam achar "oi" dentro de outra palavra
  const limpo = " " + normalizar(texto) + " ";

  for (const nome in intencoes) {
    for (const palavra of intencoes[nome]) {
      if (limpo.includes(" " + palavra + " ")) {
        return nome;
      }
    }
  }
  return "naoEntendi"; // nada encontrado
}

// Função principal: recebe mensagem e modo, devolve a resposta
function responder(texto, modo) {
  // Se o modo for inválido, usa o normal
  if (!modosValidos.includes(modo)) {
    modo = "normal";
  }

  const intencao = detectarIntencao(texto);

  // Se a intenção é um gênero, monta uma recomendação de filme
  if (filmes[intencao]) {
    const modelo = escolherAleatorio(respostas.recomendacao[modo]);
    return modelo
      .replace("{genero}", nomesGeneros[intencao])
      .replace("{filme}", escolherAleatorio(filmes[intencao]));
  }

  // Senão, usa a resposta pronta daquela intenção
  return escolherAleatorio(respostas[intencao][modo]);
}

module.exports = { responder };