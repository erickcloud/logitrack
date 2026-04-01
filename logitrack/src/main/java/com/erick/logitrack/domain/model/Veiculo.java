package com.erick.logitrack.domain.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "veiculos")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Veiculo {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(unique = true, nullable = false)
    private String placa;

    private String modelo;

    @Enumerated(EnumType.STRING)
    private TipoVeiculo tipo;

    private Integer ano;
}