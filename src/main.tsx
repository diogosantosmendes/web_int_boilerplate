import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { appConfig } from './config'
import 'bootstrap/dist/css/bootstrap.min.css'
import './styles/global.css'
import App from './app/App'

document.title = appConfig.name

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
