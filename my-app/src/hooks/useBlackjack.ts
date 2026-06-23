import { useState, useCallback } from 'react'
import type { Carta, StatusJogo } from '../types'
import { criarBaralho, embaralhar, calcularPontos } from '../utils/baralho'

export function useBlackjack() {
  const [cartasJogador, setCartasJogador] = useState<Carta[]>([])
  const [cartasDealer, setCartasDealer] = useState<Carta[]>([])
  const [baralho, setBaralho] = useState<Carta[]>([])
  const [status, setStatus] = useState<StatusJogo>('aguardando')

  const iniciarJogo = useCallback(() => {
    const novoBaralho = embaralhar(criarBaralho())

    const cartasIniciais: Carta[] = [
      { ...novoBaralho[0], oculta: false },
      { ...novoBaralho[1], oculta: false },
    ]
    const cartasIniciaisDealer: Carta[] = [
      { ...novoBaralho[2], oculta: false },
      { ...novoBaralho[3], oculta: true },
    ]

    setCartasJogador(cartasIniciais)
    setCartasDealer(cartasIniciaisDealer)
    setBaralho(novoBaralho.slice(4))
    setStatus('jogando')
  }, [])

  const comprarCarta = useCallback(() => {
    if (status !== 'jogando') return

    const novaCarta = { ...baralho[0], oculta: false }
    const novasCartas = [...cartasJogador, novaCarta]
    const pontos = calcularPontos(novasCartas)

    setCartasJogador(novasCartas)
    setBaralho((prev) => prev.slice(1))

    if (pontos > 21) {
      setStatus('bust')
    }
  }, [status, baralho, cartasJogador])

  const parar = useCallback(() => {
    if (status !== 'jogando') return

    let cartasDealerAtualizadas = cartasDealer.map((c) => ({ ...c, oculta: false }))
    let baralhoAtual = [...baralho]

    while (calcularPontos(cartasDealerAtualizadas) < 17) {
      cartasDealerAtualizadas = [...cartasDealerAtualizadas, { ...baralhoAtual[0], oculta: false }]
      baralhoAtual = baralhoAtual.slice(1)
    }

    const pontosJogador = calcularPontos(cartasJogador)
    const pontosDealer = calcularPontos(cartasDealerAtualizadas)

    setCartasDealer(cartasDealerAtualizadas)
    setBaralho(baralhoAtual)

    if (pontosDealer > 21 || pontosJogador > pontosDealer) {
      setStatus('jogador_venceu')
    } else if (pontosDealer > pontosJogador) {
      setStatus('dealer_venceu')
    } else {
      setStatus('empate')
    }
  }, [status, cartasDealer, baralho, cartasJogador])

  return {
    cartasJogador,
    cartasDealer,
    status,
    pontosJogador: calcularPontos(cartasJogador),
    pontosDealer: calcularPontos(cartasDealer.filter((c) => !c.oculta)),
    iniciarJogo,
    comprarCarta,
    parar,
  }
}
