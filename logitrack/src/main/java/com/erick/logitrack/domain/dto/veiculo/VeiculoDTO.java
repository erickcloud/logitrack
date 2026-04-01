package com.erick.logitrack.domain.dto.veiculo;

import com.erick.logitrack.domain.model.TipoVeiculo;

public record VeiculoDTO(
        Integer id,
        String placa,
        String modelo,
        TipoVeiculo tipo,
        Integer ano
) {}