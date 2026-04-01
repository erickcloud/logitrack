package com.erick.logitrack.api.controller;

import com.erick.logitrack.domain.dto.veiculo.VeiculoDTO;
import com.erick.logitrack.domain.dto.veiculo.VeiculoRequestDTO;
import com.erick.logitrack.domain.service.VeiculoService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/veiculos")
@CrossOrigin
public class VeiculoController {

    private final VeiculoService service;

    public VeiculoController(VeiculoService service) {
        this.service = service;
    }

    @GetMapping
    public List<VeiculoDTO> listar() {
        return service.listar();
    }

    @GetMapping("/{id}")
    public VeiculoDTO buscar(@PathVariable Integer id) {
        return service.buscarPorId(id);
    }

    @PostMapping
    public VeiculoDTO criar(@RequestBody @Valid VeiculoRequestDTO veiculoRequest) {
        return service.salvar(veiculoRequest);
    }

    @PutMapping("/{id}")
    public VeiculoDTO atualizar(@PathVariable Integer id, @RequestBody VeiculoRequestDTO veiculoRequest) {
        return service.atualizar(id, veiculoRequest);
    }

    @DeleteMapping("/{id}")
    public void deletar(@PathVariable Integer id) {
        service.deletar(id);
    }

}
