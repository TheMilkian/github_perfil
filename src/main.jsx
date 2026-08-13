import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import {PI,GTM_BR} from './teste'
import nomes from './nomes'

import './global.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {GTM_BR}
    {nomes}
    {PI}
    <App />
  </StrictMode>,
)
