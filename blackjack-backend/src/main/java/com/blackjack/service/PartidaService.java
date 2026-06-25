package com.blackjack.service;

import com.blackjack.dto.PartidaRequestDTO;
import com.blackjack.dto.PartidaResponseDTO;
import com.blackjack.exception.RecursoNaoEncontradoException;
import com.blackjack.model.Partida;
import com.blackjack.repository.PartidaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class PartidaService {

    @Autowired
    private PartidaRepository partidaRepository;

    public PartidaResponseDTO salvarPartida(PartidaRequestDTO dto) {
        Partida partida = new Partida();
        partida.setNomeJogador(dto.getNomeJogador());
        partida.setResultado(dto.getResultado());
        partida.setPontosJogador(dto.getPontosJogador());
        partida.setPontosDealer(dto.getPontosDealer());
        partida.setDataHora(LocalDateTime.now());

        Partida salva = partidaRepository.save(partida);
        return toResponseDTO(salva);
    }

    public List<PartidaResponseDTO> listarPartidas() {
        return partidaRepository.findAllByOrderByDataHoraDesc()
                .stream()
                .map(this::toResponseDTO)
                .collect(Collectors.toList());
    }

    public PartidaResponseDTO buscarPorId(Long id) {
        Partida partida = partidaRepository.findById(id)
                .orElseThrow(() -> new RecursoNaoEncontradoException("Partida não encontrada com id: " + id));
        return toResponseDTO(partida);
    }

    public List<PartidaResponseDTO> buscarPorJogador(String nomeJogador) {
        return partidaRepository.findByNomeJogadorIgnoreCaseOrderByDataHoraDesc(nomeJogador)
                .stream()
                .map(this::toResponseDTO)
                .collect(Collectors.toList());
    }

    private PartidaResponseDTO toResponseDTO(Partida partida) {
        return new PartidaResponseDTO(
                partida.getId(),
                partida.getNomeJogador(),
                partida.getResultado(),
                partida.getPontosJogador(),
                partida.getPontosDealer(),
                partida.getDataHora()
        );
    }
}
