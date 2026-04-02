const initialState = {
  veiculos: [],
  loading: false,
  error: null,
  currentVeiculo: null,
}

const veiculoReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'FETCH_VEICULOS_REQUEST':
      return { ...state, loading: true, error: null }
    case 'FETCH_VEICULOS_SUCCESS':
      return { ...state, loading: false, veiculos: action.payload }
    case 'FETCH_VEICULOS_FAILURE':
      return { ...state, loading: false, error: action.payload }
    case 'FETCH_VEICULO_REQUEST':
      return { ...state, loading: true, error: null }
    case 'FETCH_VEICULO_SUCCESS':
      return { ...state, loading: false, currentVeiculo: action.payload }
    case 'FETCH_VEICULO_FAILURE':
      return { ...state, loading: false, error: action.payload }
    case 'CREATE_VEICULO_REQUEST':
      return { ...state, loading: true, error: null }
    case 'CREATE_VEICULO_SUCCESS':
      return { ...state, loading: false, veiculos: [...state.veiculos, action.payload] }
    case 'CREATE_VEICULO_FAILURE':
      return { ...state, loading: false, error: action.payload }
    case 'UPDATE_VEICULO_REQUEST':
      return { ...state, loading: true, error: null }
    case 'UPDATE_VEICULO_SUCCESS':
      return {
        ...state,
        loading: false,
        veiculos: state.veiculos.map(v => v.id === action.payload.id ? action.payload : v),
        currentVeiculo: action.payload
      }
    case 'UPDATE_VEICULO_FAILURE':
      return { ...state, loading: false, error: action.payload }
    case 'DELETE_VEICULO_REQUEST':
      return { ...state, loading: true, error: null }
    case 'DELETE_VEICULO_SUCCESS':
      return { ...state, loading: false, veiculos: state.veiculos.filter(v => v.id !== action.payload) }
    case 'DELETE_VEICULO_FAILURE':
      return { ...state, loading: false, error: action.payload }
    default:
      return state
  }
}

export default veiculoReducer