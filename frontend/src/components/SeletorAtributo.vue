<template>
  <div class="seletor">
    <p class="instrucao">Escolha o atributo para comparar:</p>
    <div class="botoes-atr">
      <button
        v-for="key in atributos"
        :key="key"
        class="btn-atr"
        :disabled="disabled"
        @click="$emit('escolher', key)"
      >
        {{ labels[key] }}
      </button>
    </div>
  </div>
</template>

<script setup>
const labels = {
  inteligencia: 'Inteligência',
  caos: 'Caos',
  aura: 'Aura',
  poder: 'Poder',
  tamanho: 'Tamanho'
}
const atributos = ['inteligencia', 'caos', 'aura', 'poder', 'tamanho']
defineProps({
  disabled: { type: Boolean, default: false }
})
defineEmits(['escolher'])
</script>

<style scoped>
.seletor {
  margin-top: 1rem;
}
.instrucao {
  margin-bottom: 0.5rem;
  font-size: 0.95rem;
  opacity: 0.9;
}
.botoes-atr {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  justify-content: center;
}
.btn-atr {
  padding: 0.5rem 0.85rem;
  font-size: 0.9rem;
  border: 1px solid rgba(255,255,255,0.3);
  border-radius: 6px;
  background: rgba(255,255,255,0.08);
  color: #fff;
  cursor: pointer;
  transition: background 0.2s;
}
.btn-atr:hover:not(:disabled) {
  background: rgba(255,255,255,0.18);
}
.btn-atr:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>
