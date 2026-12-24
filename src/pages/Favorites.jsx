import { Link } from 'react-router-dom'
import MealCard from '../components/MealCard'
import useFavorites from '../hooks/useFavorites'

function Favorites() {
  const { favorites, isFavorite, toggleFavorite } = useFavorites()

  return (
    <div className="app">
      <Link to="/">← Back to search</Link>
      <h1>Your Favorites</h1>

      {favorites.length === 0 && <p>No favorites yet. Go find some recipes!</p>}

      <div className="grid">
        {favorites.map((meal) => (
          <MealCard
            key={meal.idMeal}
            meal={meal}
            isFavorite={isFavorite(meal.idMeal)}
            onToggleFavorite={toggleFavorite}
          />
        ))}
      </div>
    </div>
  )
}

export default Favorites