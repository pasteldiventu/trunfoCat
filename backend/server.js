import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import { createServer } from 'http';
import { Server } from 'socket.io';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.join(__dirname, '..');

const app = express();
app.use(cors());
const httpServer = createServer(app);

const io = new Server(httpServer, {
  cors: { origin: '*' }
});

const cartasPath = path.join(rootDir, 'cartas.json');
const cartas = JSON.parse(fs.readFileSync(cartasPath, 'utf-8'));

function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function generateCode() {
  return Math.random().toString(36).slice(2, 8).toUpperCase();
}

const salas = new Map();

app.get('/api/cartas', (req, res) => {
  res.json(cartas);
});

app.get('/api/baralho', (req, res) => {
  res.json(shuffle(cartas));
});

app.use('/imagens', express.static(path.join(rootDir, 'imagens')));

const ATRIBUTOS = ['inteligencia', 'caos', 'aura', 'poder', 'tamanho'];

io.on('connection', (socket) => {
  socket.on('criarSala', () => {
    const codigo = generateCode();
    const baralho = shuffle(cartas);
    const metade = Math.floor(baralho.length / 2);
    const deck1 = baralho.slice(0, metade);
    const deck2 = baralho.slice(metade);
    salas.set(codigo, {
      deck1,
      deck2,
      socketId1: socket.id,
      socketId2: null,
      turn: 1,
      gameStarted: false
    });
    socket.join(codigo);
    socket.emit('salaCriada', {
      codigo,
      jogador: 1,
      cartaTopo: deck1[0],
      totalCartas: deck1.length,
      oponenteConectado: false
    });
  });

  socket.on('entrarSala', (codigo) => {
    const key = (codigo && typeof codigo === 'string' ? codigo : String(codigo)).toUpperCase();
    const sala = salas.get(key);
    if (!sala || sala.socketId2) {
      socket.emit('erroSala', { mensagem: 'Sala não encontrada ou já cheia.' });
      return;
    }
    sala.socketId2 = socket.id;
    sala.gameStarted = true;
    socket.join(key);
    socket.emit('entrouSala', {
      jogador: 2,
      cartaTopo: sala.deck2[0],
      totalCartas: sala.deck2.length,
      codigo: key
    });
    io.to(sala.socketId1).emit('oponenteEntrou', {
      totalCartasOponente: sala.deck2.length
    });
  });

  socket.on('escolherAtributo', ({ codigo, atributo }) => {
    const key = codigo?.toUpperCase?.() || codigo;
    const sala = salas.get(key);
    if (!sala || !ATRIBUTOS.includes(atributo)) return;
    const isPlayer1 = sala.socketId1 === socket.id;
    const carta1 = sala.deck1[0];
    const carta2 = sala.deck2[0];
    if (!carta1 || !carta2) return;
    const v1 = carta1[atributo] ?? 0;
    const v2 = carta2[atributo] ?? 0;
    let vencedor = 0;
    if (v1 > v2) vencedor = 1;
    else if (v2 > v1) vencedor = 2;
    else vencedor = Math.random() < 0.5 ? 1 : 2;

    if (vencedor === 1) {
      sala.deck1 = sala.deck1.slice(1);
      sala.deck1.push(carta1, carta2);
      sala.deck2 = sala.deck2.slice(1);
    } else {
      sala.deck2 = sala.deck2.slice(1);
      sala.deck2.push(carta2, carta1);
      sala.deck1 = sala.deck1.slice(1);
    }
    sala.turn = vencedor === 1 ? 2 : 1;
    const proximaCarta1 = sala.deck1[0] || null;
    const proximaCarta2 = sala.deck2[0] || null;

    const resultado = {
      atributo,
      carta1,
      carta2,
      vencedor,
      totalCartas1: sala.deck1.length,
      totalCartas2: sala.deck2.length,
      proximaCarta1,
      proximaCarta2,
      turn: sala.turn
    };

    io.to(key).emit('resultadoRodada', resultado);

    if (sala.deck1.length === 0 || sala.deck2.length === 0) {
      io.to(key).emit('fimDeJogo', { vencedor: sala.deck1.length > 0 ? 1 : 2 });
      salas.delete(key);
    }
  });
});

const PORT = process.env.PORT || 3001;
httpServer.listen(PORT, () => {
  console.log(`Backend rodando em http://localhost:${PORT}`);
});
