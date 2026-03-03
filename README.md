# Super Trunfo de Gatos

Jogo de cartas no estilo Super Trunfo com 16 gatos e 5 atributos: Inteligência, Caos, Aura, Poder e Tamanho.

## Modos de jogo

- **Jogador x CPU** — partida local contra a máquina
- **Jogador x Jogador (local)** — dois jogadores no mesmo teclado/tela
- **Jogador x Jogador (online)** — criar sala ou entrar com código; partida em tempo real via WebSockets

## Como rodar

### Backend (obrigatório para o modo online e para servir cartas/imagens)

```bash
cd backend
npm install
npm start
```

O servidor sobe em `http://localhost:3001` (API REST em `/api/cartas`, `/api/baralho` e Socket.io para salas).

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Acesse `http://localhost:5173`. O Vite faz proxy de `/api` e `/imagens` para o backend; deixe o backend rodando para o modo online e para carregar as cartas pela API.

### Rodar os dois

Em um terminal: `cd backend && npm start`  
Em outro: `cd frontend && npm run dev`

## Estrutura

- `cartas.json` — 16 cartas com atributos (raiz do projeto; o backend lê daqui)
- `imagens/` — PNGs dos gatos (servidas pelo backend em `/imagens` e copiadas para `frontend/public/imagens/`)
- `backend/` — Node + Express + Socket.io (API + salas online)
- `frontend/` — Vue 3 + Vite (menu, jogo, fim; cliente Socket.io para online)

## Deploy

O projeto tem duas partes: **frontend estático** (Vue) e **backend com WebSockets** (Node + Socket.io). O modo online depende do backend; PvCPU e PvP local funcionam só com o frontend.

### O que vai no .gitignore

- `node_modules/` (frontend e backend)
- `frontend/dist/` (build do Vite)
- `.env` e `.env.local` (nunca commitar chaves ou URLs secretas)
- Arquivos de IDE (`.idea/`, `.vscode/`) e sistema (`.DS_Store`) conforme preferir

### Onde fazer deploy

| Parte     | Onde deployar | Observação |
|----------|----------------|------------|
| **Frontend** | **Vercel**, **Netlify**, **Cloudflare Pages** ou **GitHub Pages** | Build: `cd frontend && npm run build`; publicar a pasta `frontend/dist`. Definir variável de ambiente com a URL do backend (ex.: `VITE_API_URL=https://seu-backend.onrender.com`) e usar no frontend para API e Socket.io. |
| **Backend**  | **Railway**, **Render** ou **Fly.io** | Precisa de Node e suporte a WebSockets (Socket.io). Não usar funções serverless (Vercel/Netlify Functions) para o backend deste jogo — conexões longas e Socket.io funcionam mal lá. |

**Sugestão prática:**  
- **Backend:** Render (plano free) ou Railway — sobe o `backend/` (raiz do repo = backend, ou configurar root e comando `node server.js`).  
- **Frontend:** Vercel ou Netlify — conectar o repo, build em `frontend`, output `frontend/dist`.  
- No frontend, configurar a URL do backend (ex.: `VITE_API_URL`) e no código usar essa URL para `fetch` e para o cliente Socket.io.

### Front acessar a API já deployada

a API está em **https://trunfo-cat-q7y6.vercel.app**:

1. **Build local:** no `frontend` já existe `.env.production` com `VITE_API_URL=https://trunfo-cat-q7y6.vercel.app`. Rode `npm run build` dentro de `frontend` e o build usará essa URL (chamadas à API e Socket.io).
2. **Deploy do front na Vercel/Netlify:** no painel do projeto do frontend, crie a variável de ambiente **`VITE_API_URL`** = `https://trunfo-cat-q7y6.vercel.app` (sem barra no final). Faça um novo deploy para o build pegar a variável.
