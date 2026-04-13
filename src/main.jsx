import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import  ToastProvider  from './contexts/ToastContext.jsx'
import  TodosProvider  from './contexts/TodosContext.jsx'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <TodosProvider>
      <ToastProvider>
        <App />
      </ToastProvider>
    </TodosProvider>
  </StrictMode>,
)
