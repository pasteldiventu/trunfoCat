<template>
  <div class="menu">
    <p class="subtitulo">Escolha o modo de jogo</p>
    <div class="botoes">
      <button class="btn btn-modo" @click="$emit('escolher-modo', 'cpu')">
        Jogador x CPU
      </button>
      <button class="btn btn-modo" @click="$emit('escolher-modo', 'local')">
        Jogador x Jogador (local)
      </button>
      <div class="online">
        <button class="btn btn-modo" @click="$emit('criar-sala')">
          Jogador x Jogador (online) — Criar sala
        </button>
        <button class="btn btn-modo btn-entrar" @click="$emit('entrar-sala')">
          Entrar em sala (com código)
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
defineEmits(['escolher-modo', 'criar-sala', 'entrar-sala'])
</script>

<style scoped>
.menu {
  text-align: center;
}
.subtitulo {
  margin-bottom: 1.5rem;
  opacity: 0.9;
}
.botoes {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  max-width: 320px;
  margin: 0 auto;
}
.btn {
  padding: 0.85rem 1.25rem;
  font-size: 1rem;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  background: #0f3460;
  color: #fff;
  transition: background 0.2s;
}
.btn:hover {
  background: #1a4a7a;
}
.btn-modo {
  width: 100%;
}
.online {
  margin-top: 0.5rem;
  padding-top: 0.5rem;
  border-top: 1px solid rgba(255,255,255,0.15);
}
.btn-entrar {
  background: #533483;
}
.btn-entrar:hover {
  background: #6b44a3;
}
</style>
