type PlacarMesaProps = {
  maoJogador: number
  maoDealer: number
}

function PlacarMesa({ maoJogador, maoDealer }: PlacarMesaProps) {
  return (
    <section className="placar-mesa">
      <p>Jogador: <strong>{maoJogador}</strong></p>
      <p>Dealer: <strong>{maoDealer}</strong></p>
    </section>
  )
}

export default PlacarMesa
