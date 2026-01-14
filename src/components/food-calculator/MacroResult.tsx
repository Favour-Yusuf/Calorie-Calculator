import { motion } from "framer-motion"

export default function MacroResult({ result }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="border-t pt-4 mt-4 space-y-2"
    >
      <div className="flex justify-between">
        <span>Protein Calories</span>
        <span>{result.proteinCalories} kcal</span>
      </div>

      <div className="flex justify-between">
        <span>Carb Calories</span>
        <span>{result.carbCalories} kcal</span>
      </div>

      <div className="flex justify-between">
        <span>Fat Calories</span>
        <span>{result.fatCalories} kcal</span>
      </div>

      <div className="flex justify-between font-bold text-lg border-t pt-2 mt-2">
        <span>Total</span>
        <span>{result.totalCalories} kcal</span>
      </div>
    </motion.div>
  )
}
