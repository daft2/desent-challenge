import type { FurnitureItem } from "./furniture"

export type WorkspaceState = {
  desk: FurnitureItem | null
  chair: FurnitureItem | null
  accessories: FurnitureItem[]
}

export type WorkspaceAction =
  | { type: "SET_DESK"; item: FurnitureItem }
  | { type: "SET_CHAIR"; item: FurnitureItem }
  | { type: "ADD_ACCESSORY"; item: FurnitureItem }
  | { type: "REMOVE_ACCESSORY"; itemId: string }
  | { type: "CLEAR_ALL" }
