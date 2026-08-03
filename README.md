626f6c742d63632d6167656e74Let me read through the key files to give you an accurate overview.Here's the full architectural overview of your PROTEINED project.

---

## High-level pattern

The app is a **single-page application** built on Next.js (App Router). One page (`app/page.tsx`) renders a fixed shell of "chrome" components (header, dock, footer, modals) and swaps one of nine "panels" in and out of the `<main>` area based on a `panel` string in the store. There are no routes, no server components doing data fetching, and no database — all state lives in React memory for the duration of the visit.

---

## Layer-by-layer

### 1. Foundation (`app/`)

| File | Role |
|---|---|
| `layout.tsx` | Loads four Google fonts (DM Sans for body, DM Mono for numbers, Fraunces for display headings, Yellowtail for the script logo), sets page metadata and viewport, applies font CSS variables to `<html>`. |
| `globals.css` | The entire design system — color tokens, spacing scale, typography, every component class, animations, responsive breakpoints. This is the single source of visual truth. |
| `page.tsx` | Wraps everything in `<StoreProvider>`, then renders the chrome + the active panel. |

### 2. Type system (`lib/types.ts`)

Every data shape in the app is defined here — 18 interfaces/types total:

- **Dish** — a menu item (id, category, name, price, kcal, protein, carbs, fat, oil, weight, veg/non-veg, description, ingredient list)
- **Ingredient / IngredientGroup** — a builder component with its own nutrition numbers and a sticker key for the SVG plate
- **Condition / ConditionGroup** — a health condition with optional nutrition adjustments (carb %, fat %, protein floor/cap, extra kcal, allergens to auto-add)
- **Targets** — the output of the daily requirement calculator (kcal, macros, BMI, fibre, activity level, goal)
- **Profile** — the user's input form state (age, sex, weight, height, activity, goal, conditions, allergens)
- **CartItem / SavedMeal / DayPlan** — cart, saved meals, and the weekly meal planner
- **PanelId** — the union type for all nine screens

### 3. Data layer (`lib/`)

All content is typed TypeScript data, separated by concern:

| File | What it holds |
|---|---|
| `menu-data.ts` | 28 dishes across 7 categories (Burgers, Wraps, Sandos, Rice bowls, Noodle bowls, Oat bowls, French toast), each with full nutrition and ingredient quantities. |
| `ingredient-data.ts` | The bowl-builder pantry — 5 groups (Base, Protein, Vegetables, Sauces, Fats & toppings), ~45 ingredients, each with cost, weight, kcal, protein, fat, oil, fibre, and a sticker key. |
| `conditions.ts` | ~30 health conditions in 4 groups, each with optional macro adjustments and a plain-language note. Also defines allergen regex rules that scan ingredient names to auto-flag dishes. |
| `content.ts` | Everything else: shop info (phone, address, FSSAI), opening hours, ticker messages, testimonials, FAQ, the "gap" bar-chart data, the glossary entries (RDA, BMR, protein, deficits, oil, fibre, allergens, sourcing), category color tints, ICMR-NIN reference tables, subscription meal/day/duration options, and the color-key legend. |
| `art.ts` | Full SVG illustrations for each dish category (burger, wrap, sando, bowl, noodle, oats, toast). Used as the card artwork when no photo is provided. |
| `plate.ts` | The bowl-builder's SVG sticker library — ~45 hand-drawn ingredient illustrations (rice, noodles, fillets, tofu, vegetables, sauces, toppings) that compose themselves onto a plate as you add ingredients. Also defines the slot positions for each layer. |

### 4. State management (`lib/store.tsx`)

A single React Context (`StoreProvider`) holds all application state and exposes typed actions. This replaces the original app's global `S` object. It manages:

- **Navigation** — `panel` (which screen is showing) and `go()` to switch
- **Calculator** — `profile` (form input), `targets` (computed result), `calculate()` and `recalcFromProfile()`
- **Cart** — `cart` array, `addToCart()`, `changeQty()`, `removeFromCart()`, `clearCart()`, `cartSum()`
- **Bowl builder** — `build` (which ingredients are selected), `toggleIngredient()`, `clearBuild()`, `lastAdded` (for the pop animation)
- **Saved dishes** — `saved` Set, `toggleSave()`
- **Saved meals** — `savedMeals` array, `saveMeal()`, `deleteMeal()`, `loadMeal()`
- **Menu filtering** — `filter` (category), `smart` (quick filters: veg, high-protein, low-cal, low-oil, high-density), `q` (search), `sort`, `compare` (two-dish comparison)
- **Weekly planner** — `plan` (7 days × 3 slots), `setPlanSlot()`, `copyMonday()`, `clearPlan()`, `fillPlan()` (auto-fills from saved dishes)
- **Subscriptions** — `sub` (which meals, how many days, what duration)
- **Feedback** — `fb` (star ratings + fix-first checklist)
- **UI overlays** — `openDishId`, `openGlossKey`, `openModal`, `drawerOpen`, `toast`

The store also re-exports data and utility functions so components import from one place.

### 5. Utilities (`lib/`)

| File | Functions |
|---|---|
| `utils.ts` | `cn()` — Tailwind class merge helper (for shadcn/ui components). |
| `utils-content.ts` | `density()` (protein per 100 kcal), `densityLabel()`, `allergensFor()` (scans a dish's ingredients against regex rules), `avoidsFor()`, `fibreOf()`, `slotFor()` (maps a category to a meal slot), `bmiBand()`, `pct()`, `esc()`, `rupee()`, `clamp()`, `condName()`, `allgName()`. |

### 6. Components

**Chrome (always present):**

| Component | What it does |
|---|---|
| `Ticker` | Scrolling marquee of messages at the very top. |
| `Header` | Logo, navigation, cart button with count badge. |
| `Dock` | The bottom fuel gauge — shows live progress bars for kcal, protein, carbs, fat, and oil against your daily targets. Persists across all panels. |
| `Drawer` | Slide-in cart drawer — line items, quantities, totals, checkout. |
| `Modals` | Central modal controller — dish detail, glossary pop-ups, two-dish comparison, demo checkout confirmation, feedback docket, video player. |
| `Toast` / `Totop` / `Tray` | Transient toast messages, back-to-top button, compare tray. |
| `Footer` | Shop info, navigation links, legal line. |

**Panels (one visible at a time):**

| Panel | Purpose |
|---|---|
| `HomePanel` | Landing — hero, featured dishes, value props, testimonials, video teaser, CTA to the calculator. |
| `CalcPanel` | Daily requirement calculator — age/sex/weight/height/activity/goal inputs, health-condition and allergen multi-selects, live result panel with macro split, BMI, and ICMR-NIN comparison. |
| `MenuPanel` | Full menu — search, category filter, smart filters, sort, dish grid. Each card shows nutrition, density bar, allergen flags, and your personal % of daily protein. |
| `BuildPanel` | Bowl builder — pick a base, protein, vegetables, sauce, toppings; the SVG plate draws itself live; running totals for kcal, protein, carbs, fat, oil, fibre, and cost; save as a custom meal or add to cart. |
| `LearnPanel` | Nutrition education — the "gap" bar charts (typical Indian plate vs. Proteined), protein-density ranking table, color legend, FAQ accordion. |
| `YouPanel` | "Your space" — saved dishes, saved custom meals, weekly meal planner (7-day × 3-slot grid with auto-fill and copy-Monday), subscription builder. |
| `PlansPanel` | Subscription plans — pick meals (breakfast/lunch/dinner), days (5/6/7), duration (day/week/month), live price calculation with discounts. |
| `DinePanel` | Dine-in info — address, hours, map placeholder, seating notes. |
| `TalkPanel` | Contact + feedback — phone/WhatsApp/email links, star rating form, fix-first checklist, submission prints a "docket" modal. |

**Reusable:**

| Component | Used by |
|---|---|
| `DishCard` | MenuPanel, HomePanel — the menu card with artwork, nutrition label, density bar, flags, save/add/detail buttons. |

**shadcn/ui (`components/ui/`):**

The full shadcn/ui library is installed (40+ components — button, dialog, drawer, tabs, select, slider, tooltip, etc.) built on Radix UI primitives. These are available for any future UI work but the app's own design system lives in `globals.css` and uses custom class names rather than Tailwind utility classes.

### 7. Configuration

| File | Role |
|---|---|
| `next.config.js` | Next.js config. |
| `tailwind.config.ts` | Tailwind setup (shadcn/ui support). |
| `tsconfig.json` | TypeScript config — `target: es2017`, `downlevelIteration: true`, `@/*` path alias. |
| `components.json` | shadcn/ui component registry config. |
| `netlify.toml` | Netlify deployment config with the Next.js plugin. |

---

## Data flow diagram

```
User input (forms, clicks)
        │
        ▼
   store.tsx  ◄─── all state + actions
    │   │
    │   ├── panel ──► page.tsx ──► renders one panel
    │   ├── targets ──► Dock (fuel gauge), DishCard (% of day), CalcPanel (result)
    │   ├── profile.allg ──► DishCard (allergen flags), MenuPanel (filtering)
    │   ├── cart ──► Drawer, Header (badge count), Dock (totals)
    │   ├── build ──► BuildPanel (SVG plate + running totals)
    │   ├── saved / savedMeals ──► YouPanel, MenuPanel (bookmark state)
    │   ├── plan ──► YouPanel (weekly grid)
    │   ├── compare ──► Tray, Modals (compare table)
    │   └── openDishId / openGlossKey / openModal ──► Modals
        │
        ▼
   lib/data (menu, ingredients, conditions, content)
   lib/utils (density, allergens, formatters)
   lib/art + lib/plate (SVG illustrations)
```

## What's not here (yet)

- **No database** — all state is in-memory and lost on reload. A Supabase instance is provisioned and ready if you want to add accounts, saved data, or order persistence.
- **No authentication** — no login screen or user accounts.
- **No payments** — checkout is a simulated confirmation modal.
- **No server-side data fetching** — the app is fully client-side (`'use client'` on page.tsx).

The architecture is designed so any of these can be added without restructuring — the store already has clean action boundaries, the data layer is typed and separated, and the component structure keeps each concern in its own file.