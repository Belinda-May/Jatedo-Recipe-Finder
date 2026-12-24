import { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import MealCard from '../components/MealCard'
import useFavorites from '../hooks/useFavorites'

function Home() {
  const [searchParams, setSearchParams] = useSearchParams()
  const searchTerm = searchParams.get('q') || ''

  const [query, setQuery] = useState(searchTerm)
  const [meals, setMeals] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const { isFavorite, toggleFavorite, favorites } = useFavorites()

  useEffect(() => {
    if (!searchTerm) return

    setLoading(true)
    setError(null)

    fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(searchTerm)}`
    )
      .then((res) => {
        if (!res.ok) throw new Error('Request failed')
        return res.json()
      })
      .then((data) => setMeals(data.meals || []))
      .catch(() => setError('Something went wrong. Please try again.'))
      .finally(() => setLoading(false))
  }, [searchTerm])

  const handleSearch = () => {
    const trimmed = query.trim()
    if (trimmed) setSearchParams({ q: trimmed })
  }

  return (
    <div className="app">
      <h1>Recipe Finder</h1>
      <Link to="/favorites">♥ Favorites ({favorites.length})</Link>

      <div className="search">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
          placeholder="Search for a meal..."
        />
        <button onClick={handleSearch}>Search</button>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && searchTerm && meals.length === 0 && (
        <p>No recipes found.</p>
      )}

      <div className="grid">
        {meals.map((meal) => (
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

export default Home