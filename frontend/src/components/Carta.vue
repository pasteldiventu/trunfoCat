<template>
  <div class="carta" :class="{ verso: !carta }">
    <template v-if="carta">
      <img :src="carta.imagem" :alt="carta.nome" class="carta-img" />
      <h3 class="carta-nome">{{ carta.nome }}</h3>
      <p class="carta-desc">{{ carta.descricao }}</p>
      <div v-if="mostrarAtributos" class="atributos">
        <div
          v-for="key in atributos"
          :key="key"
          class="atr"
          :class="{
            'atr-venceu': atributoRodada === key && venceu,
            'atr-perdeu': atributoRodada === key && venceu === false
          }"
        >
          <span class="atr-nome">{{ labels[key] }}</span>
          <span class="atr-valor">{{ carta[key] }}</span>
        </div>
      </div>
    </template>
    <div v-else class="carta-verso">?</div>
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
  carta: { type: Object, default: null },
  mostrarAtributos: { type: Boolean, default: false },
  atributoRodada: { type: String, default: '' },
  venceu: { type: Boolean, default: null }
})
</script>

<style scoped>
.carta {
  background: linear-gradient(145deg, #2d2d44 0%, #1e1e2e 100%);
  border-radius: 12px;
  padding: 0.75rem;
  min-width: 160px;
  max-width: 200px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.3);
  border: 1px solid rgba(255,255,255,0.1);
}
.carta.verso {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 220px;
}
.carta-img {
  width: 100%;
  height: 140px;
  object-fit: cover;
  border-radius: 8px;
  margin-bottom: 0.5rem;
}
.carta-nome {
  margin: 0 0 0.25rem;
  font-size: 1rem;
}
.carta-desc {
  margin: 0 0 0.5rem;
  font-size: 0.75rem;
  opacity: 0.85;
}
.atributos {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  font-size: 0.8rem;
}
.atr {
  display: flex;
  justify-content: space-between;
}
.atr-nome { opacity: 0.9; }
.atr-valor { font-weight: 600; }
.atr-venceu {
  background: rgba(34, 139, 34, 0.35);
  border-radius: 4px;
  padding: 0.15rem 0.25rem;
  margin: 0 -0.25rem;
}
.atr-perdeu {
  background: rgba(178, 34, 34, 0.35);
  border-radius: 4px;
  padding: 0.15rem 0.25rem;
  margin: 0 -0.25rem;
}
.carta-verso {
  font-size: 3rem;
  opacity: 0.5;
}
</style>
