<template>
  <div class="app">
    <header class="header">
      <h1>Super Trunfo de Gatos</h1>
    </header>
    <main class="main">
      <EntrarSalaView
        v-if="tela === 'menu' && telaOnline === 'entrar'"
        :erro="erroSala"
        @entrar="entrarSala"
        @voltar="telaOnline = null; erroSala = ''"
      />
      <MenuView
        v-else-if="tela === 'menu'"
        @escolher-modo="iniciarModo"
        @criar-sala="iniciarCriarSala"
        @entrar-sala="telaOnline = 'entrar'"
      />
      <LobbyView
        v-else-if="tela === 'lobby'"
        :codigo="codigoSala"
        :jogador="jogadorOnline"
        :aguardando="aguardandoOponente"
        @voltar="sairLobby"
      />
      <GameView
        v-else-if="tela === 'jogo'"
        :modo="modo"
        :estado-local="estadoLocal"
        :estado-online="estadoOnline"
        :jogador-online="jogadorOnline"
        @jogar-atributo="onJogarAtributo"
        @proxima-rodada="limparResultadoLocal"
        @voltar="voltarMenu"
      />
      <FimView
        v-else-if="tela === 'fim'"
        :vencedor="vencedorFim"
        :modo="modo"
        :jogador-online="jogadorOnline"
        @jogar-novamente="voltarMenu"
      />
    </main>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, onUnmounted } from 'vue'
import MenuView from './views/MenuView.vue'
import LobbyView from './views/LobbyView.vue'
import EntrarSalaView from './views/EntrarSalaView.vue'
import GameView from './views/GameView.vue'
import FimView from './views/FimView.vue'
import { useJogoLocal } from './composables/useJogoLocal'
import { useJogoOnline } from './composables/useJogoOnline'

const tela = ref('menu')
const telaOnline = ref(null)
const modo = ref(null)
const codigoSala = ref('')
const jogadorOnline = ref(0)
const aguardandoOponente = ref(true)
const vencedorFim = ref(0)
const erroSala = ref('')

const { estado: estadoLocal, iniciar: iniciarLocal, jogarAtributo: jogarLocal, limparResultado: limparResultadoLocal } = useJogoLocal()
const {
  estado: estadoOnline,
  criarSala,
  entrarSala: entrarSalaOnline,
  jogarAtributo: jogarOnline,
  conectar,
  desconectar
} = useJogoOnline()

onMounted(() => {
  if (telaOnline.value === 'criar') conectar()
})
onUnmounted(() => desconectar())

function iniciarModo(m) {
  modo.value = m
  if (m === 'cpu' || m === 'local') {
    iniciarLocal(m)
    tela.value = 'jogo'
  }
}

function iniciarCriarSala() {
  modo.value = 'online'
  criarSala()
}

async function entrarSala(codigo) {
  erroSala.value = ''
  conectar()
  const ok = await entrarSalaOnline(codigo)
  if (!ok) {
    erroSala.value = 'Sala não encontrada ou já cheia. Tente outro código.'
    return
  }
  telaOnline.value = null
  tela.value = 'jogo'
}

function sairLobby() {
  desconectar()
  codigoSala.value = ''
  jogadorOnline.value = 0
  tela.value = 'menu'
  telaOnline.value = null
}

function onJogarAtributo(atributo) {
  if (modo.value === 'online') {
    jogarOnline(codigoSala.value, atributo)
  } else {
    const resultado = jogarLocal(atributo)
    if (resultado.fim) {
      vencedorFim.value = resultado.vencedor
      tela.value = 'fim'
    }
  }
}

function voltarMenu() {
  tela.value = 'menu'
  modo.value = null
  vencedorFim.value = 0
  codigoSala.value = ''
  jogadorOnline.value = 0
  desconectar()
}

function exibirLobby(codigo, jogador) {
  codigoSala.value = codigo
  jogadorOnline.value = jogador
  aguardandoOponente.value = jogador === 1
  tela.value = 'lobby'
}

function exibirJogoOnline() {
  tela.value = 'jogo'
  aguardandoOponente.value = false
}

function exibirFim(vencedor) {
  vencedorFim.value = vencedor
  tela.value = 'fim'
}

estadoOnline.onSalaCriada = (data) => {
  codigoSala.value = data.codigo
  jogadorOnline.value = data.jogador
  estadoOnline.cartaTopo = data.cartaTopo
  estadoOnline.totalCartas = data.totalCartas
  estadoOnline.turn = 1
  tela.value = 'lobby'
  aguardandoOponente.value = true
}

estadoOnline.onEntrouSala = (data) => {
  jogadorOnline.value = data.jogador
  estadoOnline.cartaTopo = data.cartaTopo
  estadoOnline.totalCartas = data.totalCartas
  estadoOnline.turn = 2
  tela.value = 'jogo'
}

estadoOnline.onOponenteEntrou = () => {
  aguardandoOponente.value = false
  tela.value = 'jogo'
}

estadoOnline.onResultadoRodada = (data) => {
  estadoOnline.totalCartas = jogadorOnline.value === 1 ? data.totalCartas1 : data.totalCartas2
  estadoOnline.cartaTopo = jogadorOnline.value === 1 ? data.proximaCarta1 : data.proximaCarta2
  estadoOnline.totalOponente = jogadorOnline.value === 1 ? data.totalCartas2 : data.totalCartas1
  estadoOnline.turn = data.turn
  estadoOnline.ultimoResultado = data
}

estadoOnline.onFimDeJogo = (data) => {
  exibirFim(data.vencedor)
}
</script>

<style scoped>
.app {
  min-height: 100vh;
  background: linear-gradient(160deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
  color: #eee;
}
.header {
  padding: 1rem;
  text-align: center;
  border-bottom: 1px solid rgba(255,255,255,0.1);
}
.header h1 {
  margin: 0;
  font-size: 1.75rem;
  font-weight: 700;
}
.main {
  padding: 1.5rem;
  max-width: 900px;
  margin: 0 auto;
}
</style>
