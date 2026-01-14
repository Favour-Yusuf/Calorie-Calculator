type Props = {
  label: string
  value: number
  onChange: (v: number) => void
  unit?: string
}

export default function MacroInput({ label, value, onChange, unit = "g" }: Props) {
  return (
    <div className="flex items-center justify-between gap-4">
      <label className="text-sm font-medium">{label}</label>
      <div className="flex items-center gap-2">
        <input
          type="number"
          min={0}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-24 p-2 border rounded-lg text-right"
        />
        <span className="text-gray-400 text-sm">{unit}</span>
      </div>
    </div>
  )
}
