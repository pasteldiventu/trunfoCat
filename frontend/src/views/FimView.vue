<template>
  <div class="fim">
    <h2 class="titulo">Fim de jogo</h2>
    <p class="mensagem">{{ mensagemVencedor }}</p>
    <button class="btn-novamente" @click="$emit('jogar-novamente')">Jogar novamente</button>
  </div>
</template>

<script setup>
import { computed } from 'vue'
const props = defineProps({
  vencedor: { type: Number, default: 0 },
  modo: { type: String, default: '' },
  jogadorOnline: { type: Number, default: 0 }
})
defineEmits(['jogar-novamente'])

const mensagemVencedor = computed(() => {
  if (props.modo === 'cpu') {
    return props.vencedor === 1 ? 'Você venceu!' : 'A CPU venceu!'
  }
  if (props.modo === 'online') {
    return props.vencedor === props.jogadorOnline ? 'Você venceu!' : 'O oponente venceu!'
  }
  return props.vencedor === 1 ? 'Jogador 1 venceu!' : 'Jogador 2 venceu!'
})
</script>

<style scoped>
.fim {
  text-align: center;
  padding: 2rem;
}
.titulo {
  margin-bottom: 1rem;
  font-size: 1.5rem;
}
.mensagem {
  font-size: 1.25rem;
  margin-bottom: 1.5rem;
  color: #a0d8ff;
}
.btn-novamente {
  padding: 0.75rem 1.5rem;
  font-size: 1rem;
  border: none;
  border-radius: 8px;
  background: #0f3460;
  color: #fff;
  cursor: pointer;
}
.btn-novamente:hover {
  background: #1a4a7a;
}
</style>
