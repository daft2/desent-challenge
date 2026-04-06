"use client"

import { useState } from "react"
import { useWorkspaceContext } from "@/hooks/use-workspace"
import { formatTotal } from "@/lib/format"
import { CheckoutItem } from "./checkout-item"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
} from "@/components/ui/sheet"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"

export function CheckoutSheet({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const { state, totalPrice, itemCount, removeAccessory, clearAll } =
    useWorkspaceContext()
  const [rented, setRented] = useState(false)

  const handleRent = () => {
    setRented(true)
  }

  const handleStartOver = () => {
    setRented(false)
    clearAll()
    onOpenChange(false)
  }

  return (
    <Sheet
      open={open}
      onOpenChange={(v) => {
        if (!v) setRented(false)
        onOpenChange(v)
      }}
    >
      <SheetContent side="right" className="flex flex-col sm:max-w-md">
        {rented ? (
          /* Success state */
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-4 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <svg
                viewBox="0 0 24 24"
                className="h-8 w-8 text-primary"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path
                  d="M5 13l4 4L19 7"
                  className="animate-[draw_0.5s_ease-out_forwards]"
                  strokeDasharray="20"
                  strokeDashoffset="20"
                  style={{
                    animation: "draw 0.5s ease-out forwards",
                  }}
                />
              </svg>
            </div>
            <h3 className="font-heading text-xl font-semibold">
              You&apos;re all set!
            </h3>
            <p className="text-sm text-muted-foreground">
              We&apos;ll reach out to arrange delivery to your workspace in
              Bali.
            </p>
            <Button variant="outline" onClick={handleStartOver} className="mt-4">
              Start Over
            </Button>
          </div>
        ) : (
          /* Checkout view */
          <>
            <SheetHeader>
              <SheetTitle>Your Workspace Setup</SheetTitle>
              <SheetDescription>
                {itemCount} {itemCount === 1 ? "item" : "items"} selected
              </SheetDescription>
            </SheetHeader>

            <div className="flex-1 overflow-y-auto px-4">
              {/* Desk section */}
              {state.desk && (
                <div>
                  <h4 className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Desk
                  </h4>
                  <CheckoutItem
                    id={state.desk.id}
                    name={state.desk.name}
                    price={state.desk.price}
                  />
                  <Separator className="my-3" />
                </div>
              )}

              {/* Chair section */}
              {state.chair && (
                <div>
                  <h4 className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Chair
                  </h4>
                  <CheckoutItem
                    id={state.chair.id}
                    name={state.chair.name}
                    price={state.chair.price}
                  />
                  <Separator className="my-3" />
                </div>
              )}

              {/* Accessories section */}
              {state.accessories.length > 0 && (
                <div>
                  <h4 className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Accessories
                  </h4>
                  <div className="flex flex-col gap-2">
                    {state.accessories.map((acc, i) => (
                      <CheckoutItem
                        key={`${acc.id}-${i}`}
                        id={acc.id}
                        name={acc.name}
                        price={acc.price}
                        onRemove={() => removeAccessory(acc.id)}
                      />
                    ))}
                  </div>
                </div>
              )}

              {itemCount === 0 && (
                <div className="flex flex-col items-center justify-center py-12 text-center text-muted-foreground">
                  <p className="text-sm">No items selected yet</p>
                  <p className="mt-1 text-xs">
                    Pick some gear from the sidebar to get started
                  </p>
                </div>
              )}
            </div>

            <SheetFooter className="border-t pt-4">
              <div className="flex w-full items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  Monthly total
                </span>
                <span className="font-heading text-xl font-bold">
                  {formatTotal(totalPrice)}/mo
                </span>
              </div>
              <Button
                className="w-full"
                size="lg"
                disabled={itemCount === 0}
                onClick={handleRent}
              >
                Rent My Setup
              </Button>
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}
