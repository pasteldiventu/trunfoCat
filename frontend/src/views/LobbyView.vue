<template>
  <div class="lobby">
    <p class="titulo">Sala criada</p>
    <p class="codigo-label">Código da sala:</p>
    <p class="codigo">{{ codigo }}</p>
    <p class="instrucao">Envie este código para seu oponente. Quando ele entrar, o jogo começará.</p>
    <p v-if="aguardando" class="aguardando">Aguardando oponente...</p>
    <button class="btn btn-voltar" @click="$emit('voltar')">Voltar ao menu</button>
  </div>
</template>

<script setup>
defineProps({
  codigo: { type: String, default: '' },
  jogador: { type: Number, default: 1 },
  aguardando: { type: Boolean, default: true }
})
defineEmits(['voltar'])
</script>

<style scoped>
.lobby {
  text-align: center;
  max-width: 360px;
  margin: 0 auto;
}
.titulo {
  font-size: 1.25rem;
  margin-bottom: 1rem;
}
.codigo-label {
  opacity: 0.8;
  margin-bottom: 0.25rem;
}
.codigo {
  font-size: 1.75rem;
  font-weight: 700;
  letter-spacing: 0.2em;
  margin: 0.5rem 0 1rem;
  padding: 0.5rem 1rem;
  background: rgba(255,255,255,0.1);
  border-radius: 8px;
}
.instrucao {
  font-size: 0.9rem;
  opacity: 0.85;
  margin-bottom: 1rem;
}
.aguardando {
  color: #a0d8ff;
  margin-bottom: 1rem;
}
.btn-voltar {
  padding: 0.6rem 1.25rem;
  font-size: 0.95rem;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  background: rgba(255,255,255,0.15);
  color: #fff;
}
.btn-voltar:hover {
  background: rgba(255,255,255,0.25);
}
</style>
