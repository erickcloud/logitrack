const initialState = {
  totalKm: 0,
  ranking: [],
  volumeTipo: [],
  numeroViagens: 0,
  custoManutencao: 0,
  proximasManutencoes: [],
  loading: false,
  error: null,
}

const dashboardReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'FETCH_TOTAL_KM_REQUEST':
    case 'FETCH_RANKING_REQUEST':
    case 'FETCH_VOLUME_TIPO_REQUEST':
    case 'FETCH_NUMERO_VIAGENS_REQUEST':
    case 'FETCH_CUSTO_MANUTENCAO_REQUEST':
    case 'FETCH_PROXIMAS_MANUTENCOES_REQUEST':
      return { ...state, loading: true, error: null }
    case 'FETCH_TOTAL_KM_SUCCESS':
      return { ...state, loading: false, totalKm: action.payload }
    case 'FETCH_RANKING_SUCCESS':
      return { ...state, loading: false, ranking: action.payload }
    case 'FETCH_VOLUME_TIPO_SUCCESS':
      return { ...state, loading: false, volumeTipo: action.payload }
    case 'FETCH_NUMERO_VIAGENS_SUCCESS':
      return { ...state, loading: false, numeroViagens: action.payload }
    case 'FETCH_CUSTO_MANUTENCAO_SUCCESS':
      return { ...state, loading: false, custoManutencao: action.payload }
    case 'FETCH_PROXIMAS_MANUTENCOES_SUCCESS':
      return { ...state, loading: false, proximasManutencoes: action.payload }
    case 'FETCH_TOTAL_KM_FAILURE':
    case 'FETCH_RANKING_FAILURE':
    case 'FETCH_VOLUME_TIPO_FAILURE':
    case 'FETCH_NUMERO_VIAGENS_FAILURE':
    case 'FETCH_CUSTO_MANUTENCAO_FAILURE':
    case 'FETCH_PROXIMAS_MANUTENCOES_FAILURE':
      return { ...state, loading: false, error: action.payload }
    default:
      return state
  }
}

export default dashboardReducer