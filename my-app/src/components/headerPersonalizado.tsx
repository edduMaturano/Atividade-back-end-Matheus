import { Link } from 'react-router-dom'

function HeaderPersonalizado() {
  return (
    <header className="header-personalizado">
      <h1>Casino Royal ♠</h1>
      <nav>
        <ul>
          <li><Link to="/">Lobby</Link></li>
          <li><Link to="/jogo">Blackjack</Link></li>
          <li><Link to="/ranking">Ranking</Link></li>
        </ul>
      </nav>
    </header>
  )
}

export default HeaderPersonalizado
