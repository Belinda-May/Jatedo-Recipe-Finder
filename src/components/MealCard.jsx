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
      <Link to={`/recipe/${meal.idMeal}`} className="card-link">
        <div className="card-img">
          <img src={meal.strMealThumb} alt={meal.strMeal} loading="lazy" />
        </div>
        <div className="card-body">
          <h3>{meal.strMeal}</h3>
          <div className="tags">
            <span className="tag">{meal.strCategory}</span>
            <span className="tag tag-area">{meal.strArea}</span>
          </div>
        </div>
      </Link>
    </div>
  )
}

export default MealCard