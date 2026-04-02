import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  CCard,
  CCardBody,
  CCardHeader,
  CCol,
  CRow,
  CSpinner,
  CAlert,
} from '@coreui/react'
import {
  fetchTotalKm,
  fetchRanking,
  fetchVolumeTipo,
  fetchNumeroViagens,
  fetchCustoManutencao,
  fetchProximasManutencoes,
} from '../../store/dashboardActions'
import { fetchVeiculos } from '../../store/veiculoActions'

const Dashboard = () => {
  const dispatch = useDispatch()
  const {
    totalKm,
    ranking,
    volumeTipo,
    numeroViagens,
    custoManutencao,
    proximasManutencoes,
    loading,
    error,
  } = useSelector((state) => state.dashboard)
  const { veiculos } = useSelector((state) => state.veiculo)

  useEffect(() => {
    dispatch(fetchVeiculos())
    dispatch(fetchTotalKm())
    dispatch(fetchRanking())
    dispatch(fetchVolumeTipo())
    dispatch(fetchNumeroViagens())
    dispatch(fetchCustoManutencao())
    dispatch(fetchProximasManutencoes())
  }, [dispatch])

  if (loading) {
    return (
      <CRow>
        <CCol>
          <CCard>
            <CCardBody className="text-center">
              <CSpinner />
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>
    )
  }

  if (error) {
    return (
      <CRow>
        <CCol>
          <CAlert color="danger">{error}</CAlert>
        </CCol>
      </CRow>
    )
  }

  return (
    <CRow className="mt-4">
      <CCol xs={12}>
        <CCard>
          <CCardHeader>
            <h4>Relatórios</h4>
          </CCardHeader>
          <CCardBody>
            <CRow>
              <CCol md={4}>
                <CCard>
                  <CCardBody>
                    <h5>Total KM Percorrida</h5>
                    <h2>{totalKm} km</h2>
                  </CCardBody>
                </CCard>
              </CCol>
              <CCol md={4}>
                <CCard>
                  <CCardBody>
                    <h5>Número de Viagens</h5>
                    <h2>{numeroViagens}</h2>
                  </CCardBody>
                </CCard>
              </CCol>
              <CCol md={4}>
                <CCard>
                  <CCardBody>
                    <h5>Custo Total de Manutenção</h5>
                    <h2>R$ {custoManutencao}</h2>
                  </CCardBody>
                </CCard>
              </CCol>
            </CRow>
            <CRow className="mt-4">
              <CCol md={6}>
                <CCard>
                  <CCardHeader>
                    <h5>Volume por Tipo de Veículo</h5>
                  </CCardHeader>
                  <CCardBody>
                    <ul>
                      {volumeTipo.map((item, index) => (
                        <li key={index}>
                          {item[0]}: {item[1]}
                        </li>
                      ))}
                    </ul>
                  </CCardBody>
                </CCard>
              </CCol>
              <CCol md={6}>
                <CCard>
                  <CCardHeader>
                    <h5>Ranking de Veículos por KM</h5>
                  </CCardHeader>
                  <CCardBody>
                    <ol>
                      {ranking.map((item, index) => {
                        const vehicle = veiculos.find((v) => v.id === item[0])
                        return (
                          <li key={index}>
                            {vehicle ? `${vehicle.modelo} - ${vehicle.placa}` : `Veículo ${item[0]}`}: {item[1]} km
                          </li>
                        )
                      })}
                    </ol>
                  </CCardBody>
                </CCard>
              </CCol>
            </CRow>
            <CRow className="mt-4">
              <CCol>
                <CCard>
                  <CCardHeader>
                    <h5>Próximas Manutenções</h5>
                  </CCardHeader>
                  <CCardBody>
                    {proximasManutencoes.length === 0 ? (
                      <div>Nenhuma manutenção agendada nos próximos dias.</div>
                    ) : (
                      <table className="table table-sm">
                        <thead>
                          <tr>
                            <th>Veículo</th>
                            <th>Início</th>
                            <th>Fim</th>
                            <th>Serviço</th>
                            <th>Custo</th>
                            <th>Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {proximasManutencoes.map((m, i) => {
                            const vehicle = veiculos.find((v) => v.id === m.veiculoId)
                            return (
                              <tr key={i}>
                                <td>{vehicle ? `${vehicle.modelo} (${vehicle.placa})` : `Veículo ${m.veiculoId}`}</td>
                                <td>{m.dataInicio}</td>
                                <td>{m.dataFinalizacao}</td>
                                <td>{m.tipoServico}</td>
                                <td>R$ {m.custoEstimado}</td>
                                <td>{m.status}</td>
                              </tr>
                            )
                          })}
                        </tbody>
                      </table>
                    )}
                  </CCardBody>
                </CCard>
              </CCol>
            </CRow>
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  )
}

export default Dashboard
