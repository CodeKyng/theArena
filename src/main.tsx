import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { ThemeProvider } from './app/theme'
import './styles/index.css'
import './styles/App.css'
import './styles/theme.css'
import './styles/dark-mode.css'
import './styles/text-palette.css'
import './styles/theme-transition.css'
import './styles/dashboard-dark.css'
import './styles/omega-dark.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <App />
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>,
)
