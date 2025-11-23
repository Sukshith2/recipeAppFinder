import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { ThemesProvider } from './context/ThemesContext.tsx'
import { FavoritesProvider } from './context/FavoriteContext.tsx'
import { BrowserRouter } from 'react-router-dom'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <ThemesProvider>
    <FavoritesProvider>
       <App />
    </FavoritesProvider>
     </ThemesProvider>
    </BrowserRouter>
  </StrictMode>,
)
