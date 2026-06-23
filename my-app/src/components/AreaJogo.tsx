import type { StatusJogo } from '../types'

type AreaJogoProps = {
  status: StatusJogo
}

const MENSAGENS: Record<StatusJogo, string> = {
  aguardando: 'Clique em Iniciar para começar!',
  jogando: 'Rodada em andamento...',
  jogador_venceu: 'Você venceu!',
  dealer_venceu: 'Dealer venceu!',
  empate: 'Empate!',
  bust: 'Você passou de 21! Dealer venceu.',
}

function AreaJogo({ status }: AreaJogoProps) {
  return (
    <section className="area-jogo">
      <p className={`status-jogo status-jogo--${status}`}>{MENSAGENS[status]}</p>
    </section>
  )
}

export default AreaJogo
