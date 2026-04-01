package com.erick.logitrack.domain.dto.viagem;

import com.erick.logitrack.domain.dto.veiculo.VeiculoDTO;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record ViagemDTO(
        Integer id,
        VeiculoDTO veiculo,
        LocalDateTime dataSaida,
        LocalDateTime dataChegada,
        String origem,
        String destino,
        BigDecimal kmPercorrida
) {}