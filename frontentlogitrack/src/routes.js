/**
 * Application Routes Configuration
 *
 * Defines all protected routes in the application using React lazy loading
 * for code splitting and performance optimization.
 *
 * Each route object contains:
 * - path: URL path for the route
 * - name: Human-readable name for breadcrumbs
 * - element: Lazy-loaded React component
 * - exact: (optional) Requires exact path match
 *
 * @module routes
 */

import React from 'react'

// Dashboard
const Dashboard = React.lazy(() => import('./views/dashboard/Dashboard'))

// Viagens
const Viagens = React.lazy(() => import('./views/viagens/Viagens'))
const ViagemForm = React.lazy(() => import('./views/viagens/ViagemForm'))

// Veiculos
const Veiculos = React.lazy(() => import('./views/veiculos/Veiculos'))
const VeiculoForm = React.lazy(() => import('./views/veiculos/VeiculoForm'))

/**
 * Array of route configuration objects
 *
 * @type {Array<Object>}
 * @property {string} path - URL path pattern
 * @property {string} name - Display name for breadcrumbs and navigation
 * @property {React.LazyExoticComponent} element - Lazy-loaded component
 * @property {boolean} [exact] - Whether to match path exactly
 *
 * @example
 * // Route renders when URL matches '/dashboard'
 * { path: '/dashboard', name: 'Dashboard', element: Dashboard }
 *
 * @example
 * // Route with exact match required
 * { path: '/base', name: 'Base', element: Cards, exact: true }
 */
export const routes = [
  { path: '/', exact: true, name: 'Home' },
  { path: '/dashboard', name: 'Dashboard', element: Dashboard },
  { path: '/viagens', name: 'Viagens', element: Viagens },
  { path: '/viagens/nova', name: 'Nova Viagem', element: ViagemForm },
  { path: '/viagens/:id/editar', name: 'Editar Viagem', element: ViagemForm },
  { path: '/veiculos', name: 'Veículos', element: Veiculos },
  { path: '/veiculos/novo', name: 'Novo Veículo', element: VeiculoForm },
  { path: '/veiculos/:id/editar', name: 'Editar Veículo', element: VeiculoForm },
]

export default routes
