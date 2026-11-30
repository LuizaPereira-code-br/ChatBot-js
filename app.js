// ==========================================
// public/js/app.js
// Parte do navegador: envia e mostra mensagens
// ==========================================

// Pega os elementos da página
const caixa = document.getElementById("caixa-chat");
const formulario = document.getElementById("formulario");
const campo = document.getElementById("campo-mensagem");

// Cria uma mensagem na tela
function adicionarMensagem(texto, autor) {
  const div = document.createElement("div");
  div.classList.add("mensagem", autor);
  div.textContent = texto;
  caixa.appendChild(div);
  caixa.scrollTop = caixa.scrollHeight; // desce a rolagem
}

// Ao enviar o formulário
formulario.addEventListener("submit", async (evento) => {
  evento.preventDefault(); // não recarrega a página

  const texto = campo.value.trim();
  if (texto === "") return;

  adicionarMensagem(texto, "usuario");
  campo.value = "";

  try {
    // Envia a mensagem para o servidor
    const resposta = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mensagem: texto })
    });
    const dados = await resposta.json();
    adicionarMensagem(dados.resposta, "bot");
  } catch (erro) {
    adicionarMensagem("Erro ao conectar com o servidor.", "sistema");
  }
});

// Mensagem de boas-vindas
adicionarMensagem("Olá! Digite um gênero (ação, comédia, terror...) ou 'ajuda'.", "bot");