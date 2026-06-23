type TituloSecaoProps = {
  titulo: string
}

function TituloSecao({ titulo }: TituloSecaoProps) {
  return <h2 className="titulo-secao">{titulo}</h2>
}

export default TituloSecao
