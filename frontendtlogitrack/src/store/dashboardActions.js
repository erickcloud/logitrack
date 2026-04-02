import {
  getTotalKm,
  getRanking,
  getVolumeTipo,
  getNumeroViagens,
  getCustoManutencao,
  getProximasManutencoes,
} from '../services/dashboardService'

export const fetchTotalKm = () => async (dispatch) => {
  dispatch({ type: 'FETCH_TOTAL_KM_REQUEST' })
  try {
    const response = await getTotalKm()
    dispatch({ type: 'FETCH_TOTAL_KM_SUCCESS', payload: response.data })
  } catch (error) {
    dispatch({ type: 'FETCH_TOTAL_KM_FAILURE', payload: error.message })
  }
}

export const fetchRanking = () => async (dispatch) => {
  dispatch({ type: 'FETCH_RANKING_REQUEST' })
  try {
    const response = await getRanking()
    dispatch({ type: 'FETCH_RANKING_SUCCESS', payload: response.data })
  } catch (error) {
    dispatch({ type: 'FETCH_RANKING_FAILURE', payload: error.message })
  }
}

export const fetchVolumeTipo = () => async (dispatch) => {
  dispatch({ type: 'FETCH_VOLUME_TIPO_REQUEST' })
  try {
    const response = await getVolumeTipo()
    dispatch({ type: 'FETCH_VOLUME_TIPO_SUCCESS', payload: response.data })
  } catch (error) {
    dispatch({ type: 'FETCH_VOLUME_TIPO_FAILURE', payload: error.message })
  }
}

export const fetchNumeroViagens = () => async (dispatch) => {
  dispatch({ type: 'FETCH_NUMERO_VIAGENS_REQUEST' })
  try {
    const response = await getNumeroViagens()
    dispatch({ type: 'FETCH_NUMERO_VIAGENS_SUCCESS', payload: response })
  } catch (error) {
    dispatch({ type: 'FETCH_NUMERO_VIAGENS_FAILURE', payload: error.message })
  }
}

export const fetchCustoManutencao = () => async (dispatch) => {
  dispatch({ type: 'FETCH_CUSTO_MANUTENCAO_REQUEST' })
  try {
    const response = await getCustoManutencao()
    dispatch({ type: 'FETCH_CUSTO_MANUTENCAO_SUCCESS', payload: response.data.valorTotal })
  } catch (error) {
    dispatch({ type: 'FETCH_CUSTO_MANUTENCAO_FAILURE', payload: error.message })
  }
}

export const fetchProximasManutencoes = () => async (dispatch) => {
  dispatch({ type: 'FETCH_PROXIMAS_MANUTENCOES_REQUEST' })
  try {
    const response = await getProximasManutencoes()
    dispatch({ type: 'FETCH_PROXIMAS_MANUTENCOES_SUCCESS', payload: response.data })
  } catch (error) {
    dispatch({ type: 'FETCH_PROXIMAS_MANUTENCOES_FAILURE', payload: error.message })
  }
}