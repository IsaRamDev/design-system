# 🎨 Harbour UI — Design System

A production-grade React component library with documentation site, built with Next.js 14 App Router.

**[Live Docs →](https://your-vercel-url.vercel.app)** &nbsp;|&nbsp; **[Portfolio →](https://isaramdev.com)**

---

## Components

| Component | Description |
|---|---|
| **Button** | 5 variants, 3 sizes, loading state, icon slots, `forwardRef` |
| **Input** | Label association with `useId()`, error/success states, helper text |
| **Badge** | 5 semantic variants, dot indicator, 2 sizes |
| **Card** | Compound component pattern: `Card.Header`, `Card.Body`, `Card.Footer` |
| **Modal** | Accessible dialog: focus trap, Escape key, scroll lock, ARIA roles |
| **Toggle** | Controlled switch with `role="switch"` and smooth animation |
| **Avatar** | Image with deterministic initials fallback, 5 sizes, status indicators |

---

## Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Framework | Next.js 14 (App Router) | Server components, static generation, file-based routing |
| Styling | Tailwind CSS | Utility-first, consistent design tokens |
| Fonts | `next/font/google` | Zero-CLS font loading, self-hosted |
| State | React `useState`, `useReducer` | Component-level — no global state needed |
| Routing | Next.js dynamic routes | `generateStaticParams` pre-renders all component pages |

---

## Architecture Decisions

### Next.js App Router — server/client split
Each component page (`app/components/[slug]/page.jsx`) is a **server component**. It reads the component registry at build time, renders static content (title, description, props table, code snippet), and delegates interactive demos to `DemoRenderer` — a client component that lives in its own subtree. This keeps the server/client boundary explicit and intentional.

### `generateStaticParams` for pre-rendering
All 7 component pages are pre-rendered at build time using `generateStaticParams`. The registry is the single source of truth — adding a new component to `lib/registry.js` automatically generates a new static page.

### `forwardRef` on interactive components
`Button` and `Input` both use `React.forwardRef`. This is essential for compatibility with form libraries (React Hook Form, Formik) and for parent components that need direct DOM access (e.g., triggering `.focus()`).

### `useId()` for label association
`Input` uses React's built-in `useId()` hook to generate stable, unique IDs for `<label htmlFor>` and `aria-describedby`. This works correctly with SSR — it produces matching IDs on both server and client, eliminating hydration mismatches.

### Compound component pattern (Card)
`Card.Header`, `Card.Body`, and `Card.Footer` are static properties on the `Card` function. This co-locates related components, communicates their relationship, and avoids a verbose separate import for each subcomponent. It's the same pattern used in Radix UI, Headless UI, and other production libraries.

### Deterministic avatar colors
Avatar's initials background color is derived from `name.charCodeAt(0) % palette.length`. The same name always maps to the same color — important for perceived consistency in lists where the same user appears multiple times.

---

## Getting Started

```bash
npm install
npm run dev      # starts on http://localhost:3000
npm run build    # static export
npm start        # serve the production build
```

---

## Project Structure

```
├── app/
│   ├── layout.jsx                  # Root layout (server) — fonts, sidebar
│   ├── page.jsx                    # Intro page (server)
│   ├── not-found.jsx               # 404 page
│   └── components/[slug]/
│       └── page.jsx                # Dynamic docs page (server)
│
├── components/
│   ├── ui/                         # ← the design system
│   │   ├── Button.jsx              # forwardRef, variants, sizes, loading
│   │   ├── Input.jsx               # forwardRef, useId, validation states
│   │   ├── components.jsx          # Badge, Card, Toggle, Avatar, Modal
│   │   └── index.js                # Barrel export
│   └── docs/                       # documentation UI
│       ├── Sidebar.jsx             # Client (needs usePathname)
│       ├── DemoRenderer.jsx        # Client boundary for interactive demos
│       ├── CodeSnippet.jsx         # Client (copy-to-clipboard)
│       ├── PropsTable.jsx          # Server — pure rendering
│       └── demos/
│           └── AllDemos.jsx        # Client — interactive component demos
│
└── lib/
    └── registry.js                 # Component metadata + props + code snippets
```

---

## License

MIT
