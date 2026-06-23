import { useBlackjack } from '../hooks/useBlackjack'
import TituloSecao from '../components/TituloSecao'
import PlacarMesa from '../components/PlacarMesa'
import MaoJogador from '../components/MaoJogador'
import AreaJogo from '../components/AreaJogo'
import PainelControles from '../components/PainelControles'

function Jogo() {
  const {
    cartasJogador,
    cartasDealer,
    status,
    pontosJogador,
    pontosDealer,
    iniciarJogo,
    comprarCarta,
    parar,
  } = useBlackjack()

  return (
    <main className="pagina-jogo">
      <TituloSecao titulo="Mesa de Blackjack" />
      <PlacarMesa maoJogador={pontosJogador} maoDealer={pontosDealer} />
      <MaoJogador cartas={cartasDealer} pontos={pontosDealer} titulo="Dealer" />
      <AreaJogo status={status} />
      <MaoJogador cartas={cartasJogador} pontos={pontosJogador} titulo="Sua mão" />
      <PainelControles
        status={status}
        onComprar={comprarCarta}
        onParar={parar}
        onNovaRodada={iniciarJogo}
      />
    </main>
  )
}

export default Jogo
