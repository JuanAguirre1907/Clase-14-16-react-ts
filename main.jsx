import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'
import TresEnLinea from './TresEnLinea.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <TresEnLinea />
  </StrictMode>,
)
