package com.erick.logitrack.api.controller;

import com.erick.logitrack.domain.dto.manutencao.ManutencaoDTO;
import com.erick.logitrack.domain.dto.manutencao.ValorTotalManutencoesDTO;
import com.erick.logitrack.domain.service.ManutencaoService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/manutencoes")
@CrossOrigin
@RequiredArgsConstructor
public class ManutencaoController {

    private final ManutencaoService service;

    @GetMapping
    public List<ManutencaoDTO> listar() {
        return service.getManutencoes();
    }

    @GetMapping("/valor-total-estimado")
    public ValorTotalManutencoesDTO valorTotalEstimadoManutencoesMesAtual() {
        return new ValorTotalManutencoesDTO(service.getValorTotalEstimadoManutencoesMesAtual());
    }
    @GetMapping("/proximas-manutencoes")
    public List<ManutencaoDTO> proximasManutencoes() {
        return service.getProximasManutencoes();
    }
}
