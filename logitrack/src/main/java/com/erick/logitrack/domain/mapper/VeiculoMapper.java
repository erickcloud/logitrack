package com.erick.logitrack.domain.mapper;

import com.erick.logitrack.domain.dto.veiculo.VeiculoDTO;
import com.erick.logitrack.domain.model.Veiculo;

import java.util.List;

public interface VeiculoMapper {

    VeiculoDTO toDTO(Veiculo entity);
    List<VeiculoDTO> toDTOList(List<Veiculo> veiculos);
    Veiculo fromDTO(VeiculoDTO dto);
}
