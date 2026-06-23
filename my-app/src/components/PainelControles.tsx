import type { StatusJogo } from '../types'
import BotaoAcao from './BotaoAcao'

type PainelControlesProps = {
  status: StatusJogo
  onComprar: () => void
  onParar: () => void
  onNovaRodada: () => void
}

function PainelControles({ status, onComprar, onParar, onNovaRodada }: PainelControlesProps) {
  return (
    <section className="painel-controles">
      {status === 'aguardando' && (
        <BotaoAcao rotulo="Iniciar Jogo" onClick={onNovaRodada} />
      )}
      {status === 'jogando' && (
        <>
          <BotaoAcao rotulo="Comprar (Hit)" onClick={onComprar} />
          <BotaoAcao rotulo="Parar (Stand)" onClick={onParar} variante="secundario" />
        </>
      )}
      {status !== 'aguardando' && status !== 'jogando' && (
        <BotaoAcao rotulo="Nova Rodada" onClick={onNovaRodada} />
      )}
    </section>
  )
}

export default PainelControles
