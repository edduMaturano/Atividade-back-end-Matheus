package com.blackjack.controller;

import com.blackjack.dto.PartidaRequestDTO;
import com.blackjack.dto.PartidaResponseDTO;
import com.blackjack.service.PartidaService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/partidas")
@CrossOrigin(origins = "http://localhost:5173")
public class PartidaController {

    @Autowired
    private PartidaService partidaService;

    @PostMapping
    public ResponseEntity<PartidaResponseDTO> salvarPartida(@Valid @RequestBody PartidaRequestDTO dto) {
        PartidaResponseDTO resposta = partidaService.salvarPartida(dto);
        return ResponseEntity.status(HttpStatus.CREATED).body(resposta);
    }

    @GetMapping
    public ResponseEntity<List<PartidaResponseDTO>> listarPartidas() {
        List<PartidaResponseDTO> partidas = partidaService.listarPartidas();
        return ResponseEntity.ok(partidas);
    }

    @GetMapping("/{id}")
    public ResponseEntity<PartidaResponseDTO> buscarPorId(@PathVariable Long id) {
        PartidaResponseDTO partida = partidaService.buscarPorId(id);
        return ResponseEntity.ok(partida);
    }

    @GetMapping("/jogador/{nome}")
    public ResponseEntity<List<PartidaResponseDTO>> buscarPorJogador(@PathVariable String nome) {
        List<PartidaResponseDTO> partidas = partidaService.buscarPorJogador(nome);
        return ResponseEntity.ok(partidas);
    }
}
