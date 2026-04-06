"use client"

import type { FurnitureItem } from "@/types/furniture"
import { formatPrice } from "@/lib/format"
import { furnitureComponents } from "@/components/furniture"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type ItemCardProps = {
  item: FurnitureItem
  isSelected: boolean
  quantity?: number
  onSelect: () => void
  onAdd?: () => void
  onRemove?: () => void
}

export function ItemCard({
  item,
  isSelected,
  quantity = 0,
  onSelect,
  onAdd,
  onRemove,
}: ItemCardProps) {
  const SVGComponent = furnitureComponents[item.id]
  const isAccessory = item.category === "accessory"
  const atMax = quantity >= item.maxQuantity

  return (
    <Card
      size="sm"
      className={cn(
        "relative cursor-pointer transition-all duration-200 hover:scale-[1.02] hover:shadow-md",
        isSelected && "ring-2 ring-primary shadow-md",
        isAccessory && quantity > 0 && "ring-2 ring-primary/60"
      )}
      onClick={() => {
        if (!isAccessory) onSelect()
      }}
    >
      {/* Selected checkmark */}
      {isSelected && !isAccessory && (
        <div className="absolute top-2 right-2 z-10 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M3 8.5 L6.5 12 L13 4" />
          </svg>
        </div>
      )}

      {/* SVG preview */}
      <div className="flex items-center justify-center px-4 pt-2">
        {SVGComponent && (
          <div className="h-20 w-full flex items-center justify-center text-foreground/70">
            <SVGComponent className="h-full w-auto max-w-full" />
          </div>
        )}
      </div>

      {/* Info */}
      <div className="flex items-center justify-between gap-2 px-4 pb-1">
        <div className="min-w-0">
          <p className="truncate text-sm font-medium">{item.name}</p>
          <p className="truncate text-xs text-muted-foreground">
            {item.description}
          </p>
        </div>
        <Badge variant="secondary" className="shrink-0 text-xs">
          {formatPrice(item.price)}/mo
        </Badge>
      </div>

      {/* Accessory controls */}
      {isAccessory && (
        <div className="flex items-center justify-center gap-3 px-4 pb-2">
          <Button
            variant="outline"
            size="icon-xs"
            disabled={quantity === 0}
            onClick={(e) => {
              e.stopPropagation()
              onRemove?.()
            }}
          >
            <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 8h8" />
            </svg>
          </Button>
          <span className="w-5 text-center text-sm font-medium tabular-nums">
            {quantity}
          </span>
          <Button
            variant="outline"
            size="icon-xs"
            disabled={atMax}
            onClick={(e) => {
              e.stopPropagation()
              onAdd?.()
            }}
          >
            <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M8 4v8M4 8h8" />
            </svg>
          </Button>
        </div>
      )}
    </Card>
  )
}
