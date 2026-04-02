import axios from 'axios'

const API_BASE = 'http://localhost:8080'

export const getTotalKm = () => axios.get(`${API_BASE}/viagens/dashboard/total-km`)

export const getRanking = () => axios.get(`${API_BASE}/viagens/dashboard/ranking`)

export const getVolumeTipo = () => axios.get(`${API_BASE}/viagens/dashboard/volume-tipo`)

// Assuming endpoints for other metrics - may need backend updates
export const getNumeroViagens = () => axios.get(`${API_BASE}/viagens`).then(res => res.data.length)

export const getCustoManutencao = () => axios.get(`${API_BASE}/manutencoes/valor-total-estimado`)

export const getProximasManutencoes = () => axios.get(`${API_BASE}/manutencoes/proximas-manutencoes`)