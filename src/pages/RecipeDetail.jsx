import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import useFavorites from '../hooks/useFavorites'

function RecipeDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [meal, setMeal] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const { isFavorite, toggleFavorite } = useFavorites()

  useEffect(() => {
    setLoading(true)
    setError(null)

    fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
      .then((res) => {
        if (!res.ok) throw new Error('Request failed')
        return res.json()
      })
      .then((data) => setMeal(data.meals ? data.meals[0] : null))
      .catch(() => setError('Something went wrong. Please try again.'))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <p>Loading...</p>
  if (error) return <p className="error">{error}</p>
  if (!meal) return <p>Recipe not found.</p>

  return (
    <div className="app">
      <button onClick={() => navigate(-1)}>← Back</button>
      <h1>{meal.strMeal}</h1>
      <button onClick={() => toggleFavorite(meal)}>
        {isFavorite(meal.idMeal) ? '♥ Saved' : '♡ Save to favorites'}
      </button>
      <img src={meal.strMealThumb} alt={meal.strMeal} className="detail-img" />
      <p>{meal.strCategory} · {meal.strArea}</p>
      <p>{meal.strInstructions}</p>
    </div>
  )
}

export default RecipeDetail