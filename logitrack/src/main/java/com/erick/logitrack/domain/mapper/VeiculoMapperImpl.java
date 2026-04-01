package com.erick.logitrack.domain.mapper;

import com.erick.logitrack.domain.dto.veiculo.VeiculoDTO;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class VeiculoMapperImpl implements VeiculoMapper {

    public VeiculoDTO toDTO(com.erick.logitrack.domain.model.Veiculo entity) {
        if (entity == null) return null;

        return new VeiculoDTO(
                entity.getId(),
                entity.getPlaca(),
                entity.getModelo(),
                entity.getTipo(),
                entity.getAno()
        );
    }

    @Override
    public List<VeiculoDTO> toDTOList(List<com.erick.logitrack.domain.model.Veiculo> veiculos) {
        return veiculos.stream().map(veiculo ->
               new VeiculoDTO(
                       veiculo.getId(),
                       veiculo.getPlaca(),
                       veiculo.getModelo(),
                       veiculo.getTipo(),
                       veiculo.getAno()
               )).toList();
    }

    public com.erick.logitrack.domain.model.Veiculo fromDTO(VeiculoDTO dto) {
        if (dto == null) return null;

        com.erick.logitrack.domain.model.Veiculo veiculo = new com.erick.logitrack.domain.model.Veiculo();

        veiculo.setId(dto.id());
        veiculo.setPlaca(dto.placa());
        veiculo.setModelo(dto.modelo());
        veiculo.setTipo(dto.tipo());
        veiculo.setAno(dto.ano());

        return veiculo;
    }
}