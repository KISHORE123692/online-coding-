import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { CodingProvider } from './context/CodingContext.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <CodingProvider>
      <App />
    </CodingProvider>
  </React.StrictMode>,
)
