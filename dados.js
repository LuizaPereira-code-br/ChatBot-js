// ==========================================
// bot/dados.js
// Guarda tudo o que o bot "sabe"
// ==========================================

// Palavras-chave de cada intenção (sempre minúsculas e sem acento)
const intencoes = {
  saudacao: ["oi", "ola", "bom dia", "boa tarde", "boa noite", "eae", "e ai", "salve", "opa"],
  despedida: ["tchau", "adeus", "ate mais", "falou", "flw", "fui"],
  agradecimento: ["obrigado", "obrigada", "valeu", "vlw", "brigado"],
  ajuda: ["ajuda", "help", "comandos", "o que voce faz"],
  acao: ["acao", "aventura", "luta", "explosao"],
  comedia: ["comedia", "engracado", "rir", "humor"],
  terror: ["terror", "medo", "susto", "assustador"],
  romance: ["romance", "romantico", "amor", "casal"],
  animacao: ["animacao", "desenho", "infantil"],
  ficcao: ["ficcao", "espaco", "futuro", "alienigena"]
};

// Nome bonito de cada gênero (para mostrar na resposta)
const nomesGeneros = {
  acao: "ação",
  comedia: "comédia",
  terror: "terror",
  romance: "romance",
  animacao: "animação",
  ficcao: "ficção científica"
};

// Lista de filmes de cada gênero
const filmes = {
  acao: ["Mad Max: Estrada da Fúria", "John Wick", "Velozes e Furiosos 5", "Os Vingadores"],
  comedia: ["Debi & Lóide", "As Branquelas", "Gente Grande", "Se Beber, Não Case"],
  terror: ["Invocação do Mal", "Corra!", "Um Lugar Silencioso", "Hereditário"],
  romance: ["Diário de uma Paixão", "Orgulho e Preconceito", "La La Land", "Como Eu Era Antes de Você"],
  animacao: ["Toy Story", "Divertida Mente", "Shrek", "Procurando Nemo"],
  ficcao: ["Interestelar", "Matrix", "A Origem", "Blade Runner 2049"]
};

// Respostas por intenção e por modo de conversa.
// Em "recomendacao", {genero} e {filme} são trocados pelo código.
const respostas = {
  saudacao: {
    normal: ["Olá! Eu sou o CineBot. Quer uma dica de filme?", "Oi! Posso te ajudar a escolher um filme."],
    formal: ["Saudações. Sou o CineBot, assistente de recomendação de filmes. Em que posso ajudá-lo?", "Seja bem-vindo. Como posso auxiliá-lo na escolha de um filme?"],
    informal: ["Oi! Tudo bem? Bora escolher um filme?", "E aí, beleza? Qual filme você quer ver hoje?"],
    giria: ["Eae, mano! Bora achar um filmão pra hoje?", "Salve! Chegou o cabra que entende de filme. Manda o gênero!"]
  },
  despedida: {
    normal: ["Tchau! Bom filme!", "Até mais! Aproveite a sessão."],
    formal: ["Até breve. Tenha uma excelente sessão de cinema.", "Despeço-me. Foi um prazer atendê-lo."],
    informal: ["Tchau! Depois me conta o que achou do filme.", "Até mais! Bom filme!"],
    giria: ["Falou, mano! Aproveita o filmão!", "Fui! Vê aí e depois me conta se era massa."]
  },
  agradecimento: {
    normal: ["De nada! Se quiser outra dica, é só falar.", "Por nada! Estou aqui para ajudar."],
    formal: ["Não há de quê. Estou à disposição.", "Foi um prazer ajudá-lo."],
    informal: ["De nada! Qualquer coisa é só chamar.", "Magina! Pode pedir mais dicas."],
    giria: ["Tmj, mano! Qualquer coisa é só chamar.", "Nada, parceiro! Tava na missão de ajudar."]
  },
  ajuda: {
    normal: ["Me diga um gênero: ação, comédia, terror, romance, animação ou ficção. Eu sugiro um filme!"],
    formal: ["Informe um gênero cinematográfico (ação, comédia, terror, romance, animação ou ficção) e farei uma recomendação."],
    informal: ["É só falar um gênero: ação, comédia, terror, romance, animação ou ficção. Eu indico um filme!"],
    giria: ["Joga um gênero aí: ação, comédia, terror, romance, animação ou ficção. Eu te passo um filmão!"]
  },
  recomendacao: {
    normal: ["Para {genero}, recomendo: {filme}.", "Que tal assistir {filme}? É um ótimo filme de {genero}."],
    formal: ["Para o gênero {genero}, sugiro o filme {filme}.", "Recomendo-lhe {filme}, excelente obra de {genero}."],
    informal: ["De {genero}, eu indico {filme}. Muito bom!", "Que tal ver {filme}? É de {genero} e é bem legal."],
    giria: ["Se é de {genero}, vê {filme}, é muito massa!", "Mano, assiste {filme}. Filme de {genero} nível top!"]
  },
  naoEntendi: {
    normal: ["Não entendi. Tente dizer um gênero, como comédia ou terror.", "Hmm, não compreendi. Digite 'ajuda' para ver o que eu faço."],
    formal: ["Peço desculpas, não compreendi. Digite 'ajuda' para ver as opções.", "Não foi possível entender sua mensagem. Informe um gênero de filme."],
    informal: ["Não entendi muito bem. Fala um gênero, tipo comédia ou ação.", "Ixi, me perdi. Digita 'ajuda' que eu te mostro o que sei fazer."],
    giria: ["Mano, não saquei. Manda um gênero, tipo terror ou ação.", "Eita, viajei aqui. Digita 'ajuda' que eu te explico."]
  }
};

// Exporta para outros arquivos poderem usar (require)
module.exports = { intencoes, nomesGeneros, filmes, respostas };