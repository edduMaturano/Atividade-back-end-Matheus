import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:8080/api',
})

export interface PartidaRequest {
  nomeJogador: string
  resultado: string
  pontosJogador: number
  pontosDealer: number
}

export interface PartidaResponse {
  id: number
  nomeJogador: string
  resultado: string
  pontosJogador: number
  pontosDealer: number
  dataHora: string
}

export const salvarPartida = (dados: PartidaRequest) =>
  api.post<PartidaResponse>('/partidas', dados)

export const listarPartidas = () =>
  api.get<PartidaResponse[]>('/partidas')

export default api
