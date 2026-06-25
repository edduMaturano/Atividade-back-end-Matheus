import { useEffect, useState } from 'react'
import TituloSecao from '../components/TituloSecao'
import { listarPartidas } from '../services/api'
import type { PartidaResponse } from '../services/api'

const LABELS: Record<string, string> = {
  jogador_venceu: 'Vitória',
  dealer_venceu: 'Derrota',
  empate: 'Empate',
  bust: 'Bust',
}

const CORES: Record<string, string> = {
  jogador_venceu: 'resultado--vitoria',
  dealer_venceu: 'resultado--derrota',
  empate: 'resultado--empate',
  bust: 'resultado--derrota',
}

function formatarData(dataHora: string) {
  return new Date(dataHora).toLocaleString('pt-BR')
}

function Ranking() {
  const [partidas, setPartidas] = useState<PartidaResponse[]>([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')

  useEffect(() => {
    listarPartidas()
      .then((res) => setPartidas(res.data))
      .catch(() => setErro('Não foi possível carregar o histórico. Verifique se o backend está rodando.'))
      .finally(() => setCarregando(false))
  }, [])

  return (
    <main className="pagina-ranking">
      <TituloSecao titulo="Histórico de Partidas" />

      {carregando && <p className="ranking-info">Carregando...</p>}
      {erro && <p className="ranking-erro">{erro}</p>}

      {!carregando && !erro && partidas.length === 0 && (
        <p className="ranking-info">Nenhuma partida registrada ainda. Jogue e salve seu resultado!</p>
      )}

      {!carregando && !erro && partidas.length > 0 && (
        <table className="tabela-ranking">
          <thead>
            <tr>
              <th>#</th>
              <th>Jogador</th>
              <th>Resultado</th>
              <th>Pontos</th>
              <th>Dealer</th>
              <th>Data</th>
            </tr>
          </thead>
          <tbody>
            {partidas.map((p, i) => (
              <tr key={p.id}>
                <td>{i + 1}</td>
                <td>{p.nomeJogador}</td>
                <td>
                  <span className={`resultado-badge ${CORES[p.resultado] ?? ''}`}>
                    {LABELS[p.resultado] ?? p.resultado}
                  </span>
                </td>
                <td>{p.pontosJogador}</td>
                <td>{p.pontosDealer}</td>
                <td>{formatarData(p.dataHora)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </main>
  )
}

export default Ranking
