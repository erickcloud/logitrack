package com.erick.logitrack.domain.mapper;

import com.erick.logitrack.domain.dto.viagem.ViagemDTO;
import com.erick.logitrack.domain.model.Viagem;

import java.util.List;

public interface ViagemMapper {
    Viagem fromDTO(ViagemDTO dto);
    ViagemDTO toDTO(Viagem entity);

    List<ViagemDTO> toDTOList(List<Viagem> all);
}
