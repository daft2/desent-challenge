export function formatPrice(price: number): string {
  return `IDR ${(price / 1000).toFixed(0)}K`
}

export function formatTotal(price: number): string {
  if (price >= 1_000_000) {
    return `IDR ${(price / 1_000_000).toFixed(1)}M`
  }
  return `IDR ${(price / 1000).toFixed(0)}K`
}
