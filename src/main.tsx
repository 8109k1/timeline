import React from 'react'
import { createRoot } from 'react-dom/client'
import './styles/globals.css'
import App from './storybook/App'

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
