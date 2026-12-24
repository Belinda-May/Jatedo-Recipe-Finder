import { Link } from 'react-router-dom'

function MealCard({ meal, isFavorite, onToggleFavorite }) {
  return (
    <div className="card">
      <button
        className="fav-btn"
        onClick={() => onToggleFavorite(meal)}
        aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
      >
        {isFavorite ? '♥' : '♡'}
      </button>
      <Link to={`/recipe/${meal.idMeal}`}>
        <img src={meal.strMealThumb} alt={meal.strMeal} />
        <h3>{meal.strMeal}</h3>
        <p>{meal.strCategory} · {meal.strArea}</p>
      </Link>
    </div>
  )
}

export default MealCard