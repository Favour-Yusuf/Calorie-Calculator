import CalorieCalculator from "@/components/calculator/CalorieCalculator"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-900 to-black flex items-center justify-center px-4">
      <section className="w-full max-w-md">
        <header className="text-center text-white mb-8">
          <h1 className="text-3xl font-bold">
            Daily Calorie Calculator
          </h1>
          <p className="text-gray-400 mt-2">
            Calculate calories for fat loss, maintenance, or muscle gain
          </p>
        </header>

        <CalorieCalculator />

        <footer className="text-center text-gray-500 text-xs mt-8">
          Built for consistency, not perfection.
        </footer>
      </section>
    </main>
  )
}
