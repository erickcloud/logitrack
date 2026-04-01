package com.erick.logitrack.domain.repository;


import com.erick.logitrack.domain.model.Viagem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface ViagemRepository extends JpaRepository<Viagem, Integer> {

    // Total de KM (Dashboard)
    @Query("SELECT SUM(v.kmPercorrida) FROM Viagem v")
    Double totalKm();

    // Ranking de veículo mais utilizado
    @Query("""
        SELECT v.veiculo.id, SUM(v.kmPercorrida) as total
        FROM Viagem v
        GROUP BY v.veiculo.id
        ORDER BY total DESC
    """)
    List<Object[]> rankingVeiculos();

    // Volume por tipo (LEVE vs PESADO)
    @Query("""
        SELECT v.veiculo.tipo, COUNT(v)
        FROM Viagem v
        GROUP BY v.veiculo.tipo
    """)
    List<Object[]> volumePorTipo();

    // Total de KM por veículo ou frota
    @Query("SELECT SUM(v.kmPercorrida) FROM Viagem v WHERE (:veiculoId IS NULL OR v.veiculo.id = :veiculoId)")
    Double totalKmPorVeiculo(@Param("veiculoId") Integer veiculoId);
}