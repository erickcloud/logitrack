import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'
import {
  CButton,
  CCard,
  CCardBody,
  CCardHeader,
  CCol,
  CForm,
  CFormInput,
  CFormSelect,
  CRow,
  CSpinner,
  CAlert,
} from '@coreui/react'
import { addVeiculo, editVeiculo, fetchVeiculo } from '../../store/veiculoActions'

const VeiculoForm = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { id } = useParams()
  const isEdit = !!id

  const { currentVeiculo, loading, error } = useSelector((state) => state.veiculo)

  const [formData, setFormData] = useState({
    modelo: '',
    placa: '',
    ano: '',
    tipo: '',
  })

  useEffect(() => {
    if (isEdit) {
      dispatch(fetchVeiculo(id))
    }
  }, [dispatch, id, isEdit])

  useEffect(() => {
    if (isEdit && currentVeiculo) {
      setFormData({
        modelo: currentVeiculo.modelo || '',
        placa: currentVeiculo.placa || '',
        ano: currentVeiculo.ano || '',
        tipo: currentVeiculo.tipo || '',
      })
    }
  }, [currentVeiculo, isEdit])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (isEdit) {
      dispatch(editVeiculo(id, formData)).then(() => navigate('/veiculos'))
    } else {
      dispatch(addVeiculo(formData)).then(() => navigate('/veiculos'))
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
            <h4>{isEdit ? 'Editar Veículo' : 'Novo Veículo'}</h4>
          </CCardHeader>
          <CCardBody>
            <CForm onSubmit={handleSubmit}>
              <CRow  className="mb-3">
                <CCol md={6}>
                  <CFormInput
                    type="text"
                    label="Modelo"
                    name="modelo"
                    value={formData.modelo}
                    onChange={handleChange}
                    required
                  />
                </CCol>
                <CCol md={6}>
                  <CFormInput
                    type="text"
                    label="Placa"
                    name="placa"
                    value={formData.placa}
                    onChange={handleChange}
                    required
                  />
                </CCol>
              </CRow>
              <CRow  className="mb-3">
                <CCol md={6}>
                  <CFormInput
                    type="number"
                    label="Ano"
                    name="ano"
                    value={formData.ano}
                    onChange={handleChange}
                    required
                  />
                </CCol>
                <CCol md={6}>
                  <CFormSelect
                    label="Tipo de Veículo"
                    name="tipo"
                    value={formData.tipo}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Selecione o tipo</option>
                    <option value="LEVE">Leve</option>
                    <option value="PESADO">Pesado</option>
                  </CFormSelect>
                </CCol>
              </CRow>
              <CRow className="mt-3">
                <CCol>
                  <CButton type="submit" color="primary" className="me-2">
                    {isEdit ? 'Atualizar' : 'Criar'}
                  </CButton>
                  <CButton color="secondary" onClick={() => navigate('/veiculos')}>
                    Cancelar
                  </CButton>
                </CCol>
              </CRow>
            </CForm>
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  )
}

export default VeiculoForm