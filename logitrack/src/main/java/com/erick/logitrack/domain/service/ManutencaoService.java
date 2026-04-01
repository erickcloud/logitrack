package com.erick.logitrack.domain.service;

import com.erick.logitrack.domain.dto.manutencao.ManutencaoDTO;
import com.erick.logitrack.domain.model.Manutencao;
import com.erick.logitrack.domain.repository.ManutencaoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.util.Comparator;
import java.util.List;

@Component
@RequiredArgsConstructor
public class ManutencaoService {

    private final ManutencaoRepository manutencaoRepository;

    public List<ManutencaoDTO> getManutencoes() {
        return toManutencaoDTO(manutencaoRepository.findAll());
    }

    public BigDecimal getValorTotalEstimadoManutencoesMesAtual() {
        return manutencaoRepository.getValorTotalEstimadoManutencoesMesAtual();
    }

    public List<ManutencaoDTO> getProximasManutencoes() {
        return toManutencaoDTO(manutencaoRepository.proximasManutencoes());
    }

    private List<ManutencaoDTO> toManutencaoDTO(List<Manutencao> listaManutencao) {
        return listaManutencao.stream()
                .sorted(Comparator.comparing(Manutencao::getDataInicio).reversed())
                .map(manutencao -> new ManutencaoDTO(
                        manutencao.getVeiculo().getId(),
                        manutencao.getDataInicio(),
                        manutencao.getDataFinalizacao(),
                        manutencao.getTipoServico(),
                        manutencao.getCustoEstimado(),
                        manutencao.getStatus()
                )).toList();
    }
}

