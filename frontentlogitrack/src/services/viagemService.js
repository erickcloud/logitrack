import axios from 'axios'

const API_BASE = 'http://localhost:8080'

export const getViagens = () => axios.get(`${API_BASE}/viagens`)

export const getViagem = (id) => axios.get(`${API_BASE}/viagens/${id}`)

export const createViagem = (data) => axios.post(`${API_BASE}/viagens`, data)

export const updateViagem = (id, data) => axios.put(`${API_BASE}/viagens/${id}`, data)

export const deleteViagem = (id) => axios.delete(`${API_BASE}/viagens/${id}`)

// Dashboard

export const getTotalKm = (veiculoId) => axios.get(`${API_BASE}/viagens/dashboard/total-km`, { params: { veiculoId } })

export const getRanking = () => axios.get(`${API_BASE}/viagens/dashboard/ranking`)

export const getVolumePorTipo = () => axios.get(`${API_BASE}/viagens/dashboard/volume-tipo`)