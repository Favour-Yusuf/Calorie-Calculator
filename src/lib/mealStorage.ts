const KEY = "meals"

export function getMeals() {
  if (typeof window === "undefined") return []
  return JSON.parse(localStorage.getItem(KEY) || "[]")
}

export function saveMeal(meal: any) {
  const meals = getMeals()
  localStorage.setItem(KEY, JSON.stringify([...meals, meal]))
}

export function clearMeals() {
  localStorage.removeItem(KEY)
}
