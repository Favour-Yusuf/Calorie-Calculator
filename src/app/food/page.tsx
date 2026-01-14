import FoodCalculator from "@/components/food-calculator/FoodCalculator"
import MealLog from "@/components/food-calculator/MealLog"

export default function FoodPage() {
  return (
    <main className="min-h-screen bg-gray-100 px-4 py-8 space-y-6 max-w-md mx-auto">
      <FoodCalculator />
      <MealLog />
    </main>
  )
}
