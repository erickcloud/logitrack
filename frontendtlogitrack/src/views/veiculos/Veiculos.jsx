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
import { fetchVeiculos, removeVeiculo } from '../../store/veiculoActions'

const Veiculos = () => {
  const dispatch = useDispatch()
  const { veiculos, loading, error } = useSelector((state) => state.veiculo)

  useEffect(() => {
    dispatch(fetchVeiculos())
  }, [dispatch])

  const handleDelete = (id) => {
    if (window.confirm('Tem certeza que deseja deletar este veículo?')) {
      dispatch(removeVeiculo(id))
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
            <h4>Veículos</h4>
            <CButton color="primary" as={Link} to="/veiculos/novo">
              <CIcon icon={cilPlus} className="me-2" />
              Novo Veículo
            </CButton>
          </CCardHeader>
          <CCardBody>
            <CTable hover responsive>
              <CTableHead>
                <CTableRow>
                  <CTableHeaderCell>ID</CTableHeaderCell>
                  <CTableHeaderCell>Modelo</CTableHeaderCell>
                  <CTableHeaderCell>Placa</CTableHeaderCell>
                  <CTableHeaderCell>Ano</CTableHeaderCell>
                  <CTableHeaderCell>Tipo</CTableHeaderCell>
                  <CTableHeaderCell>Ações</CTableHeaderCell>
                </CTableRow>
              </CTableHead>
              <CTableBody>
                {veiculos.map((veiculo) => (
                  <CTableRow key={veiculo.id}>
                    <CTableDataCell>{veiculo.id}</CTableDataCell>
                    <CTableDataCell>{veiculo.modelo}</CTableDataCell>
                    <CTableDataCell>{veiculo.placa}</CTableDataCell>
                    <CTableDataCell>{veiculo.ano || 'N/A'}</CTableDataCell>
                    <CTableDataCell>{veiculo.tipo || 'N/A'}</CTableDataCell>
                    <CTableDataCell>
                      <CButton
                        color="info"
                        size="sm"
                        className="me-2"
                        as={Link}
                        to={`/veiculos/${veiculo.id}/editar`}
                      >
                        <CIcon icon={cilPencil} />
                      </CButton>
                      <CButton
                        color="danger"
                        size="sm"
                        onClick={() => handleDelete(veiculo.id)}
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

export default Veiculos