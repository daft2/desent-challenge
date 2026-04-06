# Workspace Configurator — monis.rent

## Requirements Summary

Build an interactive workspace configurator for monis.rent (Bali office equipment rental). Users visually assemble a desk setup by selecting furniture and accessories, see a live layered preview, then checkout via a slide-over summary panel.

**Client**: monis.rent — rents desks, chairs, monitors, and office gear to digital nomads and startups in Bali.

**Core UX**: Pick a desk → pick a chair → add accessories → see it come alive → hit "Rent My Setup".

---

## Acceptance Criteria

1. User can select a desk from >= 2 options; selecting one replaces the previous
2. User can select a chair from >= 2 options; selecting one replaces the previous
3. User can add/remove accessories (monitors, lamps, plants, keyboard, etc.) — at least 4 accessory types
4. Workspace canvas updates in real-time with smooth CSS transitions as items are added/changed/removed
5. Each furniture item rendered as an SVG illustration positioned in a layered front-facing desk scene
6. A floating summary bar shows item count + total monthly price at all times
7. Clicking "Review & Rent" opens a right-side Sheet showing all selected items with names, prices, and monthly total
8. Checkout sheet has a "Rent My Setup" CTA that shows a success confirmation
9. App is responsive (desktop-first, functional on tablet)
10. Deployed to Vercel on a public URL
11. All components use TypeScript with no `any` types
12. shadcn/ui components used for all UI primitives (Tabs, Card, Sheet, Badge, Button, Separator, ScrollArea)

---

## Architecture

### Data Flow

```
furniture-data.ts (static catalog)
        ↓
useWorkspace() hook (useReducer)
        ↓
   ┌────┴─────────────┐
   ↓                  ↓
ItemSelector     WorkspaceCanvas
(sidebar tabs)    (layered SVGs)
   ↓                  ↓
   └────┬─────────────┘
        ↓
   SummaryBar (fixed bottom)
        ↓
   CheckoutSheet (slide-over)
```

### State Shape

```ts
type WorkspaceState = {
  desk: FurnitureItem | null
  chair: FurnitureItem | null
  accessories: FurnitureItem[]    // can have multiple, keyed by id
}

type Action =
  | { type: "SET_DESK"; item: FurnitureItem }
  | { type: "SET_CHAIR"; item: FurnitureItem }
  | { type: "ADD_ACCESSORY"; item: FurnitureItem }
  | { type: "REMOVE_ACCESSORY"; itemId: string }
  | { type: "CLEAR_ALL" }
```

---

## Furniture Catalog

### Desks (select one)
| ID | Name | Price/mo |
|----|------|----------|
| desk-standing | Standing Desk | IDR 450K |
| desk-classic | Classic Wood Desk | IDR 350K |
| desk-lshaped | L-Shaped Desk | IDR 550K |

### Chairs (select one)
| ID | Name | Price/mo |
|----|------|----------|
| chair-ergonomic | Ergonomic Mesh Chair | IDR 300K |
| chair-executive | Executive Leather Chair | IDR 400K |
| chair-minimal | Minimalist Stool | IDR 150K |

### Accessories (add multiple)
| ID | Name | Price/mo | Max |
|----|------|----------|-----|
| acc-monitor | 27" Monitor | IDR 250K | 2 |
| acc-lamp | Desk Lamp | IDR 75K | 1 |
| acc-plant | Potted Plant | IDR 50K | 2 |
| acc-keyboard | Mechanical Keyboard | IDR 100K | 1 |
| acc-headphones | Headphone Stand | IDR 60K | 1 |

---

## Implementation Steps

### Step 1: Install shadcn components + set up data layer
**Files:**
- `data/furniture.ts` — furniture catalog with types and items
- Install shadcn: `tabs`, `card`, `sheet`, `badge`, `separator`, `scroll-area`

**Types** (`data/furniture.ts`):
```ts
type Category = "desk" | "chair" | "accessory"

type FurnitureItem = {
  id: string
  name: string
  description: string
  price: number          // monthly IDR
  category: Category
  maxQuantity: number    // 1 for desk/chair, variable for accessories
}
```

### Step 2: Create workspace state hook
**File:** `hooks/use-workspace.ts`

- `useReducer` with WorkspaceState + Action types
- Computed values: `totalPrice`, `itemCount`, `allSelectedItems`
- Prevent duplicate accessories (check by id)
- Respect `maxQuantity` per accessory

### Step 3: Build SVG furniture illustrations
**Directory:** `components/furniture/`

Create SVG React components for each furniture piece:
- `desk-standing.tsx`, `desk-classic.tsx`, `desk-lshaped.tsx`
- `chair-ergonomic.tsx`, `chair-executive.tsx`, `chair-minimal.tsx`
- `monitor.tsx`, `lamp.tsx`, `plant.tsx`, `keyboard.tsx`, `headphones.tsx`

Each SVG component:
- Accepts `className` for positioning
- Sized proportionally to fit the canvas
- Uses the theme's color palette (currentColor or CSS variables)
- Clean, minimal line-art style

### Step 4: Build the workspace canvas
**File:** `components/configurator/workspace-canvas.tsx`

- Relative container (aspect-ratio ~16:10) with a subtle background (floor/wall gradient)
- Predefined position slots:
  - **Desk zone**: center, ~60% width
  - **Chair zone**: center-bottom, in front of desk
  - **Monitor slots**: on desk surface, up to 2 side-by-side
  - **Lamp slot**: desk top-left
  - **Plant slots**: desk top-right, floor-right
  - **Keyboard**: desk center-front
  - **Monitor stand**: under monitors
  - **Headphones**: desk right edge
- CSS transitions: `transition-all duration-300 ease-in-out`
- Empty state: subtle dashed outline prompting "Start by picking a desk"
- Items animate in with scale + opacity transition

### Step 5: Build the item selector sidebar
**File:** `components/configurator/item-selector.tsx`

- shadcn `Tabs` component with 3 tabs: Desks, Chairs, Accessories
- Each tab contains a `ScrollArea` with item cards
- Item card (`components/configurator/item-card.tsx`):
  - shadcn `Card` with SVG preview thumbnail, name, price `Badge`
  - Selected state: ring highlight + checkmark
  - For accessories: add/remove buttons with quantity display
  - Click handler dispatches workspace action

### Step 6: Build summary bar
**File:** `components/configurator/summary-bar.tsx`

- Fixed bottom bar (above page fold)
- Shows: item count, total monthly price formatted as "IDR X/mo"
- "Review & Rent" button (disabled when workspace is empty)
- Subtle slide-up animation on first item added

### Step 7: Build checkout sheet
**File:** `components/configurator/checkout-sheet.tsx`

- shadcn `Sheet` (side="right")
- Header: "Your Workspace Setup"
- List of selected items grouped by category (desk, chair, accessories)
- Each item row: SVG icon, name, price, remove button
- `Separator` between groups
- Footer: total monthly price + "Rent My Setup" primary button
- On CTA click: success state with confetti-style animation + "We'll be in touch!" message

### Step 8: Compose the page
**File:** `app/page.tsx`

Layout:
```
┌──────────────────────────────────────────┐
│  Header: "Design Your Workspace"         │
│  Subtitle: monis.rent tagline            │
├──────────────┬───────────────────────────┤
│              │                           │
│  Item        │   Workspace Canvas        │
│  Selector    │   (layered SVG scene)     │
│  (sidebar)   │                           │
│              │                           │
├──────────────┴───────────────────────────┤
│  Summary Bar: [3 items · IDR 1.2M/mo]   │
│                        [Review & Rent →] │
└──────────────────────────────────────────┘
```

- Wrap everything in `WorkspaceProvider` (context from useWorkspace hook)
- Desktop: sidebar (320px) + canvas (flex-1)
- Tablet: sidebar collapses to bottom drawer or horizontal scroll

### Step 9: Polish and animations
- Item selection: scale bounce on click
- Canvas transitions: items fade + slide into position
- Summary bar: slide up on first selection
- Sheet: smooth slide-in from right
- Dark mode: ensure all SVGs and UI work in both themes
- Empty states: friendly prompts per section

### Step 10: Deploy to Vercel
- Connect repo to Vercel
- Verify build passes: `pnpm build`
- Share public URL

---

## File Structure (new files)

```
data/
  furniture.ts                          # Catalog + types

hooks/
  use-workspace.ts                      # State management hook

components/
  configurator/
    workspace-canvas.tsx                # Layered SVG preview scene
    item-selector.tsx                   # Tabbed sidebar with item cards
    item-card.tsx                       # Individual selectable item card
    summary-bar.tsx                     # Fixed bottom price bar
    checkout-sheet.tsx                  # Right slide-over checkout
  furniture/
    desks/
      standing-desk.tsx                 # SVG components per furniture
      classic-desk.tsx
      l-shaped-desk.tsx
    chairs/
      ergonomic-chair.tsx
      executive-chair.tsx
      minimal-stool.tsx
    accessories/
      monitor.tsx
      lamp.tsx
      plant.tsx
      keyboard.tsx
      headphone-stand.tsx

app/
  page.tsx                              # Main page (rewrite)
  layout.tsx                            # Update metadata for monis.rent
```

---

## shadcn Components to Install

```bash
pnpm dlx shadcn@latest add tabs card sheet badge separator scroll-area
```

---

## Risks and Mitigations

| Risk | Impact | Mitigation |
|------|--------|------------|
| SVG illustrations take too long to create | Delays step 3 | Start with simple geometric/line-art SVGs; can refine later. Use consistent style (monoline, ~3 colors) |
| Canvas positioning breaks on different screen sizes | Visual bugs | Use percentage-based positioning + clamp(); test at 1024px, 1280px, 1440px |
| Too many accessories clutter the canvas | Poor UX | Enforce maxQuantity per item; stagger positions so items don't overlap |
| Dark mode SVGs look wrong | Visual inconsistency | Use `currentColor` and CSS variables in SVGs; test both modes early |
| Performance with many SVGs | Jank on transitions | SVGs are lightweight; use `will-change: transform` for animated elements |

---

## Verification Steps

1. **Desk selection**: Select each desk option → canvas shows correct SVG, previous desk disappears with transition
2. **Chair selection**: Select each chair → renders in front of desk, replaces previous
3. **Accessories**: Add 2 monitors → both appear side-by-side on desk. Add lamp → appears top-left. Remove one monitor → smooth exit animation
4. **Max quantity**: Try adding 3 monitors (max 2) → button disabled after 2
5. **Summary bar**: Shows correct count and total at all times. Empty state when nothing selected
6. **Checkout sheet**: Opens from right, lists all items grouped by category, prices sum correctly
7. **Rent CTA**: Click "Rent My Setup" → success confirmation appears
8. **Empty state**: Fresh load shows inviting empty canvas with prompt
9. **Dark mode**: Press `d` → all UI, SVGs, and canvas adapt correctly
10. **Responsive**: Resize to 768px → layout remains usable
11. **Build**: `pnpm build` passes with zero errors
12. **Deploy**: Vercel URL loads and functions correctly
