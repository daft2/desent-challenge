"use client"

import { formatPrice } from "@/lib/format"
import { furnitureComponents } from "@/components/furniture"
import { cn } from "@/lib/utils"

type CheckoutItemProps = {
  id: string
  name: string
  price: number
  onRemove?: () => void
}

export function CheckoutItem({ id, name, price, onRemove }: CheckoutItemProps) {
  const SVGComponent = furnitureComponents[id]

  return (
    <div className="flex items-center gap-3">
      <div
        className={cn(
          "flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-muted text-foreground/60"
        )}
      >
        {SVGComponent && <SVGComponent className="h-7 w-7" />}
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium">{name}</p>
        <p className="text-xs text-muted-foreground">{formatPrice(price)}/mo</p>
      </div>
      {onRemove && (
        <button
          onClick={onRemove}
          className="shrink-0 rounded-md p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <svg
            viewBox="0 0 16 16"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M4 4l8 8M12 4l-8 8" />
          </svg>
        </button>
      )}
    </div>
  )
}
