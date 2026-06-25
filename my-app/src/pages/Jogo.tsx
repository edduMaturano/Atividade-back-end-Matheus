import { useState } from 'react'
import { useBlackjack } from '../hooks/useBlackjack'
import TituloSecao from '../components/TituloSecao'
import PlacarMesa from '../components/PlacarMesa'
import MaoJogador from '../components/MaoJogador'
import AreaJogo from '../components/AreaJogo'
import PainelControles from '../components/PainelControles'
import { salvarPartida } from '../services/api'

const RESULTADOS_FINAIS = ['jogador_venceu', 'dealer_venceu', 'empate', 'bust']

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

  const [nomeJogador, setNomeJogador] = useState('')
  const [modalAberto, setModalAberto] = useState(false)
  const [salvando, setSalvando] = useState(false)
  const [mensagemSalvo, setMensagemSalvo] = useState('')

  const jogoTerminou = RESULTADOS_FINAIS.includes(status)

  function handleNovaRodada() {
    if (jogoTerminou && !modalAberto && !mensagemSalvo) {
      setModalAberto(true)
    } else {
      setMensagemSalvo('')
      iniciarJogo()
    }
  }

  async function handleSalvarResultado() {
    if (!nomeJogador.trim()) return

    setSalvando(true)
    try {
      await salvarPartida({
        nomeJogador: nomeJogador.trim(),
        resultado: status,
        pontosJogador,
        pontosDealer,
      })
      setMensagemSalvo('Resultado salvo com sucesso!')
    } catch {
      setMensagemSalvo('Erro ao salvar. Verifique se o backend está rodando.')
    } finally {
      setSalvando(false)
      setModalAberto(false)
      setNomeJogador('')
    }
  }

  function handlePularSalvar() {
    setModalAberto(false)
    setNomeJogador('')
    setMensagemSalvo('')
    iniciarJogo()
  }

  return (
    <main className="pagina-jogo">
      <TituloSecao titulo="Mesa de Blackjack" />
      <PlacarMesa maoJogador={pontosJogador} maoDealer={pontosDealer} />
      <MaoJogador cartas={cartasDealer} pontos={pontosDealer} titulo="Dealer" />
      <AreaJogo status={status} />

      {mensagemSalvo && (
        <p className="mensagem-salvo">{mensagemSalvo}</p>
      )}

      <MaoJogador cartas={cartasJogador} pontos={pontosJogador} titulo="Sua mão" />
      <PainelControles
        status={status}
        onComprar={comprarCarta}
        onParar={parar}
        onNovaRodada={handleNovaRodada}
      />

      {modalAberto && (
        <div className="modal-overlay">
          <div className="modal">
            <h2 className="modal__titulo">Salvar resultado</h2>
            <p className="modal__subtitulo">Digite seu nome para registrar a partida no banco de dados</p>
            <input
              className="modal__input"
              type="text"
              placeholder="Seu nome"
              value={nomeJogador}
              onChange={(e) => setNomeJogador(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSalvarResultado()}
              autoFocus
            />
            <div className="modal__botoes">
              <button
                className="botao-acao botao-acao--primario"
                onClick={handleSalvarResultado}
                disabled={salvando || !nomeJogador.trim()}
              >
                {salvando ? 'Salvando...' : 'Salvar'}
              </button>
              <button
                className="botao-acao botao-acao--secundario"
                onClick={handlePularSalvar}
              >
                Pular
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}

export default Jogo
