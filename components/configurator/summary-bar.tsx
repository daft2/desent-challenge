"use client"

import { useWorkspaceContext } from "@/hooks/use-workspace"
import { formatTotal } from "@/lib/format"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function SummaryBar({ onOpenCheckout }: { onOpenCheckout: () => void }) {
  const { itemCount, totalPrice } = useWorkspaceContext()

  return (
    <div
      className={cn(
        "fixed bottom-0 left-0 right-0 z-40 border-t bg-background/80 backdrop-blur-md transition-all duration-300",
        itemCount > 0
          ? "translate-y-0 opacity-100"
          : "translate-y-full opacity-0"
      )}
    >
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3">
        <div className="flex items-center gap-4">
          <span className="text-sm text-muted-foreground">
            {itemCount} {itemCount === 1 ? "item" : "items"}
          </span>
          <span className="font-heading text-lg font-semibold">
            {formatTotal(totalPrice)}/mo
          </span>
        </div>
        <Button onClick={onOpenCheckout} disabled={itemCount === 0}>
          Review & Rent
        </Button>
      </div>
    </div>
  )
}
