package com.erick.logitrack.api.controller;

import com.erick.logitrack.domain.dto.viagem.ViagemDTO;
import com.erick.logitrack.domain.dto.viagem.ViagemRequestDTO;
import com.erick.logitrack.domain.service.ViagemService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/viagens")
@CrossOrigin
@RequiredArgsConstructor
public class ViagemController {

    private final ViagemService service;



    @GetMapping
    public List<ViagemDTO> listar() {
        return service.listarTodas();
    }

    @PostMapping
    public ViagemDTO criar(@RequestBody ViagemRequestDTO viagemRequestDTO) {
        return service.salvar(viagemRequestDTO);
    }

    @GetMapping("/{id}")
    public ViagemDTO buscar(@PathVariable Integer id) {
        return service.buscarPorId(id);
    }

    @PutMapping("/{id}")
    public ViagemDTO atualizar(@PathVariable Integer id, @RequestBody ViagemRequestDTO viagemRequestDTO) {
        return service.atualizar(id, viagemRequestDTO);
    }

    @DeleteMapping("/{id}")
    public void deletar(@PathVariable Integer id) {
        service.deletar(id);
    }

    // ===== DASHBOARD =====

    @GetMapping("/dashboard/total-km")
    public Double totalKm(@RequestParam(required = false) Integer veiculoId) {
        return service.totalKm(veiculoId);
    }

    @GetMapping("/dashboard/ranking")
    public List<Object[]> ranking() {
        return service.ranking();
    }

    @GetMapping("/dashboard/volume-tipo")
    public List<Object[]> volumePorTipo() {
        return service.volumePorTipo();
    }
}