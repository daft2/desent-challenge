"use client"

import { useWorkspaceContext } from "@/hooks/use-workspace"
import { furnitureComponents } from "@/components/furniture"
import { ITEM_POSITIONS, MONITOR_LIFT } from "@/config/canvas-positions"
import type { PositionConfig } from "@/config/canvas-positions"
import { cn } from "@/lib/utils"

type SlotProps = {
  id: string
  visible: boolean
  position: PositionConfig
  lift?: boolean
  className?: string
}

function Slot({ id, visible, position, lift, className }: SlotProps) {
  const Component = furnitureComponents[id.replace(/-\d+$/, "")]
  if (!Component) return null

  return (
    <div
      className={cn(
        "absolute transition-all duration-300 ease-out",
        className
      )}
      style={{
        top: position.top,
        left: position.left,
        width: position.width,
        opacity: visible ? 1 : 0,
        pointerEvents: visible ? "auto" : "none",
        transform: lift ? `translateY(${MONITOR_LIFT})` : "translateY(0)",
      }}
    >
      <Component className="h-auto w-full" />
    </div>
  )
}

export function WorkspaceCanvas() {
  const { state } = useWorkspaceContext()
  const { desk, chair, accessories } = state

  const monitorCount = accessories.filter((a) => a.id === "acc-monitor").length
  const lampCount = accessories.filter((a) => a.id === "acc-lamp").length
  const plantCount = accessories.filter((a) => a.id === "acc-plant").length
  const keyboardCount = accessories.filter(
    (a) => a.id === "acc-keyboard"
  ).length
  const headphoneCount = accessories.filter(
    (a) => a.id === "acc-headphones"
  ).length

  const isEmpty = !desk && !chair && accessories.length === 0

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border bg-gradient-to-b from-muted/30 to-muted/60">
      {/* Wall / floor line */}
      <div className="absolute bottom-[30%] left-0 right-0 h-px bg-border/50" />
      {/* Floor gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-[30%] bg-gradient-to-b from-transparent to-muted/40" />

      {/* Empty state */}
      {isEmpty && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 text-muted-foreground">
          <div className="rounded-xl border-2 border-dashed border-muted-foreground/30 px-8 py-6 text-center">
            <p className="text-lg font-medium">Start building your workspace</p>
            <p className="mt-1 text-sm opacity-70">
              Pick a desk from the sidebar to get started
            </p>
          </div>
        </div>
      )}

      {/* === ALL SLOTS — always rendered, toggled by opacity === */}

      {/* Lamp — back left on desk */}
      <Slot
        id="acc-lamp"
        visible={lampCount >= 1}
        position={ITEM_POSITIONS["acc-lamp"]}
      />

      {/* Monitors */}
      <Slot
        id="acc-monitor-1"
        visible={monitorCount >= 1}
        position={ITEM_POSITIONS["acc-monitor-1"]}
      />
      <Slot
        id="acc-monitor-2"
        visible={monitorCount >= 2}
        position={ITEM_POSITIONS["acc-monitor-2"]}
      />

      {/* Headphone stand — desk right */}
      <Slot
        id="acc-headphones"
        visible={headphoneCount >= 1}
        position={ITEM_POSITIONS["acc-headphones"]}
      />

      {/* Plants — one on desk, one on floor */}
      <Slot
        id="acc-plant-1"
        visible={plantCount >= 1}
        position={ITEM_POSITIONS["acc-plant-1"]}
      />
      <Slot
        id="acc-plant-2"
        visible={plantCount >= 2}
        position={ITEM_POSITIONS["acc-plant-2"]}
      />

      {/* Keyboard — on desk front */}
      <Slot
        id="acc-keyboard"
        visible={keyboardCount >= 1}
        position={ITEM_POSITIONS["acc-keyboard"]}
      />

      {/* Desks — only the selected one is visible */}
      <Slot
        id="desk-standing"
        visible={desk?.id === "desk-standing"}
        position={ITEM_POSITIONS["desk-standing"]}
      />
      <Slot
        id="desk-classic"
        visible={desk?.id === "desk-classic"}
        position={ITEM_POSITIONS["desk-classic"]}
      />
      <Slot
        id="desk-lshaped"
        visible={desk?.id === "desk-lshaped"}
        position={ITEM_POSITIONS["desk-lshaped"]}
      />

      {/* Chairs — only the selected one is visible */}
      <Slot
        id="chair-ergonomic"
        visible={chair?.id === "chair-ergonomic"}
        position={ITEM_POSITIONS["chair-ergonomic"]}
      />
      <Slot
        id="chair-executive"
        visible={chair?.id === "chair-executive"}
        position={ITEM_POSITIONS["chair-executive"]}
      />
      <Slot
        id="chair-minimal"
        visible={chair?.id === "chair-minimal"}
        position={ITEM_POSITIONS["chair-minimal"]}
      />
    </div>
  )
}
