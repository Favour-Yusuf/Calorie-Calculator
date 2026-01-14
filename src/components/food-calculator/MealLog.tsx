"use client"

import { useEffect, useState } from "react"
import { getMeals } from "@/lib/mealStorage"

export default function MealLog() {
  const [meals, setMeals] = useState<any[]>([])

  useEffect(() => {
    setMeals(getMeals())
  }, [])

  const totalCalories = meals.reduce((a, m) => a + m.calories, 0)

  return (
    <div className="card">
      <h2 className="title">Meal Log</h2>

      <div className="space-y-2">
        {meals.map((meal, i) => (
  <div key={i} className="flex justify-between text-sm">
    <div>
      <p className="font-medium">{meal.name}</p>
      <p className="text-xs text-gray-400">
        P {meal.protein}g • C {meal.carbs}g • F {meal.fat}g
      </p>
    </div>
    <span className="font-semibold">
      {meal.calories} kcal
    </span>
  </div>
))}

      </div>

      <div className="border-t pt-3 mt-3 flex justify-between font-bold">
        <span>Total</span>
        <span>{totalCalories} kcal</span>
      </div>
    </div>
  )
}
