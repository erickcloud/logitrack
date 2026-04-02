import {
  getViagens,
  getViagem,
  createViagem,
  updateViagem,
  deleteViagem,
} from '../services/viagemService'

export const fetchViagens = () => async (dispatch) => {
  dispatch({ type: 'FETCH_VIAGENS_REQUEST' })
  try {
    const response = await getViagens()
    dispatch({ type: 'FETCH_VIAGENS_SUCCESS', payload: response.data })
  } catch (error) {
    dispatch({ type: 'FETCH_VIAGENS_FAILURE', payload: error.message })
  }
}

export const fetchViagem = (id) => async (dispatch) => {
  dispatch({ type: 'FETCH_VIAGEM_REQUEST' })
  try {
    const response = await getViagem(id)
    dispatch({ type: 'FETCH_VIAGEM_SUCCESS', payload: response.data })
  } catch (error) {
    dispatch({ type: 'FETCH_VIAGEM_FAILURE', payload: error.message })
  }
}

export const addViagem = (data) => async (dispatch) => {
  dispatch({ type: 'CREATE_VIAGEM_REQUEST' })
  try {
    const response = await createViagem(data)
    dispatch({ type: 'CREATE_VIAGEM_SUCCESS', payload: response.data })
  } catch (error) {
    dispatch({ type: 'CREATE_VIAGEM_FAILURE', payload: error.message })
  }
}

export const editViagem = (id, data) => async (dispatch) => {
  dispatch({ type: 'UPDATE_VIAGEM_REQUEST' })
  try {
    const response = await updateViagem(id, data)
    dispatch({ type: 'UPDATE_VIAGEM_SUCCESS', payload: response.data })
  } catch (error) {
    dispatch({ type: 'UPDATE_VIAGEM_FAILURE', payload: error.message })
  }
}

export const removeViagem = (id) => async (dispatch) => {
  dispatch({ type: 'DELETE_VIAGEM_REQUEST' })
  try {
    await deleteViagem(id)
    dispatch({ type: 'DELETE_VIAGEM_SUCCESS', payload: id })
  } catch (error) {
    dispatch({ type: 'DELETE_VIAGEM_FAILURE', payload: error.message })
  }
}