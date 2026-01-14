export type Macros = {
  protein: number
  carbs: number
  fat: number
  alcohol?: number
  fiber?: number
}

export function calculateFoodCalories(macros: Macros) {
  const proteinCalories = macros.protein * 4
  const carbCalories = macros.carbs * 4
  const fatCalories = macros.fat * 9
  const alcoholCalories = (macros.alcohol || 0) * 7
  const fiberCalories = (macros.fiber || 0) * 2

  const totalCalories =
    proteinCalories +
    carbCalories +
    fatCalories +
    alcoholCalories +
    fiberCalories

  return {
    proteinCalories,
    carbCalories,
    fatCalories,
    alcoholCalories,
    fiberCalories,
    totalCalories,
  }
}
