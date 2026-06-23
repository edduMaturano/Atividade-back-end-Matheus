import type { Carta as CartaType } from '../types'
import Carta from './Carta'

type MaoJogadorProps = {
  cartas: CartaType[]
  pontos: number
  titulo: string
}

function MaoJogador({ cartas, pontos, titulo }: MaoJogadorProps) {
  return (
    <section className="mao-jogador">
      <h3>{titulo} — {pontos} pontos</h3>
      <div className="linha-cartas">
        {cartas.map((carta, index) => (
          <Carta key={index} carta={carta} />
        ))}
      </div>
    </section>
  )
}

export default MaoJogador
