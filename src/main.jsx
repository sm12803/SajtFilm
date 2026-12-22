import * as React from 'react'
import { createRoot } from 'react-dom/client'
import { IconProvider } from './components/UI'
import './index.css'
import { BrowserRouter } from 'react-router-dom'
import FilmRoutes from './components/FilmRoutes'

// The CDN fallback must share the application's React instance.
globalThis.__TRECA_SMENA_REACT__ = React
createRoot(document.getElementById('root')).render(
  <React.StrictMode><BrowserRouter><IconProvider><FilmRoutes /></IconProvider></BrowserRouter></React.StrictMode>,
)
