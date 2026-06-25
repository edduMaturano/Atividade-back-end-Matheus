package com.blackjack.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "partidas")
public class Partida {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "nome_jogador", nullable = false)
    private String nomeJogador;

    @Column(nullable = false)
    private String resultado;

    @Column(name = "pontos_jogador", nullable = false)
    private int pontosJogador;

    @Column(name = "pontos_dealer", nullable = false)
    private int pontosDealer;

    @Column(name = "data_hora", nullable = false)
    private LocalDateTime dataHora;

    public Partida() {}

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
