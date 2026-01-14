type Props = {
  protein: number
  carbs: number
  fat: number
}

export default function MacroBars({ protein, carbs, fat }: Props) {
  const total = protein + carbs + fat || 1

  const p = (protein / total) * 100
  const c = (carbs / total) * 100
  const f = (fat / total) * 100

  return (
    <div className="space-y-2">
      <Bar label="Protein" value={p} color="bg-blue-500" />
      <Bar label="Carbs" value={c} color="bg-green-500" />
      <Bar label="Fat" value={f} color="bg-yellow-500" />
    </div>
  )
}

function Bar({ label, value, color }: any) {
  return (
    <div>
      <div className="flex justify-between text-xs mb-1">
        <span>{label}</span>
        <span>{value.toFixed(0)}%</span>
      </div>
      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
        <div
          className={`${color} h-full`}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  )
}
