const initialState = {
  viagens: [],
  loading: false,
  error: null,
  currentViagem: null,
}

const viagemReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'FETCH_VIAGENS_REQUEST':
      return { ...state, loading: true, error: null }
    case 'FETCH_VIAGENS_SUCCESS':
      return { ...state, loading: false, viagens: action.payload }
    case 'FETCH_VIAGENS_FAILURE':
      return { ...state, loading: false, error: action.payload }
    case 'FETCH_VIAGEM_REQUEST':
      return { ...state, loading: true, error: null }
    case 'FETCH_VIAGEM_SUCCESS':
      return { ...state, loading: false, currentViagem: action.payload }
    case 'FETCH_VIAGEM_FAILURE':
      return { ...state, loading: false, error: action.payload }
    case 'CREATE_VIAGEM_REQUEST':
      return { ...state, loading: true, error: null }
    case 'CREATE_VIAGEM_SUCCESS':
      return { ...state, loading: false, viagens: [...state.viagens, action.payload] }
    case 'CREATE_VIAGEM_FAILURE':
      return { ...state, loading: false, error: action.payload }
    case 'UPDATE_VIAGEM_REQUEST':
      return { ...state, loading: true, error: null }
    case 'UPDATE_VIAGEM_SUCCESS':
      return {
        ...state,
        loading: false,
        viagens: state.viagens.map(v => v.id === action.payload.id ? action.payload : v),
        currentViagem: action.payload
      }
    case 'UPDATE_VIAGEM_FAILURE':
      return { ...state, loading: false, error: action.payload }
    case 'DELETE_VIAGEM_REQUEST':
      return { ...state, loading: true, error: null }
    case 'DELETE_VIAGEM_SUCCESS':
      return { ...state, loading: false, viagens: state.viagens.filter(v => v.id !== action.payload) }
    case 'DELETE_VIAGEM_FAILURE':
      return { ...state, loading: false, error: action.payload }
    default:
      return state
  }
}

export default viagemReducer