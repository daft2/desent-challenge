# Workspace Configurator

A furniture rental configurator for building your perfect office setup in Bali. Select desks, chairs, and accessories, preview them on an interactive canvas, and check out with a monthly rental summary.

Built as a coding challenge submission for [desent](https://desent.co).

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS 4 with OKLCH color system
- **UI Primitives:** Radix UI + shadcn/ui
- **Icons:** Hugeicons
- **Theming:** next-themes (light/dark mode, press `d` to toggle)

## Getting Started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command          | Description                  |
| ---------------- | ---------------------------- |
| `pnpm dev`       | Start dev server (Turbopack) |
| `pnpm build`     | Production build             |
| `pnpm start`     | Serve production build       |
| `pnpm lint`      | Run ESLint                   |
| `pnpm format`    | Run Prettier                 |
| `pnpm typecheck` | Run TypeScript compiler      |

## Project Structure

```
app/                    Next.js app router pages and layout
types/                  Shared TypeScript type definitions
  furniture.ts            FurnitureItem, Category
  workspace.ts            WorkspaceState, WorkspaceAction
lib/                    Utility functions
  utils.ts                cn() class name merger
  format.ts               formatPrice(), formatTotal()
config/                 Configuration constants
  canvas-positions.ts     Canvas slot positions and layout config
data/                   Static data
  furniture.ts            Desks, chairs, and accessories catalog
hooks/                  React hooks
  use-workspace.ts        Workspace state management (reducer + context)
components/
  configurator/           Feature components (barrel-exported)
    item-selector.tsx       Tabbed furniture picker
    item-card.tsx           Furniture item card with selection/quantity controls
    workspace-canvas.tsx    SVG-based workspace preview canvas
    checkout-sheet.tsx      Checkout side sheet with rent flow
    checkout-item.tsx       Line item in the checkout sheet
    summary-bar.tsx         Fixed bottom bar with total and CTA
  furniture/              Inline SVG furniture illustrations
    desks/                  Standing, classic, L-shaped
    chairs/                 Ergonomic, executive, minimal stool
    accessories/            Monitor, lamp, plant, keyboard, headphone stand
  ui/                     shadcn/ui primitives (badge, button, card, etc.)
```

## Architecture

**State management** uses a reducer pattern with React Context. The `useWorkspace` hook owns all selection state (desk, chair, accessories) and exposes memoized computed values (total price, item count, accessory counts).

**Canvas rendering** uses a slot-based system where all furniture items are always mounted but toggled via opacity transitions. Each slot's position is defined as percentage-based coordinates in a 16:10 aspect-ratio container, configured in `config/canvas-positions.ts`.

**Data layer** is a static catalog of furniture items with pricing in IDR. Types are shared across the app from `types/`.
