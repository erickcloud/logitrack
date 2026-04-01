package com.erick.logitrack.domain.service;

import com.erick.logitrack.domain.dto.viagem.ViagemDTO;
import com.erick.logitrack.domain.dto.viagem.ViagemRequestDTO;
import com.erick.logitrack.domain.mapper.ViagemMapper;
import com.erick.logitrack.domain.model.Veiculo;
import com.erick.logitrack.domain.model.Viagem;
import com.erick.logitrack.domain.repository.VeiculoRepository;
import com.erick.logitrack.domain.repository.ViagemRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ViagemService {

    private final ViagemRepository repository;
    private final ViagemMapper viagemMapper;
    private final VeiculoRepository veiculoRepository;

    public List<ViagemDTO> listarTodas() {
        return viagemMapper.toDTOList(repository.findAll());
    }

    public ViagemDTO salvar(ViagemRequestDTO viagemRequestDTO) {
        Viagem viagem = new Viagem();

        viagem.setDataSaida(viagemRequestDTO.dataSaida());
        viagem.setDataChegada(viagemRequestDTO.dataChegada());
        viagem.setOrigem(viagemRequestDTO.origem());
        viagem.setDestino(viagemRequestDTO.destino());
        viagem.setKmPercorrida(viagemRequestDTO.kmPercorrida());
        viagem.setVeiculo(buscarPorIdVeiculo(viagemRequestDTO.idVeiculo()));

        return viagemMapper.toDTO(repository.save(viagem));
    }

    public ViagemDTO buscarPorId(Integer id) {
        var viagemRetorno = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Viagem não localizada"));;

        return viagemMapper.toDTO(viagemRetorno);
    }

    public void deletar(Integer id) {
        repository.deleteById(id);
    }

    public ViagemDTO atualizar(Integer id, ViagemRequestDTO nova) {
        Viagem viagem =repository.getReferenceById(id);

        viagem.setDataSaida(nova.dataSaida());
        viagem.setDataChegada(nova.dataChegada());
        viagem.setOrigem(nova.origem());
        viagem.setDestino(nova.destino());
        viagem.setKmPercorrida(nova.kmPercorrida());
        viagem.setVeiculo(buscarPorIdVeiculo(nova.idVeiculo()));

        return viagemMapper.toDTO(repository.save(viagem));
    }

    // Dashboard
    public Double totalKm() {
        return repository.totalKm();
    }

    public Double totalKm(Integer veiculoId) {
        return repository.totalKmPorVeiculo(veiculoId);
    }

    public List<Object[]> ranking() {
        return repository.rankingVeiculos();
    }

    public List<Object[]> volumePorTipo() {
        return repository.volumePorTipo();
    }

    private Veiculo buscarPorIdVeiculo(Integer id) {
        return veiculoRepository.findById(id).orElseThrow(
                () -> new RuntimeException("Veiculo não localizado")
        );
    }
}