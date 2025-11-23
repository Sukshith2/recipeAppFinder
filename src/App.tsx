
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useContext } from 'react'
import { ThemesContext } from './context/ThemesContext'
import { FavoritesContext } from './context/FavoriteContext'
import Home from './pages/Home'
import { Link, Route, Routes } from 'react-router-dom'
import Favorites from './pages/Favorites'
import ReciptDetails from './pages/ReciptDetails'

function App() {
 
const {themes, toggleThemes} = useContext(ThemesContext);
const {favorites} = useContext(FavoritesContext);


 return (
    <div className={themes} style={{ minHeight: "100vh", padding: "20px" }}>
       <header style={{ 
          display: "flex", 
          justifyContent: "end", 
          marginBottom: "20px",
          alignItems: "center",

        }}>
          <nav style={{ display: "flex", gap: "20px" }}>
            <Link to="/"> Home</Link>
             <Link to="/favorites">Favorites ({favorites.length})</Link>
          </nav>
           <button onClick={toggleThemes}>Toggle Themes</button>
      </header> 

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/favorites" element={< Favorites />} />
        <Route path="/meal/:id" element={<ReciptDetails />} />
        </Routes> 
    </div>
  )
}

export default App
