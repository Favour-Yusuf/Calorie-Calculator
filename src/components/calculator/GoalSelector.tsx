export default function GoalSelector({
  goal,
  setGoal,
}: {
  goal: "lose" | "maintain" | "gain"
  setGoal: any
}) {
  return (
    <div className="grid grid-cols-3 gap-2">
      {["lose", "maintain", "gain"].map((g) => (
        <button
          key={g}
          onClick={() => setGoal(g as any)}
          className={`py-2 rounded-lg capitalize ${
            goal === g ? "bg-black text-white" : "bg-gray-200"
          }`}
        >
          {g}
        </button>
      ))}
    </div>
  )
}
