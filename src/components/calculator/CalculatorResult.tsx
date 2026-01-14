import { motion } from "framer-motion"

export default function CalculatorResult({ calories }: { calories: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mt-6 text-center"
    >
      <p className="text-gray-400 text-sm">Daily Calories</p>
      <p className="text-4xl font-bold">{calories} kcal</p>

      <button className="mt-4 w-full bg-green-600 text-white py-3 rounded-xl">
        Get My 7-Day Meal Plan →
      </button>
    </motion.div>
  )
}
