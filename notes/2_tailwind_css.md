# 🎨 Tailwind CSS — Complete Notes
### Web Development Workshop | Utility-First CSS Framework
> **Flow:** What is Tailwind → Setup → Core Utilities → Layout → Components → Responsive → Dark Mode → Custom Config  
> **Style:** Concept → Why use it → Class names → Code Example → Practice

---

## 📋 Table of Contents

| # | Module | Topics |
|---|--------|--------|
| 1 | [What is Tailwind CSS](#module-1--what-is-tailwind-css) | Utility-first, Tailwind vs plain CSS |
| 2 | [Setup & Installation](#module-2--setup--installation) | Vite + React, HTML project, CDN (quick) |
| 3 | [Typography & Colors](#module-3--typography--colors) | text, font, color utilities |
| 4 | [Spacing](#module-4--spacing) | margin, padding, gap — the spacing scale |
| 5 | [Sizing](#module-5--sizing) | width, height, min/max |
| 6 | [Flexbox](#module-6--flexbox) | flex, justify, align, gap, wrap |
| 7 | [Grid](#module-7--grid) | grid-cols, col-span, auto layouts |
| 8 | [Backgrounds & Borders](#module-8--backgrounds--borders) | bg, border, rounded, shadow |
| 9 | [Display & Position](#module-9--display--position) | block, hidden, relative, absolute, z-index |
| 10 | [Hover, Focus & States](#module-10--hover-focus--states) | hover:, focus:, active:, disabled: |
| 11 | [Transitions & Animations](#module-11--transitions--animations) | transition, duration, ease, animate |
| 12 | [Responsive Design](#module-12--responsive-design) | sm:, md:, lg:, xl: breakpoints |
| 13 | [Dark Mode](#module-13--dark-mode) | dark: variant, class strategy |
| 14 | [Custom Config](#module-14--custom-configuration) | tailwind.config.js, custom colors/fonts |
| 15 | [Reusable Components](#module-15--reusable-components) | @apply, component patterns |
| 16 | [Real Projects](#module-16--real-world-projects) | Navbar, Card, Hero, Form, Badge |

---

## Module 1 — What is Tailwind CSS?

### The Problem with Regular CSS

```css
/* In style.css — you write all this manually */
.btn {
  padding: 12px 24px;
  background-color: #3b82f6;
  color: white;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}
.btn:hover {
  background-color: #2563eb;
}
```

### The Tailwind Way — Utility Classes

```html
<!-- Same button — no CSS file needed -->
<button class="px-6 py-3 bg-blue-500 text-white rounded-md font-semibold cursor-pointer transition hover:bg-blue-600">
  Click Me
</button>
```

### What is Utility-First?

Tailwind gives you **small, single-purpose classes** that you combine directly in HTML. Instead of writing `.card { ... }` with 10 properties, you apply 10 small classes directly.

| Traditional CSS | Tailwind CSS |
|----------------|--------------|
| Write CSS separately | Write classes in HTML |
| Name classes yourself | Use pre-built class names |
| Switch between files | Everything in one place |
| Risk of unused CSS | Only used CSS in final build |

### Why Use Tailwind?

- ⚡ **Fast** — no context switching between HTML and CSS files
- 📦 **Tiny final bundle** — only classes you actually use are included
- 🎨 **Consistent design system** — spacing, colors, sizes all follow a scale
- 📱 **Responsive built-in** — `md:flex lg:grid` — no media query files
- 🌙 **Dark mode built-in** — `dark:bg-gray-900`
- 🔥 **Used by companies** — Vercel, GitHub, Linear, Shopify

---

## Module 2 — Setup & Installation

### Option 1 — CDN (Quick Start — for learning only)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Tailwind CDN</title>
  <!-- Tailwind via CDN -->
  <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-gray-950 text-white p-8">

  <h1 class="text-4xl font-bold text-blue-400">Hello Tailwind!</h1>
  <p class="text-gray-400 mt-2">This is my first Tailwind page.</p>

</body>
</html>
```

> ⚠️ CDN is only for learning/prototyping. For real projects, use proper installation.

---

### Option 2 — Vite + React Project (Recommended)

```bash
# Step 1: Create Vite React project
npm create vite@latest my-app -- --template react
cd my-app

# Step 2: Install Tailwind
npm install -D tailwindcss postcss autoprefixer

# Step 3: Generate config files
npx tailwindcss init -p
```

**Step 4 — Edit `tailwind.config.js`:**
```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",  // scan all these files for classes
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

**Step 5 — Replace `src/index.css` with:**
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

**Step 6 — Start dev server:**
```bash
npm run dev
```

> ✅ Done! Now you can use Tailwind classes anywhere in `.jsx` files.

---

### Option 3 — Plain HTML Project

```bash
# Install Tailwind
npm install -D tailwindcss

# Init config
npx tailwindcss init
```

```javascript
// tailwind.config.js
module.exports = {
  content: ["./src/**/*.html", "./src/**/*.js"],
  theme: { extend: {} },
  plugins: [],
}
```

```bash
# Build CSS (watches for changes)
npx tailwindcss -i ./src/input.css -o ./dist/output.css --watch
```

```html
<!-- Link output CSS in HTML -->
<link rel="stylesheet" href="./dist/output.css">
```

---

## Module 3 — Typography & Colors

### Text Size — `text-{size}`

```html
<p class="text-xs">Extra Small — 12px</p>
<p class="text-sm">Small — 14px</p>
<p class="text-base">Base — 16px (default)</p>
<p class="text-lg">Large — 18px</p>
<p class="text-xl">XL — 20px</p>
<p class="text-2xl">2XL — 24px</p>
<p class="text-3xl">3XL — 30px</p>
<p class="text-4xl">4XL — 36px</p>
<p class="text-5xl">5XL — 48px</p>
<p class="text-6xl">6XL — 60px</p>
```

### Font Weight — `font-{weight}`

```html
<p class="font-thin">Thin — 100</p>
<p class="font-light">Light — 300</p>
<p class="font-normal">Normal — 400</p>
<p class="font-medium">Medium — 500</p>
<p class="font-semibold">Semibold — 600</p>
<p class="font-bold">Bold — 700</p>
<p class="font-extrabold">Extrabold — 800</p>
```

### Text Alignment

```html
<p class="text-left">Left aligned</p>
<p class="text-center">Center aligned</p>
<p class="text-right">Right aligned</p>
```

### Text Color — `text-{color}-{shade}`

Tailwind has a full color palette. Shades go from `50` (lightest) to `950` (darkest).

```html
<!-- Common colors -->
<p class="text-white">White</p>
<p class="text-black">Black</p>
<p class="text-gray-400">Gray 400</p>
<p class="text-gray-900">Gray 900</p>

<!-- Accent colors -->
<p class="text-blue-500">Blue</p>
<p class="text-green-500">Green</p>
<p class="text-red-500">Red</p>
<p class="text-yellow-400">Yellow</p>
<p class="text-purple-500">Purple</p>
<p class="text-pink-500">Pink</p>
<p class="text-orange-500">Orange</p>
<p class="text-emerald-400">Emerald</p>
<p class="text-sky-400">Sky</p>
<p class="text-indigo-500">Indigo</p>
```

### Other Text Utilities

```html
<p class="uppercase">ALL CAPS</p>
<p class="lowercase">all lowercase</p>
<p class="capitalize">First Letter Capital</p>

<p class="underline">Underlined</p>
<p class="no-underline">No underline</p>
<p class="line-through">Strikethrough</p>

<p class="tracking-tight">Tight letter spacing</p>
<p class="tracking-wide">Wide letter spacing</p>
<p class="tracking-widest">Widest letter spacing</p>

<p class="leading-tight">Tight line height</p>
<p class="leading-normal">Normal line height</p>
<p class="leading-relaxed">Relaxed line height</p>
<p class="leading-loose">Loose line height</p>

<p class="truncate">This text will be cut off with ... if too long</p>
<p class="line-clamp-2">This text will show only 2 lines max and then...</p>
```

---

## Module 4 — Spacing

Tailwind uses a **spacing scale** where each unit = 4px:
- `1` = 4px
- `2` = 8px
- `4` = 16px
- `6` = 24px
- `8` = 32px
- `12` = 48px
- `16` = 64px

### Margin — `m-{size}`, `mx-{size}`, `my-{size}`

```html
<!-- All sides -->
<div class="m-4">16px margin all sides</div>

<!-- Horizontal (left + right) -->
<div class="mx-8">32px margin left and right</div>

<!-- Vertical (top + bottom) -->
<div class="my-6">24px margin top and bottom</div>

<!-- Individual sides -->
<div class="mt-4">Top only</div>
<div class="mb-8">Bottom only</div>
<div class="ml-2">Left only</div>
<div class="mr-2">Right only</div>

<!-- Center horizontally -->
<div class="mx-auto">Centered!</div>

<!-- Negative margin -->
<div class="-mt-4">Pull up by 16px</div>
```

### Padding — `p-{size}`, `px-{size}`, `py-{size}`

```html
<!-- All sides -->
<div class="p-4">16px padding all sides</div>

<!-- Horizontal / Vertical -->
<div class="px-6 py-3">24px horizontal, 12px vertical — perfect for buttons</div>

<!-- Individual -->
<div class="pt-8 pb-4 pl-6 pr-6">Custom each side</div>
```

### Space Between Children — `space-x-{size}`, `space-y-{size}`

```html
<!-- Horizontal gap between flex children -->
<div class="flex space-x-4">
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
</div>

<!-- Vertical gap between stacked children -->
<div class="flex flex-col space-y-6">
  <div>Section 1</div>
  <div>Section 2</div>
</div>
```

> 💡 `space-x` and `space-y` add margin between children. `gap` (used with flex/grid) is usually cleaner — prefer `gap`.

---

## Module 5 — Sizing

### Width — `w-{size}`

```html
<!-- Fixed sizes (in scale) -->
<div class="w-4">16px</div>
<div class="w-16">64px</div>
<div class="w-32">128px</div>
<div class="w-64">256px</div>

<!-- Percentage -->
<div class="w-1/2">50%</div>
<div class="w-1/3">33.3%</div>
<div class="w-2/3">66.6%</div>
<div class="w-3/4">75%</div>
<div class="w-full">100%</div>

<!-- Viewport -->
<div class="w-screen">100vw — full viewport width</div>

<!-- Auto -->
<div class="w-auto">auto — fits content</div>

<!-- Min/Max -->
<div class="min-w-0">min-width: 0</div>
<div class="max-w-sm">max-width: 384px</div>
<div class="max-w-md">max-width: 448px</div>
<div class="max-w-lg">max-width: 512px</div>
<div class="max-w-xl">max-width: 576px</div>
<div class="max-w-2xl">max-width: 672px</div>
<div class="max-w-4xl">max-width: 896px</div>
<div class="max-w-6xl">max-width: 1152px</div>
<div class="max-w-7xl">max-width: 1280px</div>
```

### Height — `h-{size}`

```html
<div class="h-16">64px</div>
<div class="h-full">100% of parent</div>
<div class="h-screen">100vh — full screen</div>
<div class="h-auto">auto — fits content</div>
<div class="min-h-screen">min-height: 100vh</div>
```

> ⭐ **Most common pattern:** `max-w-7xl mx-auto px-6` — this is the standard container pattern used in every project.

```html
<div class="max-w-7xl mx-auto px-6">
  <!-- page content — centered with max width and side padding -->
</div>
```

---

## Module 6 — Flexbox

### Enable Flex — `flex`

```html
<div class="flex">
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
</div>
```

### Justify Content — `justify-{value}`

```html
<div class="flex justify-start">Left (default)</div>
<div class="flex justify-center">Center</div>
<div class="flex justify-end">Right</div>
<div class="flex justify-between">Space between — logo | links</div>
<div class="flex justify-around">Space around</div>
<div class="flex justify-evenly">Space evenly</div>
```

### Align Items — `items-{value}`

```html
<div class="flex items-start">Top</div>
<div class="flex items-center">Vertically centered ✅</div>
<div class="flex items-end">Bottom</div>
<div class="flex items-stretch">Stretch to height (default)</div>
```

### Flex Direction — `flex-{direction}`

```html
<div class="flex flex-row">Side by side (default)</div>
<div class="flex flex-col">Stacked vertically</div>
<div class="flex flex-row-reverse">Right to left</div>
<div class="flex flex-col-reverse">Bottom to top</div>
```

### Gap — `gap-{size}`

```html
<div class="flex gap-4">16px gap between all items</div>
<div class="flex gap-x-8 gap-y-4">Different horizontal and vertical gap</div>
<div class="flex gap-6">24px — most common</div>
```

### Flex Wrap — `flex-wrap`

```html
<div class="flex flex-wrap gap-3">
  <!-- items wrap to next line if they don't fit -->
  <span class="px-3 py-1 bg-blue-500 rounded-full">Tag 1</span>
  <span class="px-3 py-1 bg-blue-500 rounded-full">Tag 2</span>
  <span class="px-3 py-1 bg-blue-500 rounded-full">Tag 3</span>
</div>
```

### Flex Item Utilities

```html
<!-- flex-1: take up remaining space -->
<div class="flex">
  <div class="w-48">Sidebar</div>
  <div class="flex-1">Main content — fills rest</div>
</div>

<!-- flex-none: don't grow or shrink -->
<div class="flex-none w-16 h-16">Fixed size avatar</div>

<!-- self-align individual items -->
<div class="flex items-start">
  <div class="self-center">This one is centered</div>
  <div>This one is top aligned</div>
</div>
```

### Navbar with Flexbox — Full Example

```html
<nav class="flex items-center justify-between px-8 py-4 bg-gray-900 border-b border-gray-800">

  <!-- Logo -->
  <span class="text-xl font-bold text-white">MyBrand.</span>

  <!-- Links -->
  <ul class="flex items-center gap-8 list-none">
    <li><a href="#" class="text-gray-400 hover:text-white transition">Home</a></li>
    <li><a href="#" class="text-gray-400 hover:text-white transition">About</a></li>
    <li><a href="#" class="text-gray-400 hover:text-white transition">Projects</a></li>
  </ul>

  <!-- CTA Button -->
  <a href="#contact" class="px-5 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-500 transition">
    Contact Me
  </a>

</nav>
```

---

## Module 7 — Grid

### Enable Grid — `grid`

```html
<div class="grid">
  <!-- children become grid items -->
</div>
```

### Columns — `grid-cols-{n}`

```html
<div class="grid grid-cols-1">1 column</div>
<div class="grid grid-cols-2">2 equal columns</div>
<div class="grid grid-cols-3">3 equal columns</div>
<div class="grid grid-cols-4">4 equal columns</div>
<div class="grid grid-cols-12">12-column grid (like Bootstrap)</div>
```

### Gap in Grid

```html
<div class="grid grid-cols-3 gap-6">
  <div>Card 1</div>
  <div>Card 2</div>
  <div>Card 3</div>
</div>
```

### Column Span — `col-span-{n}`

```html
<div class="grid grid-cols-3 gap-4">
  <div class="col-span-2">Takes 2 of 3 columns</div>
  <div>Takes 1 column</div>
  <div class="col-span-3">Full width — spans all 3</div>
</div>
```

### Auto Responsive Grid — No Media Queries Needed!

```html
<!-- Creates as many columns as fit, each at least 280px wide -->
<div class="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-6">
  <div class="card">Card 1</div>
  <div class="card">Card 2</div>
  <div class="card">Card 3</div>
  <div class="card">Card 4</div>
</div>
```

> ⭐ Or better — use responsive prefixes (covered in Module 12):

```html
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  <!-- 1 col mobile, 2 col tablet, 3 col desktop -->
</div>
```

---

## Module 8 — Backgrounds & Borders

### Background Color — `bg-{color}-{shade}`

```html
<div class="bg-white">White</div>
<div class="bg-black">Black</div>
<div class="bg-gray-950">Very dark gray</div>
<div class="bg-gray-900">Dark gray</div>
<div class="bg-gray-800">Medium dark</div>
<div class="bg-blue-600">Blue</div>
<div class="bg-emerald-500">Emerald green</div>
<div class="bg-red-500">Red</div>
<div class="bg-transparent">Transparent</div>
```

### Background Gradient

```html
<!-- Direction + from + to -->
<div class="bg-gradient-to-r from-blue-600 to-purple-600">
  Left to right gradient
</div>

<div class="bg-gradient-to-br from-emerald-400 to-blue-600">
  Diagonal gradient
</div>

<!-- With middle stop -->
<div class="bg-gradient-to-r from-blue-600 via-purple-500 to-pink-500">
  Three color gradient
</div>
```

### Border

```html
<!-- Border width -->
<div class="border">1px border (default color)</div>
<div class="border-2">2px border</div>
<div class="border-4">4px border</div>
<div class="border-0">No border</div>

<!-- Border color -->
<div class="border border-gray-700">Gray border</div>
<div class="border border-blue-500">Blue border</div>
<div class="border border-white/20">White with 20% opacity</div>

<!-- Border sides -->
<div class="border-t">Top only</div>
<div class="border-b">Bottom only</div>
<div class="border-l">Left only</div>
<div class="border-r">Right only</div>
<div class="border-b border-gray-800">Bottom border — section divider</div>
```

### Border Radius — `rounded-{size}`

```html
<div class="rounded-sm">Slightly rounded — 2px</div>
<div class="rounded">Rounded — 4px</div>
<div class="rounded-md">Medium — 6px</div>
<div class="rounded-lg">Large — 8px</div>
<div class="rounded-xl">XL — 12px</div>
<div class="rounded-2xl">2XL — 16px</div>
<div class="rounded-3xl">3XL — 24px</div>
<div class="rounded-full">Pill / Circle — 9999px</div>
<div class="rounded-none">No rounding</div>
```

### Box Shadow — `shadow-{size}`

```html
<div class="shadow-sm">Small shadow</div>
<div class="shadow">Default shadow</div>
<div class="shadow-md">Medium shadow</div>
<div class="shadow-lg">Large shadow</div>
<div class="shadow-xl">XL shadow</div>
<div class="shadow-2xl">2XL shadow</div>
<div class="shadow-none">No shadow</div>

<!-- Colored shadow -->
<div class="shadow-lg shadow-blue-500/20">Blue tinted shadow</div>
```

### Opacity — `opacity-{value}`

```html
<div class="opacity-100">Fully visible</div>
<div class="opacity-75">75% visible</div>
<div class="opacity-50">50% visible</div>
<div class="opacity-25">25% visible</div>
<div class="opacity-0">Invisible (still takes space)</div>
```

---

## Module 9 — Display & Position

### Display

```html
<div class="block">Block — full width</div>
<span class="inline">Inline — stays in line</span>
<div class="inline-block">Inline but can have width/height</div>
<div class="hidden">Hidden — display: none</div>
<div class="flex">Flex container</div>
<div class="grid">Grid container</div>
<div class="inline-flex">Inline flex</div>
```

### Position

```html
<!-- Relative — normal flow, reference point for children -->
<div class="relative">
  Parent

  <!-- Absolute — positioned relative to parent -->
  <span class="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
    NEW
  </span>
</div>

<!-- Fixed — fixed to viewport, doesn't scroll -->
<nav class="fixed top-0 left-0 w-full z-50 bg-gray-900">
  Fixed Navbar
</nav>

<!-- Sticky — scrolls then sticks -->
<nav class="sticky top-0 z-50 bg-gray-900">
  Sticky Navbar
</nav>
```

### Z-Index — `z-{value}`

```html
<div class="z-0">z-index: 0</div>
<div class="z-10">z-index: 10</div>
<div class="z-20">z-index: 20</div>
<div class="z-50">z-index: 50</div>
<div class="z-[100]">z-index: 100 (arbitrary value)</div>
```

### Overflow

```html
<div class="overflow-hidden">No scrollbar, clips content</div>
<div class="overflow-auto">Scrollbar only when needed</div>
<div class="overflow-scroll">Always show scrollbar</div>
<div class="overflow-x-hidden">Hide horizontal overflow</div>
```

### Centering Patterns

```html
<!-- Center with flex -->
<div class="flex items-center justify-center h-screen">
  <div>Perfectly centered!</div>
</div>

<!-- Center with absolute -->
<div class="relative h-64">
  <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
    Absolute center
  </div>
</div>

<!-- Center block element horizontally -->
<div class="max-w-4xl mx-auto">Centered container</div>
```

---

## Module 10 — Hover, Focus & States

Tailwind uses **variant prefixes** for interactive states. Format: `{state}:{utility}`

### Hover State — `hover:`

```html
<!-- Color change on hover -->
<button class="bg-blue-600 hover:bg-blue-500">Hover me</button>
<a class="text-gray-400 hover:text-white">Link</a>

<!-- Border on hover -->
<div class="border border-gray-800 hover:border-blue-500">Card</div>

<!-- Scale on hover -->
<img class="hover:scale-105 transition" src="photo.jpg" />

<!-- Shadow on hover -->
<div class="shadow-md hover:shadow-xl transition">Card</div>

<!-- Opacity on hover -->
<button class="opacity-80 hover:opacity-100 transition">Button</button>
```

### Focus State — `focus:`

```html
<!-- Input focus ring -->
<input
  class="border border-gray-700 bg-gray-900 px-4 py-2 rounded-lg
         focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
  placeholder="Email"
/>
```

### Active State — `active:`

```html
<button class="bg-blue-600 hover:bg-blue-500 active:bg-blue-700">
  Click Me
</button>
```

### Disabled State — `disabled:`

```html
<button
  disabled
  class="bg-blue-600 text-white px-6 py-2 rounded
         disabled:opacity-50 disabled:cursor-not-allowed"
>
  Submit
</button>
```

### Group Hover — hover parent to affect children

```html
<!-- Add `group` to parent, `group-hover:` to children -->
<div class="group flex items-center gap-3 cursor-pointer">
  <span class="text-gray-400 group-hover:text-white transition">Home</span>
  <!-- Arrow appears on parent hover -->
  <span class="opacity-0 group-hover:opacity-100 transition">→</span>
</div>
```

### Peer — sibling state control

```html
<!-- Input state affects sibling label -->
<input class="peer border border-gray-700 rounded px-3 py-2" type="email" />
<p class="peer-invalid:block hidden text-red-400 text-sm mt-1">Invalid email</p>
```

---

## Module 11 — Transitions & Animations

### Transition — `transition`

```html
<!-- transition all properties -->
<div class="transition">Transitions all properties</div>

<!-- specific properties -->
<div class="transition-colors">Colors only</div>
<div class="transition-transform">Transform only</div>
<div class="transition-opacity">Opacity only</div>
<div class="transition-shadow">Shadow only</div>
<div class="transition-all">All properties</div>
```

### Duration — `duration-{ms}`

```html
<div class="transition duration-75">75ms — very fast</div>
<div class="transition duration-150">150ms — fast</div>
<div class="transition duration-300">300ms — default, smooth</div>
<div class="transition duration-500">500ms — slow</div>
<div class="transition duration-700">700ms — very slow</div>
<div class="transition duration-1000">1000ms — one second</div>
```

### Easing — `ease-{type}`

```html
<div class="transition ease-linear">Constant speed</div>
<div class="transition ease-in">Starts slow, ends fast</div>
<div class="transition ease-out">Starts fast, ends slow</div>
<div class="transition ease-in-out">Slow start and end — most natural</div>
```

### Transform

```html
<!-- Translate (move) -->
<div class="hover:-translate-y-1">Move up 4px on hover</div>
<div class="hover:-translate-y-2">Move up 8px on hover</div>
<div class="hover:translate-x-2">Move right on hover</div>

<!-- Scale (zoom) -->
<div class="hover:scale-105">Zoom in slightly</div>
<div class="hover:scale-110">More zoom</div>
<div class="hover:scale-95">Shrink on hover</div>

<!-- Rotate -->
<div class="hover:rotate-6">Rotate 6 degrees</div>
<div class="hover:rotate-180">Flip 180 degrees</div>
<div class="hover:-rotate-6">Rotate -6 degrees</div>
```

### Built-in Animations

```html
<div class="animate-spin">Spinning loader</div>
<div class="animate-ping">Ping / ripple effect</div>
<div class="animate-pulse">Pulsing (skeleton loader)</div>
<div class="animate-bounce">Bouncing arrow</div>
<div class="animate-none">No animation</div>
```

### Full Card Hover Effect

```html
<div class="
  bg-gray-900
  border border-gray-800
  rounded-xl
  p-6
  transition-all duration-300 ease-in-out
  hover:-translate-y-2
  hover:border-blue-500
  hover:shadow-xl hover:shadow-blue-500/10
  cursor-pointer
">
  <h3 class="text-white font-semibold text-lg mb-2">Project Title</h3>
  <p class="text-gray-400 text-sm">Project description goes here.</p>
</div>
```

---

## Module 12 — Responsive Design

Tailwind uses a **mobile-first** approach. Classes apply from the breakpoint and above.

### Breakpoints

| Prefix | Min Width | Device |
|--------|----------|--------|
| (none) | 0px | Mobile — always applies |
| `sm:` | 640px | Small tablet |
| `md:` | 768px | Tablet |
| `lg:` | 1024px | Laptop |
| `xl:` | 1280px | Desktop |
| `2xl:` | 1536px | Large desktop |

### How It Works

```html
<!-- Mobile: 1 col → Tablet: 2 cols → Desktop: 3 cols -->
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  <div>Card</div>
  <div>Card</div>
  <div>Card</div>
</div>

<!-- Mobile: column → Desktop: row -->
<div class="flex flex-col md:flex-row gap-6">
  <div>Left</div>
  <div>Right</div>
</div>

<!-- Hide on mobile, show on desktop -->
<nav class="hidden md:flex gap-6">
  <a href="#">Link</a>
</nav>

<!-- Show on mobile only (hamburger menu) -->
<button class="md:hidden">☰</button>

<!-- Responsive text size -->
<h1 class="text-2xl md:text-4xl lg:text-6xl font-bold">
  Responsive Heading
</h1>

<!-- Responsive padding -->
<section class="px-4 md:px-8 lg:px-16 py-12 md:py-20">
  Content
</section>
```

### Responsive Navbar — Full Example

```html
<nav class="flex items-center justify-between px-6 py-4 bg-gray-900">
  <span class="text-xl font-bold text-white">Brand.</span>

  <!-- Desktop links — hidden on mobile -->
  <ul class="hidden md:flex gap-8 list-none">
    <li><a href="#" class="text-gray-400 hover:text-white transition">Home</a></li>
    <li><a href="#" class="text-gray-400 hover:text-white transition">About</a></li>
    <li><a href="#" class="text-gray-400 hover:text-white transition">Projects</a></li>
  </ul>

  <!-- Mobile hamburger — hidden on desktop -->
  <button class="md:hidden text-gray-400 hover:text-white text-2xl">
    ☰
  </button>
</nav>
```

---

## Module 13 — Dark Mode

### Setup — `darkMode: 'class'` in config

```javascript
// tailwind.config.js
export default {
  darkMode: 'class', // toggle dark mode by adding 'dark' class to <html>
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  // ...
}
```

### Using `dark:` Prefix

```html
<div class="bg-white dark:bg-gray-950">
  <h1 class="text-gray-900 dark:text-white">Heading</h1>
  <p class="text-gray-600 dark:text-gray-400">Paragraph</p>
  <div class="border border-gray-200 dark:border-gray-800">Card</div>
</div>
```

### Toggle Dark Mode with JavaScript

```javascript
// Toggle
const toggleDark = () => {
  document.documentElement.classList.toggle('dark');
}

// Save preference
const enableDark = () => {
  document.documentElement.classList.add('dark');
  localStorage.setItem('theme', 'dark');
}

const enableLight = () => {
  document.documentElement.classList.remove('dark');
  localStorage.setItem('theme', 'light');
}

// On page load, apply saved preference
if (localStorage.getItem('theme') === 'dark' ||
    (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
  document.documentElement.classList.add('dark');
}
```

### Dark Mode Card Example

```html
<div class="
  bg-white dark:bg-gray-900
  border border-gray-200 dark:border-gray-800
  rounded-xl p-6
  shadow-sm dark:shadow-none
">
  <h3 class="text-gray-900 dark:text-white font-semibold">Card Title</h3>
  <p class="text-gray-600 dark:text-gray-400 mt-2 text-sm">Card description here.</p>
  <button class="
    mt-4 px-4 py-2 rounded-lg text-sm font-medium
    bg-blue-600 hover:bg-blue-500
    dark:bg-blue-500 dark:hover:bg-blue-400
    text-white transition
  ">
    Learn More
  </button>
</div>
```

---

## Module 14 — Custom Configuration

### tailwind.config.js — Extend the Theme

```javascript
/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./index.html"],

  theme: {
    extend: {
      // Custom colors
      colors: {
        brand: {
          50:  '#f0fdf4',
          100: '#dcfce7',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          900: '#14532d',
          950: '#052e16',
        },
        dark: {
          bg:      '#0a0a0a',
          surface: '#111111',
          border:  '#2a2a2a',
        }
      },

      // Custom fonts
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
        display: ['Sora', 'sans-serif'],
      },

      // Custom spacing
      spacing: {
        '18': '72px',
        '88': '352px',
        '128': '512px',
      },

      // Custom border radius
      borderRadius: {
        '4xl': '2rem',
      },

      // Custom animations
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.4s ease-out',
      },

      keyframes: {
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%':   { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },

      // Custom screens (breakpoints)
      screens: {
        'xs': '480px',  // custom small breakpoint
        // sm, md, lg, xl, 2xl are already built in
      },
    },
  },

  plugins: [],
}
```

### Using Custom Values

```html
<!-- Custom color -->
<div class="bg-brand-500 text-dark-bg">Brand colored!</div>
<div class="bg-dark-surface border border-dark-border">Dark card</div>

<!-- Custom font -->
<h1 class="font-display text-4xl">Display heading</h1>

<!-- Custom animation -->
<div class="animate-fade-in">Fades in!</div>
<div class="animate-slide-up">Slides up!</div>
```

### Arbitrary Values — `[value]`

When you need a one-off value not in the scale:

```html
<!-- Exact pixel values -->
<div class="w-[340px]">Exactly 340px wide</div>
<div class="mt-[72px]">Exactly 72px top margin</div>
<div class="text-[13px]">Exactly 13px font</div>

<!-- Custom colors -->
<div class="bg-[#1a1a2e]">Custom dark blue</div>
<div class="text-[#00c48c]">Custom green</div>
<div class="border-[#2a2a2a]">Custom border</div>

<!-- Custom grid template -->
<div class="grid grid-cols-[250px_1fr_200px]">Sidebar | Main | Widget</div>

<!-- CSS calc -->
<div class="h-[calc(100vh-80px)]">Full height minus navbar</div>
```

---

## Module 15 — Reusable Components

### `@apply` — Extract Repeated Classes into CSS

When you have classes you repeat many times, use `@apply` in your CSS:

```css
/* index.css */
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer components {
  /* Button variants */
  .btn {
    @apply px-5 py-2.5 rounded-lg font-medium text-sm transition cursor-pointer;
  }

  .btn-primary {
    @apply btn bg-blue-600 text-white hover:bg-blue-500;
  }

  .btn-secondary {
    @apply btn bg-gray-800 text-white hover:bg-gray-700 border border-gray-700;
  }

  .btn-danger {
    @apply btn bg-red-600 text-white hover:bg-red-500;
  }

  .btn-outline {
    @apply btn border border-blue-600 text-blue-400 hover:bg-blue-600 hover:text-white;
  }

  /* Card */
  .card {
    @apply bg-gray-900 border border-gray-800 rounded-xl p-6 transition-all duration-300;
  }

  .card-hover {
    @apply card hover:-translate-y-1 hover:border-blue-500 hover:shadow-lg cursor-pointer;
  }

  /* Input */
  .input {
    @apply w-full px-4 py-2.5 bg-gray-900 border border-gray-700 rounded-lg text-white
           placeholder-gray-500 focus:outline-none focus:border-blue-500
           focus:ring-2 focus:ring-blue-500/20 transition;
  }

  /* Badge */
  .badge {
    @apply inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium;
  }
  .badge-blue  { @apply badge bg-blue-500/10 text-blue-400 border border-blue-500/20; }
  .badge-green { @apply badge bg-green-500/10 text-green-400 border border-green-500/20; }
  .badge-red   { @apply badge bg-red-500/10 text-red-400 border border-red-500/20; }
}
```

```html
<!-- Now use clean class names -->
<button class="btn-primary">Submit</button>
<button class="btn-secondary">Cancel</button>
<div class="card-hover">...</div>
<input class="input" placeholder="Email" />
<span class="badge-blue">New</span>
<span class="badge-green">Active</span>
```

> 💡 **When to use `@apply` vs inline classes?**
> - **Inline classes** — for one-time layouts, page sections, unique styles
> - **`@apply`** — for repeated UI components like buttons, inputs, cards, badges

---

## Module 16 — Real-World Projects

### Project 1 — Hero Section

```html
<section class="min-h-screen flex flex-col items-center justify-center text-center px-6 bg-gray-950">

  <!-- Badge -->
  <span class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium
               bg-blue-500/10 text-blue-400 border border-blue-500/20 mb-6">
    <span class="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse"></span>
    Available for work
  </span>

  <!-- Heading -->
  <h1 class="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
    Hi, I'm
    <span class="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
      Rahul Sharma
    </span>
  </h1>

  <!-- Subheading -->
  <p class="text-lg md:text-xl text-gray-400 max-w-2xl mb-10">
    Full Stack Developer building fast, clean, and scalable web applications
    with the MERN stack.
  </p>

  <!-- CTA Buttons -->
  <div class="flex flex-col sm:flex-row gap-4">
    <a href="#projects"
       class="px-8 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-semibold
              transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-500/20">
      View Projects
    </a>
    <a href="#contact"
       class="px-8 py-3 border border-gray-700 hover:border-gray-500 text-gray-300
              hover:text-white rounded-xl font-semibold transition-all duration-300">
      Contact Me
    </a>
  </div>

</section>
```

---

### Project 2 — Project Card

```html
<div class="group bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden
            transition-all duration-300 hover:-translate-y-2 hover:border-gray-600
            hover:shadow-2xl hover:shadow-black/40">

  <!-- Image -->
  <div class="relative overflow-hidden h-48">
    <img src="project.jpg" alt="Project"
         class="w-full h-full object-cover transition duration-500 group-hover:scale-105" />
    <div class="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent"></div>
  </div>

  <!-- Content -->
  <div class="p-6">
    <!-- Tags -->
    <div class="flex flex-wrap gap-2 mb-4">
      <span class="px-2 py-1 bg-blue-500/10 text-blue-400 text-xs rounded-md border border-blue-500/20">React</span>
      <span class="px-2 py-1 bg-emerald-500/10 text-emerald-400 text-xs rounded-md border border-emerald-500/20">Node.js</span>
      <span class="px-2 py-1 bg-purple-500/10 text-purple-400 text-xs rounded-md border border-purple-500/20">MongoDB</span>
    </div>

    <h3 class="text-white font-semibold text-lg mb-2">Project Name</h3>
    <p class="text-gray-400 text-sm leading-relaxed mb-5">
      Brief description of the project, what it does and what tech was used.
    </p>

    <!-- Links -->
    <div class="flex gap-3">
      <a href="#" class="flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700
                         text-gray-300 hover:text-white text-sm rounded-lg transition">
        GitHub
      </a>
      <a href="#" class="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500
                         text-white text-sm rounded-lg transition">
        Live Demo
      </a>
    </div>
  </div>
</div>
```

---

### Project 3 — Contact Form

```html
<section class="py-20 px-6 bg-gray-950">
  <div class="max-w-2xl mx-auto">

    <h2 class="text-3xl md:text-4xl font-bold text-white mb-2">Get In Touch</h2>
    <p class="text-gray-400 mb-10">Have a project in mind? Let's talk.</p>

    <form class="space-y-6">
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label class="block text-sm text-gray-400 mb-2">Your Name</label>
          <input type="text" placeholder="Rahul Sharma"
                 class="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-xl text-white
                        placeholder-gray-600 focus:outline-none focus:border-blue-500
                        focus:ring-2 focus:ring-blue-500/20 transition" />
        </div>
        <div>
          <label class="block text-sm text-gray-400 mb-2">Email Address</label>
          <input type="email" placeholder="rahul@email.com"
                 class="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-xl text-white
                        placeholder-gray-600 focus:outline-none focus:border-blue-500
                        focus:ring-2 focus:ring-blue-500/20 transition" />
        </div>
      </div>

      <div>
        <label class="block text-sm text-gray-400 mb-2">Message</label>
        <textarea rows="5" placeholder="Tell me about your project..."
                  class="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-xl text-white
                         placeholder-gray-600 focus:outline-none focus:border-blue-500
                         focus:ring-2 focus:ring-blue-500/20 transition resize-none"></textarea>
      </div>

      <button type="submit"
              class="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold
                     rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/20
                     active:scale-[0.99]">
        Send Message
      </button>
    </form>
  </div>
</section>
```

---

### Project 4 — Skill Badges Section

```html
<section class="py-16 px-6 bg-gray-950">
  <div class="max-w-4xl mx-auto">
    <h2 class="text-3xl font-bold text-white mb-8">Skills</h2>

    <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">

      <!-- Each Skill Card -->
      <div class="flex items-center gap-3 p-4 bg-gray-900 border border-gray-800
                  rounded-xl hover:border-blue-500/50 transition group">
        <div class="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center
                    group-hover:bg-blue-500/20 transition">
          <span class="text-blue-400 text-lg">⚛️</span>
        </div>
        <div>
          <p class="text-white text-sm font-medium">React</p>
          <p class="text-gray-500 text-xs">Frontend</p>
        </div>
      </div>

      <!-- Repeat for each skill... -->
      <div class="flex items-center gap-3 p-4 bg-gray-900 border border-gray-800
                  rounded-xl hover:border-emerald-500/50 transition group">
        <div class="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center
                    group-hover:bg-emerald-500/20 transition">
          <span class="text-emerald-400 text-lg">🟢</span>
        </div>
        <div>
          <p class="text-white text-sm font-medium">Node.js</p>
          <p class="text-gray-500 text-xs">Backend</p>
        </div>
      </div>

    </div>
  </div>
</section>
```

---

## ⚡ Quick Reference Cheat Sheet

```
TYPOGRAPHY
──────────────────────────────────────
text-xs sm base lg xl 2xl 3xl 4xl 5xl 6xl
font-thin light normal medium semibold bold extrabold
text-center left right
text-gray-400  text-white  text-blue-500
uppercase lowercase capitalize truncate

SPACING (1 unit = 4px)
──────────────────────────────────────
p-{n}   px-{n}   py-{n}   pt-{n} pb-{n} pl-{n} pr-{n}
m-{n}   mx-{n}   my-{n}   mt-{n} mb-{n}    mx-auto
gap-{n}   space-x-{n}   space-y-{n}

SIZING
──────────────────────────────────────
w-full  w-screen  w-1/2  w-auto  w-[340px]
h-screen  h-full  h-auto  min-h-screen
max-w-sm md lg xl 2xl 4xl 6xl 7xl

FLEXBOX
──────────────────────────────────────
flex  flex-col  flex-row  flex-wrap
justify-start center end between around evenly
items-start center end stretch
gap-{n}  flex-1  flex-none

GRID
──────────────────────────────────────
grid  grid-cols-{1-12}  gap-{n}
col-span-{n}  col-span-full
grid-cols-1 md:grid-cols-2 lg:grid-cols-3

BACKGROUNDS & BORDERS
──────────────────────────────────────
bg-gray-900  bg-blue-600  bg-transparent
bg-gradient-to-r from-blue-600 to-purple-600
border  border-2  border-gray-700  border-blue-500
rounded  rounded-md lg xl 2xl full  rounded-none
shadow  shadow-md lg xl 2xl  shadow-blue-500/20

DISPLAY & POSITION
──────────────────────────────────────
block  inline  inline-block  hidden  flex  grid
relative  absolute  fixed  sticky
top-0  left-0  right-0  bottom-0
z-10  z-50  z-[100]
overflow-hidden  overflow-auto

STATES
──────────────────────────────────────
hover:  focus:  active:  disabled:
group  group-hover:   peer  peer-invalid:

TRANSITIONS
──────────────────────────────────────
transition  transition-all  transition-colors  transition-transform
duration-150  duration-300  duration-500
ease-in  ease-out  ease-in-out
hover:-translate-y-1  hover:scale-105  hover:rotate-6
animate-spin  animate-pulse  animate-bounce  animate-ping

RESPONSIVE (mobile-first)
──────────────────────────────────────
sm:  (640px+)
md:  (768px+)
lg:  (1024px+)
xl:  (1280px+)
2xl: (1536px+)

DARK MODE
──────────────────────────────────────
dark:bg-gray-950  dark:text-white  dark:border-gray-800

ARBITRARY VALUES
──────────────────────────────────────
w-[340px]  text-[13px]  bg-[#1a1a2e]  mt-[72px]
h-[calc(100vh-80px)]  grid-cols-[250px_1fr]
```

---

*📌 Last Updated: June 2026 | Web Development Workshop*  
*🎯 16 Modules | Full utility reference | 4 Real-world project examples*