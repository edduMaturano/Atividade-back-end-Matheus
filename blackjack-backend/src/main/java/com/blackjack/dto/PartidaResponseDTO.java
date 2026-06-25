package com.blackjack.dto;

import java.time.LocalDateTime;

public class PartidaResponseDTO {

    private Long id;
    private String nomeJogador;
    private String resultado;
    private int pontosJogador;
    private int pontosDealer;
    private LocalDateTime dataHora;

    public PartidaResponseDTO() {}

    public PartidaResponseDTO(Long id, String nomeJogador, String resultado,
                               int pontosJogador, int pontosDealer, LocalDateTime dataHora) {
        this.id = id;
        this.nomeJogador = nomeJogador;
        this.resultado = resultado;
        this.pontosJogador = pontosJogador;
        this.pontosDealer = pontosDealer;
        this.dataHora = dataHora;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getNomeJogador() { return nomeJogador; }
    public void setNomeJogador(String nomeJogador) { this.nomeJogador = nomeJogador; }

    public String getResultado() { return resultado; }
    public void setResultado(String resultado) { this.resultado = resultado; }

    public int getPontosJogador() { return pontosJogador; }
    public void setPontosJogador(int pontosJogador) { this.pontosJogador = pontosJogador; }

    public int getPontosDealer() { return pontosDealer; }
    public void setPontosDealer(int pontosDealer) { this.pontosDealer = pontosDealer; }

    public LocalDateTime getDataHora() { return dataHora; }
    public void setDataHora(LocalDateTime dataHora) { this.dataHora = dataHora; }
}
