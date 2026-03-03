import { reactive } from 'vue'

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export function useJogoLocal() {
  const estado = reactive({
    deck1: [],
    deck2: [],
    turn: 1,
    cartaTopo1: null,
    cartaTopo2: null,
    total1: 0,
    total2: 0,
    ultimoResultado: null,
    modo: null
  })

  async function iniciar(modo) {
    const base = import.meta.env.VITE_API_URL || ''
    const res = await fetch(`${base}/api/cartas`).catch(() => fetch('/cartas.json'))
    const cartas = await res.json()
    const baralho = shuffle(cartas)
    const metade = Math.floor(baralho.length / 2)
    estado.deck1 = baralho.slice(0, metade)
    estado.deck2 = baralho.slice(metade)
    estado.turn = 1
    estado.cartaTopo1 = estado.deck1[0] || null
    estado.cartaTopo2 = estado.deck2[0] || null
    estado.total1 = estado.deck1.length
    estado.total2 = estado.deck2.length
    estado.ultimoResultado = null
    estado.modo = modo
  }

  function jogarAtributo(atributo) {
    const c1 = estado.deck1[0]
    const c2 = estado.deck2[0]
    if (!c1 || !c2) return { fim: false }

    // Super Trunfo: quem escolhe define o atributo; as duas cartas são comparadas no MESMO atributo
    const v1 = c1[atributo] ?? 0
    const v2 = c2[atributo] ?? 0
    let vencedor = 0
    if (v1 > v2) vencedor = 1
    else if (v2 > v1) vencedor = 2
    else vencedor = Math.random() < 0.5 ? 1 : 2

    if (vencedor === 1) {
      estado.deck1 = estado.deck1.slice(1)
      estado.deck1.push(c1, c2)
      estado.deck2 = estado.deck2.slice(1)
    } else {
      estado.deck2 = estado.deck2.slice(1)
      estado.deck2.push(c2, c1)
      estado.deck1 = estado.deck1.slice(1)
    }

    estado.cartaTopo1 = estado.deck1[0] || null
    estado.cartaTopo2 = estado.deck2[0] || null
    estado.total1 = estado.deck1.length
    estado.total2 = estado.deck2.length
    estado.turn = vencedor === 1 ? 2 : 1
    estado.ultimoResultado = { atributo, carta1: c1, carta2: c2, vencedor }

    if (estado.deck1.length === 0 || estado.deck2.length === 0) {
      return { fim: true, vencedor: estado.deck1.length > 0 ? 1 : 2 }
    }
    return { fim: false }
  }

  function limparResultado() {
    estado.ultimoResultado = null
  }

  return { estado, iniciar, jogarAtributo, limparResultado }
}
