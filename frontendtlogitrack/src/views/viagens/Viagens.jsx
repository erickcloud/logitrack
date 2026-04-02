import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import {
  CButton,
  CCard,
  CCardBody,
  CCardHeader,
  CCol,
  CRow,
  CTable,
  CTableBody,
  CTableDataCell,
  CTableHead,
  CTableHeaderCell,
  CTableRow,
  CSpinner,
  CAlert,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilPlus, cilPencil, cilTrash } from '@coreui/icons'
import { fetchViagens, removeViagem } from '../../store/viagemActions'

const Viagens = () => {
  const dispatch = useDispatch()
  const { viagens, loading, error } = useSelector((state) => state.viagem)

  useEffect(() => {
    dispatch(fetchViagens())
  }, [dispatch])

  const handleDelete = (id) => {
    if (window.confirm('Tem certeza que deseja deletar esta viagem?')) {
      dispatch(removeViagem(id))
    }
  }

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
    <CRow>
      <CCol>
        <CCard className='mt-4' >
          <CCardHeader>
            <h4>Viagens</h4>
            <CButton color="primary" as={Link} to="/viagens/nova">
              <CIcon icon={cilPlus} className="me-2" />
              Nova Viagem
            </CButton>
          </CCardHeader>
          <CCardBody>
            <CTable hover responsive>
              <CTableHead>
                <CTableRow>
                  <CTableHeaderCell>ID</CTableHeaderCell>
                  <CTableHeaderCell>Veículo</CTableHeaderCell>
                  <CTableHeaderCell>Placa</CTableHeaderCell>
                  <CTableHeaderCell>Tipo</CTableHeaderCell>
                  <CTableHeaderCell>Data Saída</CTableHeaderCell>
                  <CTableHeaderCell>Data Chegada</CTableHeaderCell>
                  <CTableHeaderCell>Origem</CTableHeaderCell>
                  <CTableHeaderCell>Destino</CTableHeaderCell>
                  <CTableHeaderCell>KM Percorridos</CTableHeaderCell>
                  <CTableHeaderCell>Ações</CTableHeaderCell>
                </CTableRow>
              </CTableHead>
              <CTableBody>
                {viagens.map((viagem) => (
                  <CTableRow key={viagem.id}>
                    <CTableDataCell>{viagem.id}</CTableDataCell>
                    <CTableDataCell>{viagem.veiculo?.modelo || 'N/A'}</CTableDataCell>
                    <CTableDataCell>{viagem.veiculo?.placa || 'N/A'}</CTableDataCell>
                    <CTableDataCell>{viagem.veiculo?.tipo || 'N/A'}</CTableDataCell>
                    <CTableDataCell>{new Date(viagem.dataSaida).toLocaleString()}</CTableDataCell>
                    <CTableDataCell>{new Date(viagem.dataChegada).toLocaleString()}</CTableDataCell>
                    <CTableDataCell>{viagem.origem}</CTableDataCell>
                    <CTableDataCell>{viagem.destino}</CTableDataCell>
                    <CTableDataCell>{viagem.kmPercorrida}</CTableDataCell>
                    <CTableDataCell>
                      <CButton
                        color="info"
                        size="sm"
                        className="me-2"
                        as={Link}
                        to={`/viagens/${viagem.id}/editar`}
                      >
                        <CIcon icon={cilPencil} />
                      </CButton>
                      <CButton
                        color="danger"
                        size="sm"
                        onClick={() => handleDelete(viagem.id)}
                      >
                        <CIcon icon={cilTrash} />
                      </CButton>
                    </CTableDataCell>
                  </CTableRow>
                ))}
              </CTableBody>
            </CTable>
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  )
}

export default Viagens