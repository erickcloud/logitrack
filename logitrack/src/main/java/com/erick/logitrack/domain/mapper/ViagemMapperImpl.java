package com.erick.logitrack.domain.mapper;

import com.erick.logitrack.domain.dto.veiculo.VeiculoDTO;
import com.erick.logitrack.domain.dto.viagem.ViagemDTO;
import com.erick.logitrack.domain.model.Viagem;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
@RequiredArgsConstructor
public class ViagemMapperImpl implements ViagemMapper {
    private final VeiculoMapper veiculoMapper;

    // DTO -> Entity
    public Viagem fromDTO(ViagemDTO dto) {
        if (dto == null) return null;

        Viagem viagem = new Viagem();

        viagem.setVeiculo(veiculoMapper.fromDTO(dto.veiculo()));
        viagem.setDataSaida(dto.dataSaida());
        viagem.setDataChegada(dto.dataChegada());
        viagem.setOrigem(dto.origem());
        viagem.setDestino(dto.destino());
        viagem.setKmPercorrida(dto.kmPercorrida());

        return viagem;
    }

    // Entity -> DTO
    public ViagemDTO toDTO(Viagem entity) {
        if (entity == null) return null;

        VeiculoDTO veiculoDTO = veiculoMapper.toDTO(entity.getVeiculo());

        return new ViagemDTO(
                entity.getId(),
                veiculoDTO,
                entity.getDataSaida(),
                entity.getDataChegada(),
                entity.getOrigem(),
                entity.getDestino(),
                entity.getKmPercorrida()
        );
    }

    @Override
    public List<ViagemDTO> toDTOList(List<Viagem> viagens) {
        return viagens.stream().map(viagem ->
                new ViagemDTO(
                        viagem.getId(),
                        veiculoMapper.toDTO(viagem.getVeiculo()),
                        viagem.getDataSaida(),
                        viagem.getDataChegada(),
                        viagem.getOrigem(),
                        viagem.getDestino(),
                        viagem.getKmPercorrida()
                )).toList();
    }
}