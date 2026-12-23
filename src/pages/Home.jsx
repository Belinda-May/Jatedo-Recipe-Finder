import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

function Home() {
  const [query, setQuery] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [meals, setMeals] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!searchTerm) return
 
    setLoading(true)
    setError(null)

    fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${searchTerm}`)
      .then((res) => {
        if (!res.ok) throw new Error('Request failed')
        return res.json()
      })
      .then((data) => setMeals(data.meals || []))
      .catch(() => setError('Something went wrong. Please try again.'))
      .finally(() => setLoading(false))
  }, [searchTerm])

  return (
    <div className="app">
      <h1>Recipe Finder</h1>

      <div className="search">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for a meal..."
        />
        <button onClick={() => setSearchTerm(query)}>Search</button>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && searchTerm && meals.length === 0 && (
        <p>No recipes found.</p>
      )}

      <div className="grid">
        {meals.map((meal) => (
          <Link to={`/recipe/${meal.idMeal}`} className="card" key={meal.idMeal}>
            <img src={meal.strMealThumb} alt={meal.strMeal} />
            <h3>{meal.strMeal}</h3>
            <p>{meal.strCategory} · {meal.strArea}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default Home