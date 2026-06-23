import type { Carta, Naipe, ValorCarta } from '../types'

const NAIPES: Naipe[] = ['♠', '♥', '♦', '♣']
const VALORES: ValorCarta[] = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K']

export function criarBaralho(): Carta[] {
  const baralho: Carta[] = []
  for (const naipe of NAIPES) {
    for (const valor of VALORES) {
      baralho.push({ naipe, valor, oculta: false })
    }
  }
  return baralho
}

export function embaralhar(baralho: Carta[]): Carta[] {
  const copia = [...baralho]
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copia[i], copia[j]] = [copia[j], copia[i]]
  }
  return copia
}

export function calcularPontos(cartas: Carta[]): number {
  let total = 0
  let ases = 0

  for (const carta of cartas) {
    if (carta.oculta) continue
    if (carta.valor === 'A') {
      ases++
      total += 11
    } else if (['J', 'Q', 'K'].includes(carta.valor)) {
      total += 10
    } else {
      total += parseInt(carta.valor)
    }
  }

  while (total > 21 && ases > 0) {
    total -= 10
    ases--
  }

  return total
}
