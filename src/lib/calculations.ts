export type Gender = "male" | "female"

export function calculateBMR(
  gender: Gender,
  weightKg: number,
  heightCm: number,
  age: number
) {
  return gender === "male"
    ? 10 * weightKg + 6.25 * heightCm - 5 * age + 5
    : 10 * weightKg + 6.25 * heightCm - 5 * age - 161
}

export function calculateCalories(
  bmr: number,
  activity: number,
  goal: "lose" | "maintain" | "gain"
) {
  const maintenance = bmr * activity

  if (goal === "lose") return maintenance - 500
  if (goal === "gain") return maintenance + 300
  return maintenance
}
