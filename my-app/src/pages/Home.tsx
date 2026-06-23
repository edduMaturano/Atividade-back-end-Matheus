import { useNavigate } from 'react-router-dom'
import TituloSecao from '../components/TituloSecao'

function Home() {
  const navigate = useNavigate()

  return (
    <main className="pagina-home">
      <TituloSecao titulo="Casino Royal" />
      <p className="home-subtitulo">Tente sua sorte na mesa de Blackjack!</p>
      <div className="home-jogos">
        <div className="card-jogo">
          <span className="card-jogo__icone">♠</span>
          <h3>Blackjack (21)</h3>
          <p>Chegue o mais próximo de 21 sem ultrapassar. Vença o dealer!</p>
          <button
            type="button"
            className="botao-acao botao-acao--primario"
            onClick={() => navigate('/jogo')}
          >
            Jogar Agora
          </button>
        </div>
      </div>
    </main>
  )
}

export default Home
