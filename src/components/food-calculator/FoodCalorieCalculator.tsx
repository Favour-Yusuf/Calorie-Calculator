"use client"

import { useState } from "react"
import { calculateFoodCalories } from "@/lib/foodCalculations"
import MacroInput from "./MacroInput"
import MacroResult from "./MacroResult"

export default function FoodCalorieCalculator() {
  const [protein, setProtein] = useState(0)
  const [carbs, setCarbs] = useState(0)
  const [fat, setFat] = useState(0)

  const result = calculateFoodCalories({ protein, carbs, fat })

  return (
    <div className="bg-white rounded-3xl shadow-xl p-6 space-y-4">
      <h2 className="text-xl font-bold text-center">
        Food Calorie Calculator
      </h2>

      <MacroInput label="Protein" value={protein} onChange={setProtein} />
      <MacroInput label="Carbohydrates" value={carbs} onChange={setCarbs} />
      <MacroInput label="Fat" value={fat} onChange={setFat} />

      <MacroResult result={result} />
    </div>
  )
}
