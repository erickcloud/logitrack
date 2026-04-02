/**
 * Redux Store Configuration
 *
 * Simple Redux store managing global application state.
 * Handles sidebar visibility, theme preferences, viagens and veiculos.
 *
 * @module store
 */

import { legacy_createStore as createStore, combineReducers, applyMiddleware } from 'redux'
import { thunk } from 'redux-thunk'
import viagemReducer from './store/viagemReducer'
import veiculoReducer from './store/veiculoReducer'
import dashboardReducer from './store/dashboardReducer'

/**
 * Initial state for the UI Redux store
 * @type {Object}
 * @property {boolean} sidebarShow - Controls sidebar visibility (true = visible, false = hidden)
 * @property {string} theme - Current theme mode ('light', 'dark', or 'auto')
 */
const initialUIState = {
  sidebarShow: true,
  sidebarUnfoldable: false,
  theme: 'light',
}

/**
 * UI reducer function that handles state changes for sidebar and theme
 *
 * @param {Object} state - Current state (defaults to initialUIState)
 * @param {Object} action - Action object with type and payload
 * @param {string} action.type - Action type ('set' to update state)
 * @param {...*} rest - Additional properties to merge into state
 * @returns {Object} New state object
 */
const uiReducer = (state = initialUIState, { type, ...rest }) => {
  switch (type) {
    case 'set':
      return { ...state, ...rest }
    default:
      return state
  }
}

/**
 * Root reducer combining all reducers
 */
const rootReducer = combineReducers({
  ui: uiReducer,
  viagem: viagemReducer,
  veiculo: veiculoReducer,
  dashboard: dashboardReducer,
})

/**
 * Redux store instance with thunk middleware
 * @type {import('redux').Store}
 */
const store = createStore(rootReducer, applyMiddleware(thunk))
export default store
