"use client"

import { desks, chairs, accessories } from "@/data/furniture"
import { useWorkspaceContext } from "@/hooks/use-workspace"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ItemCard } from "./item-card"

export function ItemSelector() {
  const {
    state,
    setDesk,
    setChair,
    addAccessory,
    removeAccessory,
    accessoryCount,
  } = useWorkspaceContext()

  return (
    <div>
      <h2 className="mb-3 px-1 font-heading text-lg font-semibold">
        Pick Your Gear
      </h2>

      <Tabs defaultValue="desks">
        <TabsList className="w-full">
          <TabsTrigger value="desks">Desks</TabsTrigger>
          <TabsTrigger value="chairs">Chairs</TabsTrigger>
          <TabsTrigger value="accessories">Extras</TabsTrigger>
        </TabsList>

        <TabsContent value="desks" className="mt-3">
          <div className="grid grid-cols-1 gap-3">
            {desks.map((desk) => (
              <ItemCard
                key={desk.id}
                item={desk}
                isSelected={state.desk?.id === desk.id}
                onSelect={() => setDesk(desk)}
              />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="chairs" className="mt-3">
          <div className="grid grid-cols-1 gap-3">
            {chairs.map((chair) => (
              <ItemCard
                key={chair.id}
                item={chair}
                isSelected={state.chair?.id === chair.id}
                onSelect={() => setChair(chair)}
              />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="accessories" className="mt-3">
          <div className="grid grid-cols-1 gap-3">
            {accessories.map((acc) => (
              <ItemCard
                key={acc.id}
                item={acc}
                isSelected={false}
                quantity={accessoryCount(acc.id)}
                onSelect={() => addAccessory(acc)}
                onAdd={() => addAccessory(acc)}
                onRemove={() => removeAccessory(acc.id)}
              />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
