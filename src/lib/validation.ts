export function validateInputs(values: Record<string, any>) {
  for (const key in values) {
    if (!values[key]) {
      return `${key} is required`
    }
  }
  return null
}
