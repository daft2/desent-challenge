export type Category = "desk" | "chair" | "accessory"

export type FurnitureItem = {
  id: string
  name: string
  description: string
  price: number // monthly IDR
  category: Category
  maxQuantity: number
}
