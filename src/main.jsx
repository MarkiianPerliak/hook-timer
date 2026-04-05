import { StrictMode } from 'react'

import './index.css'
import {App} from './App.jsx'
import { createRoot } from 'react-dom/client'
// import LanguageProvider from './Contexts/Language.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <LanguageProvider> */}
      <App />
    {/* </LanguageProvider> */}
  </StrictMode>,
)
