import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import App from './App.jsx'
import CharacterDetail from './CharacterDetail.jsx' 
import './index.css'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        {/* Cuando la ruta es la raíz (/), muestra la Grilla de App */}
        <Route path="/" element={<App />} />
        
        {/* Cuando la ruta es /character/2, muestra el Detalle */}
        <Route path="/character/:id" element={<CharacterDetail />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)