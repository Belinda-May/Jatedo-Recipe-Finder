import { useState, useEffect } from 'react'

const KEY = 'recipe-favorites'

function useFavorites() {
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem(KEY)
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(favorites))
  }, [favorites])

  const isFavorite = (id) => favorites.some((m) => m.idMeal === id)

  const toggleFavorite = (meal) => {
    setFavorites((prev) =>
      prev.some((m) => m.idMeal === meal.idMeal)
        ? prev.filter((m) => m.idMeal !== meal.idMeal)
        : [
            ...prev,
            {
              idMeal: meal.idMeal,
              strMeal: meal.strMeal,
              strMealThumb: meal.strMealThumb,
              strCategory: meal.strCategory,
              strArea: meal.strArea,
            },
          ]
    )
  }

  return { favorites, isFavorite, toggleFavorite }
}

export default useFavorites