

-- Inserindo Manutenções (Para testar o Cronograma e Custos)
INSERT INTO manutencoes (veiculo_id, data_inicio, data_finalizacao, tipo_servico, custo_estimado, status)
VALUES (1, '2026-04-10', '2026-04-30', 'Troca de Óleo', 350.00, 'PENDENTE'),
       (2, '2026-04-15', '2026-04-30', 'Revisão de Freios', 1500.00, 'PENDENTE'),
       (3, '2026-04-20', '2026-04-30', 'Troca de Pneus', 2200.00, 'EM_ANDAMENTO'),
       (2, '2026-04-20', '2026-04-30', 'Troca de disco', 300.00, 'PENDENTE'),
       (2, '2026-04-20', '2026-04-30', 'Troca pastilha de freio', 200.00, 'EM_ANDAMENTO');