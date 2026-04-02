package com.erick.logitrack.domain.repository;


import com.erick.logitrack.domain.model.Viagem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ViagemRepository extends JpaRepository<Viagem, Integer> {

    @Query("SELECT SUM(v.kmPercorrida) FROM Viagem v")
    Double totalKm();

    @Query("""
                SELECT v.veiculo.id, SUM(v.kmPercorrida) as total
                FROM Viagem v
                GROUP BY v.veiculo.id
                ORDER BY total DESC
            """)
    List<Object[]> rankingVeiculos();

    @Query("""
                SELECT v.veiculo.tipo, COUNT(v)
                FROM Viagem v
                GROUP BY v.veiculo.tipo
            """)
    List<Object[]> volumePorTipo();

    @Query("SELECT SUM(v.kmPercorrida) FROM Viagem v WHERE (:veiculoId IS NULL OR v.veiculo.id = :veiculoId)")
    Double totalKmPorVeiculo(@Param("veiculoId") Integer veiculoId);
}