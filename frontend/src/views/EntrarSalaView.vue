<template>
  <div class="entrar-sala">
    <p class="titulo">Entrar em sala</p>
    <form @submit.prevent="submit">
      <input
        v-model="codigo"
        type="text"
        class="input-codigo"
        placeholder="Código da sala"
        maxlength="8"
      />
      <div class="botoes">
        <button type="submit" class="btn btn-ok">Entrar</button>
        <button type="button" class="btn btn-cancel" @click="$emit('voltar')">Voltar</button>
      </div>
    </form>
    <p v-if="erro" class="erro">{{ erro }}</p>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const codigo = ref('')
defineProps({
  erro: { type: String, default: '' }
})
const emit = defineEmits(['entrar', 'voltar'])
function submit() {
  const c = codigo.value.trim().toUpperCase()
  if (!c) return
  emit('entrar', c)
}
</script>

<style scoped>
.entrar-sala {
  max-width: 320px;
  margin: 0 auto;
  text-align: center;
}
.titulo {
  margin-bottom: 1rem;
}
.input-codigo {
  width: 100%;
  padding: 0.75rem;
  font-size: 1.1rem;
  letter-spacing: 0.15em;
  text-align: center;
  border: 2px solid rgba(255,255,255,0.2);
  border-radius: 8px;
  background: rgba(255,255,255,0.05);
  color: #fff;
  margin-bottom: 1rem;
}
.botoes {
  display: flex;
  gap: 0.5rem;
  justify-content: center;
}
.btn {
  padding: 0.6rem 1.25rem;
  font-size: 0.95rem;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}
.btn-ok {
  background: #0f3460;
  color: #fff;
}
.btn-cancel {
  background: rgba(255,255,255,0.15);
  color: #fff;
}
.erro {
  margin-top: 0.75rem;
  color: #ff8a8a;
  font-size: 0.9rem;
}
</style>
