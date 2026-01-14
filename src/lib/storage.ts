const KEY = "calorie_result"

export function saveResult(data: any) {
  localStorage.setItem(KEY, JSON.stringify(data))
}

export function getResult() {
  if (typeof window === "undefined") return null
  const stored = localStorage.getItem(KEY)
  return stored ? JSON.parse(stored) : null
}
