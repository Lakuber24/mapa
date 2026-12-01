import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css'
import { MapsApp } from './MapsApp'
import './styles.css'

import mapboxgl from 'mapbox-gl'
import { MAPBOX_TOKEN } from './config'

mapboxgl.accessToken = MAPBOX_TOKEN

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MapsApp />
  </StrictMode>,
)
