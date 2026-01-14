"use client"

import { useState, useEffect } from "react"
import { calculateBMR, calculateCalories } from "@/lib/calculations"
import { saveResult, getResult } from "@/lib/storage"
import UnitToggle from "./UnitToggle"
import GoalSelector from "./GoalSelector"
import CalculatorResult from "./CalculatorResult"

export default function CalorieCalculator() {
  const [unit, setUnit] = useState<"metric" | "imperial">("metric")
  const [gender, setGender] = useState<"male" | "female">("male")
  const [goal, setGoal] = useState<"lose" | "maintain" | "gain">("maintain")
  const [activity, setActivity] = useState(1.55)

  const [age, setAge] = useState("")
  const [height, setHeight] = useState("")
  const [weight, setWeight] = useState("")
  const [calories, setCalories] = useState<number | null>(null)

  useEffect(() => {
    const saved = getResult()
    if (saved) setCalories(saved.calories)
  }, [])

  const handleCalculate = () => {
    let w = Number(weight)
    let h = Number(height)

    if (unit === "imperial") {
      w = w * 0.453592
      h = h * 2.54
    }

    const bmr = calculateBMR(gender, w, h, Number(age))
    const result = Math.round(calculateCalories(bmr, activity, goal))

    setCalories(result)
    saveResult({ calories: result })
  }

  return (
    <div className="bg-white rounded-3xl shadow-xl p-6 space-y-4">
      <UnitToggle unit={unit} setUnit={setUnit} />
      <GoalSelector goal={goal} setGoal={setGoal} />

      <input placeholder="Age" className="input" onChange={e => setAge(e.target.value)} />
      <input placeholder={`Height (${unit === "metric" ? "cm" : "ft"})`} className="input" onChange={e => setHeight(e.target.value)} />
      <input placeholder={`Weight (${unit === "metric" ? "kg" : "lb"})`} className="input" onChange={e => setWeight(e.target.value)} />

      <button onClick={handleCalculate} className="w-full bg-black text-white py-3 rounded-xl">
        Calculate
      </button>

      {calories && <CalculatorResult calories={calories} />}
    </div>
  )
}
