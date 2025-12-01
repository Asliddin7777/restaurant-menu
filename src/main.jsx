import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { RestaurantProvider } from './context/RestaurantContext'
import './styles.css'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RestaurantProvider>
      <App />
    </RestaurantProvider>
  </React.StrictMode>
)
