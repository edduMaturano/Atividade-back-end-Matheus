package com.blackjack.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class PartidaRequestDTO {

    @NotBlank(message = "Nome do jogador é obrigatório")
    private String nomeJogador;

    @NotNull(message = "Resultado é obrigatório")
    private String resultado;

    @Min(value = 0, message = "Pontos do jogador não podem ser negativos")
    private int pontosJogador;

    @Min(value = 0, message = "Pontos do dealer não podem ser negativos")
    private int pontosDealer;

    public String getNomeJogador() { return nomeJogador; }
    public void setNomeJogador(String nomeJogador) { this.nomeJogador = nomeJogador; }

    public String getResultado() { return resultado; }
    public void setResultado(String resultado) { this.resultado = resultado; }

    public int getPontosJogador() { return pontosJogador; }
    public void setPontosJogador(int pontosJogador) { this.pontosJogador = pontosJogador; }

    public int getPontosDealer() { return pontosDealer; }
    public void setPontosDealer(int pontosDealer) { this.pontosDealer = pontosDealer; }
}
