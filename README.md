# Legal Hero Section — React.js

A pixel-perfect replica of the "Legal Work Platform" floating hero section built with React.

## Features

- ✅ Reusable `FloatingCard` component — accepts `color`, `rotation`, `icon`, `label`, `delay`, `float` props
- ✅ Special `PortalCard` variant for the John Doe message card
- ✅ Responsive layout — cards hide on very small screens, stack on mobile
- ✅ CSS blurred background blob shapes
- ✅ Typography hierarchy matching design
- 🌙 **Dark Mode** — toggle button top-right, persists to localStorage
- 🎬 **Framer Motion** staggered entrance animations (fade-up)
- 🌊 **Continuous floating** — each card bobs independently with unique speed & delay
- 🖱️ **Hover scale** effects on all cards
- 🎨 **CSS Modules** for clean scoped styles

## Tech Stack

- **React 18** (Create React App)
- **Framer Motion** — animations
- **Lucide React** — icons
- **CSS Modules** — scoped component styles
- **Plus Jakarta Sans** — Google Fonts

## Getting Started

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000).

## Component API

### `FloatingCard`

| Prop | Type | Description |
|------|------|-------------|
| `color` | `'blue' \| 'orange' \| 'dark' \| 'lavender'` | Pill color theme |
| `rotation` | `number` | Rotation angle in degrees |
| `icon` | `LucideIcon` | Icon component |
| `label` | `string` | Text label |
| `delay` | `number` | Entrance animation delay (seconds) |
| `float` | `{ y, duration, delay }` | Float animation config |
| `className` | `string` | Positioning class from parent |

### `PortalCard`

| Prop | Type | Description |
|------|------|-------------|
| `rotation` | `number` | Rotation angle in degrees |
| `delay` | `number` | Entrance animation delay (seconds) |
| `float` | `{ y, duration, delay }` | Float animation config |
| `className` | `string` | Positioning class from parent |

## Project Structure

```
src/
├── components/
│   ├── DarkModeToggle.js       # Dark mode button
│   ├── DarkModeToggle.module.css
│   ├── FloatingCard.js         # FloatingCard + PortalCard
│   ├── FloatingCard.module.css
│   ├── HeroSection.js          # Main hero layout
│   └── HeroSection.module.css
├── App.js                      # Root with dark mode state
├── index.js                    # React entry point
└── index.css                   # Global styles + CSS variables
```
