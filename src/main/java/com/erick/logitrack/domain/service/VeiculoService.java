package com.erick.logitrack.domain.service;

import com.erick.logitrack.domain.dto.veiculo.VeiculoDTO;
import com.erick.logitrack.domain.dto.veiculo.VeiculoRequestDTO;
import com.erick.logitrack.domain.mapper.VeiculoMapper;
import com.erick.logitrack.domain.model.Veiculo;
import com.erick.logitrack.domain.repository.VeiculoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class VeiculoService {

    private final VeiculoRepository repository;
    private final VeiculoMapper veiculoMapper;

    public List<VeiculoDTO> listar() {
        return veiculoMapper.toDTOList(repository.findAll());
    }

    public VeiculoDTO buscarPorId(Integer id) {
        var veiculoRetorno = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Veículo não encontrado"));

        return  veiculoMapper.toDTO(veiculoRetorno);
    }

    public VeiculoDTO salvar(VeiculoRequestDTO veiculoRequest) {
        var novo = new Veiculo();
        novo.setPlaca(veiculoRequest.placa());
        novo.setModelo(veiculoRequest.modelo());
        novo.setTipo(veiculoRequest.tipo());
        novo.setAno(veiculoRequest.ano());

        return veiculoMapper.toDTO(repository.save(novo));
    }

    public VeiculoDTO atualizar(Integer id, VeiculoRequestDTO novo) {
        Veiculo existente = repository.getReferenceById(id);

        existente.setPlaca(novo.placa());
        existente.setModelo(novo.modelo());
        existente.setTipo(novo.tipo());
        existente.setAno(novo.ano());

        return veiculoMapper.toDTO(repository.save(existente));
    }

    public void deletar(Integer id) {
        repository.deleteById(id);
    }
}
