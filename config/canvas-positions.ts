export type PositionConfig = {
  top: string
  left: string
  width: string
}

/**
 * Fixed positions for every item on the canvas.
 * Canvas is a 16:10 aspect-ratio container; values are percentages.
 */
export const ITEM_POSITIONS: Record<string, PositionConfig> = {
  // Desks — anchored at center
  "desk-standing": { top: "25%", left: "12%", width: "70%" },
  "desk-classic": { top: "25%", left: "12%", width: "70%" },
  "desk-lshaped": { top: "25%", left: "12%", width: "70%" },

  // Chairs — in front of desk
  "chair-ergonomic": { top: "55%", left: "36%", width: "20%" },
  "chair-executive": { top: "55%", left: "36%", width: "20%" },
  "chair-minimal": { top: "55%", left: "38%", width: "16%" },

  // Accessories — resting ON the desk surface
  "acc-monitor-1": { top: "25%", left: "38%", width: "16%" },
  "acc-monitor-2": { top: "25%", left: "53%", width: "16%" },
  "acc-keyboard": { top: "45%", left: "38%", width: "16%" },
  "acc-lamp": { top: "32%", left: "20%", width: "8%" },
  "acc-plant-1": { top: "40%", left: "72%", width: "5%" },
  "acc-plant-2": { top: "35%", left: "72%", width: "8%" },
  "acc-headphones": { top: "40%", left: "66%", width: "4%" },
}

/** Vertical lift when monitor stand is active */
export const MONITOR_LIFT = "-16px"
