import { Routes, Route, Link, NavLink } from 'react-router-dom'
import Home from './pages/Home'
import RecipeDetail from './pages/RecipeDetail'
import Favorites from './pages/Favorites'

function App() {
  return (
    <>
      <header className="navbar">
        <Link to="/" className="brand">
          🍳 <span>Jatedo</span>
          <small className="brand-sub">Recipe Finder</small>
        </Link>
        <NavLink to="/favorites" className="nav-link">
          ♥ Favorites
        </NavLink>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/recipe/:id" element={<RecipeDetail />} />
        <Route path="/favorites" element={<Favorites />} />
      </Routes>

      <footer className="footer">
        Made by Jatedo · Recipes from TheMealDB
      </footer>
    </>
  )
}

export default App