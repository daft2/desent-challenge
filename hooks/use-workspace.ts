"use client"

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useReducer,
} from "react"
import type { FurnitureItem } from "@/types/furniture"
import type { WorkspaceState, WorkspaceAction } from "@/types/workspace"

const initialState: WorkspaceState = {
  desk: null,
  chair: null,
  accessories: [],
}

function workspaceReducer(
  state: WorkspaceState,
  action: WorkspaceAction
): WorkspaceState {
  switch (action.type) {
    case "SET_DESK":
      return { ...state, desk: action.item }
    case "SET_CHAIR":
      return { ...state, chair: action.item }
    case "ADD_ACCESSORY": {
      const count = state.accessories.filter(
        (a) => a.id === action.item.id
      ).length
      if (count >= action.item.maxQuantity) return state
      return { ...state, accessories: [...state.accessories, action.item] }
    }
    case "REMOVE_ACCESSORY": {
      const idx = state.accessories.findIndex((a) => a.id === action.itemId)
      if (idx === -1) return state
      const next = [...state.accessories]
      next.splice(idx, 1)
      return { ...state, accessories: next }
    }
    case "CLEAR_ALL":
      return initialState
  }
}

// ---------- Hook ----------
export function useWorkspace() {
  const [state, dispatch] = useReducer(workspaceReducer, initialState)

  const setDesk = useCallback(
    (item: FurnitureItem) => dispatch({ type: "SET_DESK", item }),
    []
  )
  const setChair = useCallback(
    (item: FurnitureItem) => dispatch({ type: "SET_CHAIR", item }),
    []
  )
  const addAccessory = useCallback(
    (item: FurnitureItem) => dispatch({ type: "ADD_ACCESSORY", item }),
    []
  )
  const removeAccessory = useCallback(
    (itemId: string) => dispatch({ type: "REMOVE_ACCESSORY", itemId }),
    []
  )
  const clearAll = useCallback(() => dispatch({ type: "CLEAR_ALL" }), [])

  const allSelectedItems = useMemo(() => {
    const items: FurnitureItem[] = []
    if (state.desk) items.push(state.desk)
    if (state.chair) items.push(state.chair)
    items.push(...state.accessories)
    return items
  }, [state.desk, state.chair, state.accessories])

  const totalPrice = useMemo(
    () => allSelectedItems.reduce((sum, item) => sum + item.price, 0),
    [allSelectedItems]
  )

  const itemCount = allSelectedItems.length

  const accessoryCount = useCallback(
    (itemId: string) => state.accessories.filter((a) => a.id === itemId).length,
    [state.accessories]
  )

  return {
    state,
    setDesk,
    setChair,
    addAccessory,
    removeAccessory,
    clearAll,
    allSelectedItems,
    totalPrice,
    itemCount,
    accessoryCount,
  }
}

// ---------- Context ----------
type WorkspaceContextValue = ReturnType<typeof useWorkspace>

const WorkspaceContext = createContext<WorkspaceContextValue | null>(null)

export const WorkspaceProvider = WorkspaceContext.Provider

export function useWorkspaceContext(): WorkspaceContextValue {
  const ctx = useContext(WorkspaceContext)
  if (!ctx) {
    throw new Error("useWorkspaceContext must be used within WorkspaceProvider")
  }
  return ctx
}
