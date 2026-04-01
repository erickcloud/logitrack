import axios from 'axios'

const API_BASE = 'http://localhost:8080'

export const getVeiculos = () => axios.get(`${API_BASE}/veiculos`)

export const getVeiculo = (id) => axios.get(`${API_BASE}/veiculos/${id}`)

export const createVeiculo = (data) => axios.post(`${API_BASE}/veiculos`, data)

export const updateVeiculo = (id, data) => axios.put(`${API_BASE}/veiculos/${id}`, data)

export const deleteVeiculo = (id) => axios.delete(`${API_BASE}/veiculos/${id}`)