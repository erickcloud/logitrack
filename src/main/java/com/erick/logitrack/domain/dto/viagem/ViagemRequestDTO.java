package com.erick.logitrack.domain.dto.viagem;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record ViagemRequestDTO(
        Integer id,
        Integer idVeiculo,
        LocalDateTime dataSaida,
        LocalDateTime dataChegada,
        String origem,
        String destino,
        BigDecimal kmPercorrida
) {}