import {
  getVeiculos,
  getVeiculo,
  createVeiculo,
  updateVeiculo,
  deleteVeiculo,
} from '../services/veiculoService'

export const fetchVeiculos = () => async (dispatch) => {
  dispatch({ type: 'FETCH_VEICULOS_REQUEST' })
  try {
    const response = await getVeiculos()
    dispatch({ type: 'FETCH_VEICULOS_SUCCESS', payload: response.data })
  } catch (error) {
    dispatch({ type: 'FETCH_VEICULOS_FAILURE', payload: error.message })
  }
}

export const fetchVeiculo = (id) => async (dispatch) => {
  dispatch({ type: 'FETCH_VEICULO_REQUEST' })
  try {
    const response = await getVeiculo(id)
    dispatch({ type: 'FETCH_VEICULO_SUCCESS', payload: response.data })
  } catch (error) {
    dispatch({ type: 'FETCH_VEICULO_FAILURE', payload: error.message })
  }
}

export const addVeiculo = (data) => async (dispatch) => {
  dispatch({ type: 'CREATE_VEICULO_REQUEST' })
  try {
    const response = await createVeiculo(data)
    dispatch({ type: 'CREATE_VEICULO_SUCCESS', payload: response.data })
  } catch (error) {
    dispatch({ type: 'CREATE_VEICULO_FAILURE', payload: error.message })
  }
}

export const editVeiculo = (id, data) => async (dispatch) => {
  dispatch({ type: 'UPDATE_VEICULO_REQUEST' })
  try {
    const response = await updateVeiculo(id, data)
    dispatch({ type: 'UPDATE_VEICULO_SUCCESS', payload: response.data })
  } catch (error) {
    dispatch({ type: 'UPDATE_VEICULO_FAILURE', payload: error.message })
  }
}

export const removeVeiculo = (id) => async (dispatch) => {
  dispatch({ type: 'DELETE_VEICULO_REQUEST' })
  try {
    await deleteVeiculo(id)
    dispatch({ type: 'DELETE_VEICULO_SUCCESS', payload: id })
  } catch (error) {
    dispatch({ type: 'DELETE_VEICULO_FAILURE', payload: error.message })
  }
}