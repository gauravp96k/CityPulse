import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import "leaflet/dist/leaflet.css";

import { AuthProvider } from './context/AuthContent.jsx'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
   <AuthProvider>
    <App />
  </AuthProvider>,
)
