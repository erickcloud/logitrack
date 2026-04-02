package com.erick.logitrack.domain.repository;

import com.erick.logitrack.domain.model.Manutencao;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.List;

@Repository
public interface ManutencaoRepository extends JpaRepository<Manutencao, Integer> {

    @Query("""
            SELECT SUM(m.custoEstimado)
            FROM Manutencao m
            WHERE EXTRACT(MONTH FROM m.dataInicio) = EXTRACT(MONTH FROM CURRENT_DATE)
              AND EXTRACT(YEAR FROM m.dataInicio) = EXTRACT(YEAR FROM CURRENT_DATE)
            """)
    BigDecimal getValorTotalEstimadoManutencoesMesAtual();

    @Query("""
                SELECT m
                FROM Manutencao m
                WHERE m.dataInicio >= CURRENT_DATE
                  AND m.status <> 'CONCLUIDA'
                ORDER BY m.dataInicio ASC
            """)
    List<Manutencao> proximasManutencoes();
}
