package com.erick.logitrack.domain.dto.veiculo;

import com.erick.logitrack.domain.model.TipoVeiculo;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record VeiculoRequestDTO(
            @NotBlank String placa,
            @NotBlank String modelo,
            @NotNull TipoVeiculo tipo,
            @NotNull Integer ano
    ) {}
