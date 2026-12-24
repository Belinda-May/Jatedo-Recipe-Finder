import MealCard from '../components/MealCard'
import useFavorites from '../hooks/useFavorites'

function Favorites() {
  const { favorites, isFavorite, toggleFavorite } = useFavorites()

  return (
    <main className="page">
      <section className="hero">
        <h1>
          Your <span>favorites</span>
        </h1>
        <p>
          {favorites.length === 0
            ? 'Nothing saved yet. Tap the heart on any recipe.'
            : `${favorites.length} saved recipe${favorites.length === 1 ? '' : 's'}`}
        </p>
      </section>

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
    </main>
  )
}

export default Favorites