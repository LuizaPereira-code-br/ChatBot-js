#  CineBot

Chatbot web de **recomendação de filmes** desenvolvido como projeto acadêmico. O CineBot identifica o gênero que o usuário procura e sugere um filme, adaptando o jeito de responder ao estilo de fala da pessoa.

##  Funcionalidades

- Recomenda filmes por gênero: ação, comédia, terror, romance, animação e ficção científica
- **Detecta automaticamente o estilo de fala** do usuário (normal, formal, informal ou gíria) e responde no mesmo tom
- Filtro de palavrões: o bot pede respeito e não segue a conversa ofensiva
- Entende mensagens com ou sem acento e maiúsculas
- Funciona **sem inteligência artificial**: é um chatbot baseado em regras

## Tecnologias

| Camada | Tecnologia |
|---|---|
| Back-end | Node.js + **Express** (framework) |
| Front-end | HTML, CSS e JavaScript |
| Comunicação | API REST (`POST /api/chat`) com JSON |

## Estrutura do projeto

```
cinebot/
├── server.js          # Servidor Express e rota da API
├── package.json       # Dependências e scripts
├── bot/
│   ├── dados.js       # Palavras-chave, respostas e filmes
│   └── cerebro.js     # Lógica do bot (intenção, estilo e resposta)
└── public/
    ├── index.html     # Tela do chat
    ├── css/
    │   └── style.css  # Estilos
    └── js/
        └── app.js     # Envio e exibição das mensagens
```

## Como executar

**Pré-requisito:** [Node.js](https://nodejs.org) (versão LTS)

```bash
# 1. Clone o repositório
git clone https://github.com/SEU-USUARIO/cinebot.git

# 2. Entre na pasta
cd cinebot

# 3. Instale as dependências
npm install

# 4. Inicie o servidor
node server.js
```

Depois, abra **http://localhost:3000** no navegador.

## Como funciona

1. O usuário digita uma mensagem no chat (`app.js`).
2. O navegador envia a mensagem para a rota `POST /api/chat` (`server.js`).
3. O `cerebro.js` normaliza o texto (minúsculas, sem acentos e sem pontuação).
4. O bot verifica se há **palavrões** e, depois, **detecta o estilo de fala** por um sistema de pontuação de palavras.
5. O bot identifica a **intenção** (saudação, gênero de filme, ajuda, etc.) por palavras-chave.
6. A resposta é escolhida na lista do estilo detectado e enviada de volta ao chat.

## Exemplos de uso

| Mensagem | Estilo detectado |
|---|---|
| `Poderia me indicar uma comédia, por favor?` | Formal |
| `vc indica um terror pra mim? blz` | Informal |
| `mano, bora um filme de ação, massa` | Gíria |
| `quero romance` | Normal |

## Melhorias futuras

- Mais gêneros e mais filmes
- Histórico de conversa
- Integração com uma API de filmes (ex.: TMDB)
- Hospedagem online

## Autores

- Maria Luiza P. de Oliveira 
- Maria Eduarda Gomes de Amorim 
- Ana Luísa Rodrigues

> Projeto desenvolvido para a disciplina de **FRONT-END FRAMEWORKS** · Professor(a): **ALAMY VERÍSSIMO** · 2026