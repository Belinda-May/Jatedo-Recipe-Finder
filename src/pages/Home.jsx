import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import MealCard from '../components/MealCard'
import useFavorites from '../hooks/useFavorites'

function Home() {
  const [searchParams, setSearchParams] = useSearchParams()
  const searchTerm = searchParams.get('q') || ''

  const [query, setQuery] = useState(searchTerm)
  const [meals, setMeals] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const { isFavorite, toggleFavorite } = useFavorites()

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
    <main className="page">
      <section className="hero">
        <h1>
  Welcome to <span>Jatedo</span>
</h1>
        <h2>
          Find your next <span>favorite meal</span>
        </h2>
        <p>Search thousands of recipes, save the ones you love.</p>

        <div className="search">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            placeholder="Try chicken, pasta, curry..."
          />
          <button onClick={handleSearch}>Search</button>
        </div>
      </section>

      {loading && <div className="spinner" />}
      {error && <p className="status error">{error}</p>}
      {!searchTerm && !loading && (
        <p className="status">Type something above to get started.</p>
      )}
      {!loading && !error && searchTerm && meals.length === 0 && (
        <p className="status">No recipes found for "{searchTerm}".</p>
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
    </main>
  )
}

export default Home