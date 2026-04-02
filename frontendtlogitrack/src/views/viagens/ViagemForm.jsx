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
import { fetchVeiculos } from '../../store/veiculoActions'
import { addViagem, editViagem, fetchViagem } from '../../store/viagemActions'

const ViagemForm = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { id } = useParams()
  const isEdit = !!id

  const { veiculos, loading: veiculosLoading } = useSelector((state) => state.veiculo)
  const { currentViagem, loading, error } = useSelector((state) => state.viagem)

  const [formData, setFormData] = useState({
    idVeiculo: '',
    dataSaida: '',
    dataChegada: '',
    origem: '',
    destino: '',
    kmPercorrida: '',
  })

  useEffect(() => {
    dispatch(fetchVeiculos())
    if (isEdit) {
      dispatch(fetchViagem(id))
    }
  }, [dispatch, id, isEdit])

  const formatDateLocal = (date) => {
    const d = new Date(date);

    const pad = (n) => String(n).padStart(2, '0');

    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
  };

  useEffect(() => {
    if (isEdit && currentViagem) {
      setFormData({
        idVeiculo: currentViagem.veiculo ? currentViagem.veiculo.id : '',
        dataSaida: currentViagem.dataSaida
  ? formatDateLocal(currentViagem.dataSaida)
  : '',
        dataChegada: currentViagem.dataChegada
  ? formatDateLocal(currentViagem.dataChegada)
  : '',
        origem: currentViagem.origem || '',
        destino: currentViagem.destino || '',
        kmPercorrida: currentViagem.kmPercorrida || '',
      })
    }
  }, [currentViagem, isEdit])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const data = {
      ...formData,
      idVeiculo: parseInt(formData.idVeiculo),
      kmPercorrida: parseFloat(formData.kmPercorrida),
      dataSaida: formData.dataSaida ? formData.dataSaida + ':00' : '',
      dataChegada: formData.dataChegada ? formData.dataChegada + ':00' : '',
    }
    if (isEdit) {
      dispatch(editViagem(id, data)).then(() => navigate('/viagens'))
    } else {
      dispatch(addViagem(data)).then(() => navigate('/viagens'))
    }
  }

  if (loading || veiculosLoading) {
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
        <CCard className='mt-4'>
          <CCardHeader>
            <h4>{isEdit ? 'Editar Viagem' : 'Nova Viagem'}</h4>
          </CCardHeader>
          <CCardBody>
            <CForm onSubmit={handleSubmit}>
              <CRow className="mb-3">
                <CCol md={6}>
                  <CFormSelect
                    label="Veículo"
                    name="idVeiculo"
                    value={formData.idVeiculo}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Selecione um veículo</option>
                    {veiculos.map((veiculo) => (
                      <option key={veiculo.id} value={veiculo.id}>
                        {veiculo.modelo} - {veiculo.placa}
                      </option>
                    ))}
                  </CFormSelect>
                </CCol>
                <CCol md={6}>
                  <CFormInput
                    type="datetime-local"
                    label="Data/Hora de Saída"
                    name="dataSaida"
                    value={formData.dataSaida}
                    onChange={handleChange}
                    required
                  />
                </CCol>
              </CRow>
              <CRow  className="mb-3">
                <CCol md={6}>
                  <CFormInput
                    type="datetime-local"
                    label="Data/Hora de Chegada"
                    name="dataChegada"
                    value={formData.dataChegada}
                    onChange={handleChange}
                    required
                  />
                </CCol>
                <CCol md={6}>
                  <CFormInput
                    type="number"
                    label="KM Percorrida"
                    name="kmPercorrida"
                    value={formData.kmPercorrida}
                    onChange={handleChange}
                    step="0.01"
                    required
                  />
                </CCol>
              </CRow>
              <CRow>
                <CCol md={6}>
                  <CFormInput
                    type="text"
                    label="Origem"
                    name="origem"
                    value={formData.origem}
                    onChange={handleChange}
                    required
                  />
                </CCol>
                <CCol md={6}>
                  <CFormInput
                    type="text"
                    label="Destino"
                    name="destino"
                    value={formData.destino}
                    onChange={handleChange}
                    required
                  />
                </CCol>
              </CRow>
              <CRow className='mt-3'>
                <CCol>
                  <CButton type="submit" color="primary" className="me-2">
                    {isEdit ? 'Atualizar' : 'Criar'}
                  </CButton>
                  <CButton color="secondary" onClick={() => navigate('/viagens')}>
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

export default ViagemForm