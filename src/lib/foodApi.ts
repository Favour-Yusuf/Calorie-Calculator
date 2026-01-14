export async function searchFood(query: string) {
  if (!query) return []

  // Example using OpenFoodFacts (free)
  const res = await fetch(
    `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${query}&search_simple=1&action=process&json=1`
  )

  const data = await res.json()

 return data.products
  .filter((item: any) => item.product_name)
  .slice(0, 5)
  .map((item: any) => ({
    name: item.product_name,
    protein: item.nutriments?.proteins_100g ?? 0,
    carbs: item.nutriments?.carbohydrates_100g ?? 0,
    fat: item.nutriments?.fat_100g ?? 0,
  }))

}
