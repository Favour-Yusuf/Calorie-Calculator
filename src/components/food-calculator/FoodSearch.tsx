"use client"

import { useState } from "react"
import { searchFood } from "@/lib/foodApi"

export default function FoodSearch({ onSelect }: any) {
  const [query, setQuery] = useState("")
  const [results, setResults] = useState<any[]>([])
  const [loading, setLoading] = useState(false)

  const handleSearch = async () => {
    if (!query) return
    setLoading(true)
    const foods = await searchFood(query)
    setResults(foods)
    setLoading(false)
  }

  return (
    <div className="space-y-2">
      <input
        placeholder="Search food (e.g. rice, egg)"
        className="input"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleSearch()}
      />

      <button
        onClick={handleSearch}
        className="btn-secondary"
      >
        {loading ? "Searching..." : "Search"}
      </button>

      {results.length > 0 && (
        <div className="border rounded-xl divide-y overflow-hidden">
          {results.map((food, i) => (
            <button
              key={i}
              onClick={() => {
                onSelect(food)
                setResults([])
                setQuery(food.name)
              }}
              className="w-full text-left p-3 hover:bg-gray-100"
            >
              {food.name}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
