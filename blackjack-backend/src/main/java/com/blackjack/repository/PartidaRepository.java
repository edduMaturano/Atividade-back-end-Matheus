package com.blackjack.repository;

import com.blackjack.model.Partida;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PartidaRepository extends JpaRepository<Partida, Long> {

    List<Partida> findAllByOrderByDataHoraDesc();

    List<Partida> findByNomeJogadorIgnoreCaseOrderByDataHoraDesc(String nomeJogador);
}
