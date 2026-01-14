"use client"

import { useState } from "react"
import { calculateFoodCalories } from "@/lib/foodCalculations"
import { saveMeal } from "@/lib/mealStorage"
import MacroBars from "./MacroBars"
import FoodSearch from "./FoodSearch"

export default function FoodCalculator() {
  const [protein, setProtein] = useState(0)
  const [carbs, setCarbs] = useState(0)
  const [fat, setFat] = useState(0)
  const [foodName, setFoodName] = useState("")


  const result = calculateFoodCalories({ protein, carbs, fat })

  const handleSave = () => {
  if (!foodName || result.totalCalories === 0) return

  saveMeal({
    name: foodName,
    protein,
    carbs,
    fat,
    calories: result.totalCalories,
    date: new Date().toISOString(),
  })

  // reset form (important UX win)
  setFoodName("")
  setProtein(0)
  setCarbs(0)
  setFat(0)
}


  return (
    <div className="card">
      <h2 className="title">Food Calories</h2>

     <FoodSearch
  onSelect={(food: any) => {
    setFoodName(food.name)
    setProtein(food.protein)
    setCarbs(food.carbs)
    setFat(food.fat)
  }}
/>

      <input
  className="input"
  placeholder="Food name (e.g. Jollof rice)"
  value={foodName}
  onChange={(e) => setFoodName(e.target.value)}
/>


      <input className="input" placeholder="Protein (g)" type="number" onChange={e => setProtein(+e.target.value)} />
      <input className="input" placeholder="Carbs (g)" type="number" onChange={e => setCarbs(+e.target.value)} />
      <input className="input" placeholder="Fat (g)" type="number" onChange={e => setFat(+e.target.value)} />

      <MacroBars protein={protein * 4} carbs={carbs * 4} fat={fat * 9} />

      <div className="text-center text-2xl font-bold">
        {result.totalCalories} kcal
      </div>

     <button
  onClick={handleSave}
  disabled={!foodName || result.totalCalories === 0}
  className={`w-full py-3 rounded-xl font-semibold transition
    ${
      !foodName || result.totalCalories === 0
        ? "bg-gray-300 text-gray-500"
        : "bg-black text-white active:scale-95"
    }`}
>
  Save Meal
</button>

    </div>
  )
}
