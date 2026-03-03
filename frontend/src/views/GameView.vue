<template>
  <div class="game">
    <div class="placar">
      <span>{{ labelJogador1 }}: {{ total1 }}</span>
      <span>{{ labelJogador2 }}: {{ total2 }}</span>
    </div>
    <div class="cartas">
      <div class="carta-slot">
        <p class="slot-label">{{ labelJogador1 }}</p>
        <Carta
          :carta="carta1"
          :mostrar-atributos="true"
          :atributo-rodada="ultimoResultado?.atributo ?? ''"
          :venceu="ultimoResultado ? ultimoResultado.vencedor === 1 : null"
        />
      </div>
      <div class="carta-slot">
        <p class="slot-label">{{ labelJogador2 }}</p>
        <Carta
          :carta="carta2"
          :mostrar-atributos="mostrarCarta2"
          :atributo-rodada="ultimoResultado?.atributo ?? ''"
          :venceu="ultimoResultado ? ultimoResultado.vencedor === 2 : null"
        />
      </div>
    </div>
    <div v-if="ultimoResultado" class="resultado">
      <p>
        Atributo: {{ labelAtributo(ultimoResultado.atributo) }} —
        {{ mensagemVencedor(ultimoResultado.vencedor) }}
      </p>
    </div>
    <SeletorAtributo
      v-if="podeJogar && !ultimoResultado"
      :disabled="false"
      @escolher="onEscolher"
    />
    <p v-else-if="modo === 'online' && !ultimoResultado" class="aguarde">Aguardando o oponente...</p>
    <p v-else-if="modo === 'local' && !ultimoResultado" class="aguarde">Vez do Jogador {{ turn }}.</p>
    <div v-if="ultimoResultado && !fimDeJogo && !isOnline" class="botoes-rodada">
      <button class="btn btn-proxima" @click="$emit('proxima-rodada')">Próxima rodada</button>
    </div>
    <div class="botoes-footer">
      <button class="btn-voltar" @click="$emit('voltar')">Desistir / Menu</button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import Carta from '../components/Carta.vue'
import SeletorAtributo from '../components/SeletorAtributo.vue'

const props = defineProps({
  modo: { type: String, required: true },
  estadoLocal: { type: Object, default: null },
  estadoOnline: { type: Object, default: null },
  jogadorOnline: { type: Number, default: 0 }
})
const emit = defineEmits(['jogar-atributo', 'voltar', 'proxima-rodada'])

const labels = {
  inteligencia: 'Inteligência',
  caos: 'Caos',
  aura: 'Aura',
  poder: 'Poder',
  tamanho: 'Tamanho'
}

const isOnline = computed(() => props.modo === 'online')

const total1 = computed(() => {
  if (isOnline.value) return props.jogadorOnline === 1 ? props.estadoOnline?.totalCartas ?? 0 : props.estadoOnline?.totalOponente ?? 0
  return props.estadoLocal?.total1 ?? 0
})
const total2 = computed(() => {
  if (isOnline.value) return props.jogadorOnline === 2 ? props.estadoOnline?.totalCartas ?? 0 : props.estadoOnline?.totalOponente ?? 0
  return props.estadoLocal?.total2 ?? 0
})

const labelJogador1 = computed(() => {
  if (props.modo === 'cpu') return 'Você'
  if (isOnline.value) return props.jogadorOnline === 1 ? 'Você' : 'Oponente'
  return 'Jogador 1'
})
const labelJogador2 = computed(() => {
  if (props.modo === 'cpu') return 'CPU'
  if (isOnline.value) return props.jogadorOnline === 2 ? 'Você' : 'Oponente'
  return 'Jogador 2'
})

const carta1 = computed(() => {
  if (isOnline.value) {
    if (props.estadoOnline?.ultimoResultado) {
      const r = props.estadoOnline.ultimoResultado
      return props.jogadorOnline === 1 ? r.carta1 : r.carta2
    }
    return props.jogadorOnline === 1 ? props.estadoOnline?.cartaTopo : null
  }
  if (props.estadoLocal?.ultimoResultado) {
    return props.estadoLocal.ultimoResultado.carta1
  }
  return props.estadoLocal?.cartaTopo1 ?? null
})
const carta2 = computed(() => {
  if (isOnline.value) {
    if (props.estadoOnline?.ultimoResultado) {
      const r = props.estadoOnline.ultimoResultado
      return props.jogadorOnline === 1 ? r.carta2 : r.carta1
    }
    return props.jogadorOnline === 2 ? props.estadoOnline?.cartaTopo : null
  }
  if (props.estadoLocal?.ultimoResultado) {
    return props.estadoLocal.ultimoResultado.carta2
  }
  if (props.modo === 'cpu') return null
  return props.estadoLocal?.cartaTopo2 ?? null
})

const mostrarCarta2 = computed(() => {
  if (props.modo === 'cpu') return !!props.estadoLocal?.ultimoResultado
  if (isOnline.value) return !!props.estadoOnline?.ultimoResultado
  return true
})

const ultimoResultado = computed(() => {
  if (isOnline.value) return props.estadoOnline?.ultimoResultado ?? null
  return props.estadoLocal?.ultimoResultado ?? null
})

const turn = computed(() => {
  if (isOnline.value) return props.estadoOnline?.turn ?? 1
  return props.estadoLocal?.turn ?? 1
})

const podeJogar = computed(() => {
  if (isOnline.value) return turn.value === props.jogadorOnline
  if (props.modo === 'cpu') return !props.estadoLocal?.ultimoResultado
  return !props.estadoLocal?.ultimoResultado
})

const fimDeJogo = computed(() => total1.value === 0 || total2.value === 0)

function labelAtributo(key) {
  return labels[key] || key
}

function mensagemVencedor(vencedor) {
  if (props.modo === 'cpu') return vencedor === 1 ? 'Você ganhou a rodada!' : 'CPU ganhou a rodada!'
  if (isOnline.value) return vencedor === props.jogadorOnline ? 'Você ganhou a rodada!' : 'Oponente ganhou a rodada!'
  return vencedor === 1 ? 'Jogador 1 ganhou!' : 'Jogador 2 ganhou!'
}

function onEscolher(atributo) {
  emit('jogar-atributo', atributo)
}
</script>

<style scoped>
.game {
  text-align: center;
}
.placar {
  display: flex;
  justify-content: space-around;
  margin-bottom: 1rem;
  font-size: 1rem;
  opacity: 0.9;
}
.cartas {
  display: flex;
  justify-content: center;
  gap: 1.5rem;
  flex-wrap: wrap;
  margin-bottom: 1rem;
}
.carta-slot {
  display: flex;
  flex-direction: column;
  align-items: center;
}
.slot-label {
  margin-bottom: 0.5rem;
  font-size: 0.9rem;
  opacity: 0.85;
}
.resultado {
  margin: 0.75rem 0;
  padding: 0.5rem;
  background: rgba(255,255,255,0.08);
  border-radius: 8px;
  font-size: 0.95rem;
}
.aguarde {
  margin: 1rem 0;
  opacity: 0.8;
}
.btn-voltar {
  margin-top: 1.5rem;
  padding: 0.5rem 1rem;
  font-size: 0.9rem;
  border: none;
  border-radius: 6px;
  background: rgba(255,255,255,0.1);
  color: #fff;
  cursor: pointer;
}
.botoes-rodada {
  margin: 1rem 0;
}
.btn-proxima {
  padding: 0.6rem 1.25rem;
  font-size: 1rem;
  border: none;
  border-radius: 8px;
  background: #2d5a27;
  color: #fff;
  cursor: pointer;
}
.btn-proxima:hover {
  background: #3d7a35;
}
.botoes-footer {
  margin-top: 1rem;
}
.btn-voltar:hover {
  background: rgba(255,255,255,0.2);
}
</style>
