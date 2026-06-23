import type { Carta as CartaType } from '../types'

type CartaProps = {
  carta: CartaType
}

function Carta({ carta }: CartaProps) {
  const isVermelha = carta.naipe === '♥' || carta.naipe === '♦'

  if (carta.oculta) {
    return <div className="carta carta--oculta">?</div>
  }

  return (
    <div className={`carta ${isVermelha ? 'carta--vermelha' : ''}`}>
      <span className="carta__valor">{carta.valor}</span>
      <span className="carta__naipe">{carta.naipe}</span>
    </div>
  )
}

export default Carta
