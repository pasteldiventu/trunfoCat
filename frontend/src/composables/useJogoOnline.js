import { reactive, ref } from 'vue'
import { io } from 'socket.io-client'

export function useJogoOnline() {
  const socket = ref(null)
  const estado = reactive({
    cartaTopo: null,
    totalCartas: 0,
    totalOponente: 0,
    turn: 1,
    ultimoResultado: null,
    onSalaCriada: null,
    onEntrouSala: null,
    onOponenteEntrou: null,
    onResultadoRodada: null,
    onFimDeJogo: null
  })

  function conectar() {
    if (socket.value) return
    const url = import.meta.env.VITE_API_URL || (import.meta.env.DEV ? 'http://localhost:3001' : window.location.origin)
    socket.value = io(url)

    socket.value.on('salaCriada', (data) => {
      estado.cartaTopo = data.cartaTopo
      estado.totalCartas = data.totalCartas
      estado.onSalaCriada?.(data)
    })

    socket.value.on('entrouSala', (data) => {
      estado.cartaTopo = data.cartaTopo
      estado.totalCartas = data.totalCartas
      estado.onEntrouSala?.(data)
    })

    socket.value.on('oponenteEntrou', (data) => {
      estado.totalOponente = data.totalCartasOponente ?? 0
      estado.onOponenteEntrou?.(data)
    })

    socket.value.on('resultadoRodada', (data) => {
      estado.ultimoResultado = data
      estado.turn = data.turn
      estado.onResultadoRodada?.(data)
    })

    socket.value.on('fimDeJogo', (data) => {
      estado.onFimDeJogo?.(data)
    })
  }

  function desconectar() {
    if (socket.value) {
      socket.value.disconnect()
      socket.value = null
    }
  }

  function criarSala() {
    if (!socket.value) conectar()
    const s = socket.value
    if (s?.connected) s.emit('criarSala')
    else s?.once('connect', () => s.emit('criarSala'))
  }

  function entrarSala(codigo) {
    return new Promise((resolve) => {
      const codigoStr = (codigo || '').toString().toUpperCase()
      const done = (ok) => {
        clearTimeout(t)
        resolve(ok)
      }
      const t = setTimeout(() => done(false), 8000)
      if (!socket.value) conectar()
      socket.value.once('erroSala', () => done(false))
      socket.value.once('entrouSala', () => done(true))
      const emit = () => socket.value.emit('entrarSala', codigoStr)
      if (socket.value.connected) emit()
      else socket.value.once('connect', emit)
    })
  }

  function jogarAtributo(codigo, atributo) {
    if (socket.value && codigo) {
      socket.value.emit('escolherAtributo', { codigo: codigo.toString().toUpperCase(), atributo })
    }
  }

  return { estado, socket, conectar, desconectar, criarSala, entrarSala, jogarAtributo }
}
