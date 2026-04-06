import type { FurnitureItem } from "@/types/furniture"

// ---------- DESKS ----------
export const desks: FurnitureItem[] = [
  {
    id: "desk-standing",
    name: "Standing Desk",
    description: "Height-adjustable electric standing desk, 140x70 cm",
    price: 450_000,
    category: "desk",
    maxQuantity: 1,
  },
  {
    id: "desk-classic",
    name: "Classic Wood Desk",
    description: "Solid acacia wood desk with cable management, 120x60 cm",
    price: 350_000,
    category: "desk",
    maxQuantity: 1,
  },
  {
    id: "desk-lshaped",
    name: "L-Shaped Desk",
    description: "Spacious corner desk with built-in shelving, 160x140 cm",
    price: 550_000,
    category: "desk",
    maxQuantity: 1,
  },
]

// ---------- CHAIRS ----------
export const chairs: FurnitureItem[] = [
  {
    id: "chair-ergonomic",
    name: "Ergonomic Mesh Chair",
    description: "Breathable mesh back with lumbar support and adjustable arms",
    price: 300_000,
    category: "chair",
    maxQuantity: 1,
  },
  {
    id: "chair-executive",
    name: "Executive Leather Chair",
    description: "Premium PU leather with high back and tilt lock",
    price: 400_000,
    category: "chair",
    maxQuantity: 1,
  },
  {
    id: "chair-minimal",
    name: "Minimalist Stool",
    description: "Wooden saddle stool with height adjustment",
    price: 150_000,
    category: "chair",
    maxQuantity: 1,
  },
]

// ---------- ACCESSORIES ----------
export const accessories: FurnitureItem[] = [
  {
    id: "acc-monitor",
    name: '27" Monitor',
    description: "27-inch IPS display, 4K resolution, USB-C input",
    price: 250_000,
    category: "accessory",
    maxQuantity: 2,
  },
  {
    id: "acc-lamp",
    name: "Desk Lamp",
    description: "LED desk lamp with adjustable color temperature",
    price: 75_000,
    category: "accessory",
    maxQuantity: 1,
  },
  {
    id: "acc-plant",
    name: "Potted Plant",
    description: "Low-maintenance tropical desk plant in ceramic pot",
    price: 50_000,
    category: "accessory",
    maxQuantity: 2,
  },
  {
    id: "acc-keyboard",
    name: "Mechanical Keyboard",
    description: "Wireless mechanical keyboard with brown switches",
    price: 100_000,
    category: "accessory",
    maxQuantity: 1,
  },
  {
    id: "acc-headphones",
    name: "Headphone Stand",
    description: "Aluminum headphone hanger with cable holder",
    price: 60_000,
    category: "accessory",
    maxQuantity: 1,
  },
]

export const allItems: FurnitureItem[] = [...desks, ...chairs, ...accessories]
