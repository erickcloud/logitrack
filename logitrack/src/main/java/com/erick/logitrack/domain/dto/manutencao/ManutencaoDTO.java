package com.erick.logitrack.domain.dto.manutencao;

import com.erick.logitrack.domain.model.StatusManutencao;

import java.math.BigDecimal;
import java.time.LocalDate;

public record ManutencaoDTO(
        Integer veiculoId,
        LocalDate dataInicio,
        LocalDate dataFinalizacao,
        String tipoServico,
        BigDecimal custoEstimado,
        StatusManutencao status
) {}
