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

  if (loading) return <div className="spinner" />
  if (error) return <p className="status error">{error}</p>
  if (!meal) return <p className="status">Recipe not found.</p>

  const ingredients = []
  for (let i = 1; i <= 20; i++) {
    const name = meal[`strIngredient${i}`]
    const measure = meal[`strMeasure${i}`]
    if (name && name.trim()) ingredients.push({ name, measure })
  }

  const steps = (meal.strInstructions || '')
    .split(/\r?\n/)
    .filter((line) => line.trim())

  const saved = isFavorite(meal.idMeal)

  return (
    <main className="page">
      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div className="detail">
        <img src={meal.strMealThumb} alt={meal.strMeal} className="detail-img" />

        <div>
          <h1>{meal.strMeal}</h1>
          <div className="tags">
            <span className="tag">{meal.strCategory}</span>
            <span className="tag tag-area">{meal.strArea}</span>
          </div>
          <button
            className={`save-btn ${saved ? 'saved' : ''}`}
            onClick={() => toggleFavorite(meal)}
          >
            {saved ? '♥ Saved' : '♡ Save to favorites'}
          </button>
        </div>
      </div>

      <section className="section">
        <h2>Ingredients</h2>
        <ul className="ingredients">
          {ingredients.map((item) => (
            <li key={item.name}>
              <span>{item.name}</span>
              <span className="measure">{item.measure}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section steps">
        <h2>Instructions</h2>
        {steps.map((line, i) => (
          <p key={i}>{line}</p>
        ))}
      </section>
    </main>
  )
}

export default RecipeDetail