"use client"

import { useState } from "react"
import { useWorkspace, WorkspaceProvider } from "@/hooks/use-workspace"
import {
  WorkspaceCanvas,
  ItemSelector,
  SummaryBar,
  CheckoutSheet,
} from "@/components/configurator"

function Configurator() {
  const workspace = useWorkspace()
  const [checkoutOpen, setCheckoutOpen] = useState(false)

  return (
    <WorkspaceProvider value={workspace}>
      <div className="flex min-h-svh flex-col">
        {/* Header */}
        <header className="shrink-0 border-b px-6 py-5 text-center">
          <h1 className="font-heading text-3xl font-bold tracking-tight">
            Design Your Workspace
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Build your perfect office setup in Bali — then rent it all from{" "}
            <span className="font-medium text-foreground">monis.rent</span>
          </p>
        </header>

        {/* Main content */}
        <main className="mx-auto flex w-full max-w-6xl flex-1 gap-6 p-6 pb-24">
          {/* Sidebar */}
          <aside className="w-[320px] shrink-0">
            <ItemSelector />
          </aside>

          {/* Canvas */}
          <div className="flex flex-1 flex-col gap-4">
            <WorkspaceCanvas />
            <p className="text-center text-xs text-muted-foreground">
              Press{" "}
              <kbd className="rounded border px-1 py-0.5 font-mono text-[10px]">
                d
              </kbd>{" "}
              to toggle dark mode
            </p>
          </div>
        </main>

        {/* Summary bar */}
        <SummaryBar onOpenCheckout={() => setCheckoutOpen(true)} />

        {/* Checkout sheet */}
        <CheckoutSheet open={checkoutOpen} onOpenChange={setCheckoutOpen} />
      </div>
    </WorkspaceProvider>
  )
}

export default function Page() {
  return <Configurator />
}
