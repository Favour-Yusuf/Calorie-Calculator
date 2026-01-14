type Props = {
  unit: "metric" | "imperial"
  setUnit: (u: "metric" | "imperial") => void
}

export default function UnitToggle({ unit, setUnit }: Props) {
  return (
    <div className="flex gap-2 bg-gray-100 p-1 rounded-xl">
      <button
        onClick={() => setUnit("metric")}
        className={`flex-1 py-2 rounded-lg ${
          unit === "metric" ? "bg-black text-white" : ""
        }`}
      >
        Metric
      </button>
      <button
        onClick={() => setUnit("imperial")}
        className={`flex-1 py-2 rounded-lg ${
          unit === "imperial" ? "bg-black text-white" : ""
        }`}
      >
        Imperial
      </button>
    </div>
  )
}
