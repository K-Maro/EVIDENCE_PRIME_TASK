import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import CistercianNumeralGenerator from './CistercianNumeralGenerator'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <CistercianNumeralGenerator />
  </StrictMode>,
)
