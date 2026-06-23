type BotaoAcaoProps = {
  rotulo: string
  onClick: () => void
  variante?: 'primario' | 'secundario' | 'perigo'
}

function BotaoAcao({ rotulo, onClick, variante = 'primario' }: BotaoAcaoProps) {
  return (
    <button
      type="button"
      className={`botao-acao botao-acao--${variante}`}
      onClick={onClick}
    >
      {rotulo}
    </button>
  )
}

export default BotaoAcao
