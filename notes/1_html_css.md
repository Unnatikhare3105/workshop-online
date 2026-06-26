# 🌐 HTML + CSS — Complete Notes
### Web Development Workshop | Foundation Level
> **Flow:** Structure → Content → Layout → Styling → Design Effects → Responsive  
> **Style:** Concept → What it does → When to use → Code Example

---

## 📋 Table of Contents

| # | Topic | Tags / Properties |
|---|-------|-------------------|
| **HTML** | | |
| 1 | [Document Setup](#group-1--document-setup) | `!DOCTYPE`, `html`, `head`, `title`, `body` |
| 2 | [Content Tags](#group-2--content-tags) | `h1–h3`, `p`, `span`, `img` |
| 3 | [Layout Tags](#group-3--layout-tags) | `div`, `section`, `nav`, `header`, `footer` |
| 4 | [List & Link](#group-4--list--link) | `ul`, `li`, `a` |
| 5 | [Form Basics](#group-5--form-basics) | `form`, `input`, `textarea`, `button`, `label` |
| **CSS** | | |
| 6 | [Typography & Color](#group-6--typography--color) | `color`, `background-color`, `font-size`, `font-weight`, `text-align`, `font-family` |
| 7 | [Box Model](#group-7--box-model) | `margin`, `padding`, `border`, `width`, `height`, `box-sizing` |
| 8 | [Flexbox Layout](#group-8--flexbox-layout) | `display:flex`, `justify-content`, `align-items`, `flex-direction`, `gap`, `flex-wrap` |
| 9 | [CSS Grid Layout](#group-9--css-grid-layout) | `display:grid`, `grid-template-columns`, `grid-template-rows`, `grid-column`, `gap` |
| 10 | [Display & Position](#group-10--display--position) | `block`, `inline`, `relative`, `absolute`, `fixed`, `sticky` |
| 11 | [Design & Effects](#group-11--design--effects) | `border-radius`, `box-shadow`, `opacity`, `transition`, `transform`, `:hover`, `cursor` |
| 12 | [Responsive Design](#group-12--responsive-design--media-queries) | `@media`, `rem/em`, `vw/vh`, `clamp()`, `min/max-width` |
| 13 | [CSS Variables](#group-13--css-variables) | `--variable`, `var()`, `:root` |

---

## ═══ HTML — HyperText Markup Language ═══
> HTML tags form the **skeleton** of a webpage. Each tag has a specific job — structure, content, or forms.

---

## Group 1 — Document Setup

These 5 tags form the **minimum required structure** of every HTML file. Without these, the browser can't render the page correctly.

---

### 01. `<!DOCTYPE html>`

**What it is:** Not a tag — it's a **declaration** that tells the browser which version of HTML you're using.

**Why it matters:**
- Must be the **very first line** of every HTML file — nothing above it
- Tells the browser: *"This is an HTML5 document"*
- Without it, browsers go into "quirks mode" and render things inconsistently across Chrome, Firefox, Safari

```html
<!DOCTYPE html>
```

> 💡 **Rule:** One per file, always first line, no closing tag needed.

---

### 02. `<html>`

**What it is:** The **root container** — every single piece of HTML code lives inside this tag.

**Why it matters:**
- The outermost wrapper of the entire webpage
- `lang="en"` attribute tells browsers and screen readers what language the page is in (important for accessibility and SEO)
- Every file has **only one** `<html>` tag

```html
<html lang="en">
  <!-- everything goes here -->
</html>
```

---

### 03. `<head>`

**What it is:** The **invisible settings area** of the page — not shown on screen, but controls how the page behaves.

**What goes inside `<head>`:**
- Page title (shown in browser tab)
- Link to CSS files
- Google Fonts import
- Meta tags (for SEO, mobile responsiveness)
- Favicon link

```html
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>My Portfolio</title>
  <link rel="stylesheet" href="style.css" />
</head>
```

> 💡 **`meta charset="UTF-8"`** — allows special characters like ₹, é, © to display correctly.  
> 💡 **`meta name="viewport"`** — makes the page responsive on mobile phones.

---

### 04. `<title>`

**What it is:** Sets the **name shown in the browser tab**.

**Why it matters:**
- Shows up in the browser tab
- Shows up in **Google search results** as the clickable headline
- Each page should have a **distinct, meaningful title**

```html
<head>
  <title>Rahul Sharma | Portfolio</title>
</head>
```

---

### 05. `<body>`

**What it is:** Everything **visible on screen** goes here — text, images, buttons, forms, everything.

**Rules:**
- A page has **only one** `<body>`
- Comes after `<head>`, inside `<html>`
- All your sections, navbars, cards — all of it lives here

```html
<body>
  <nav>...</nav>
  <section>...</section>
  <footer>...</footer>
</body>
```

---

### Full Boilerplate — Start Every Project With This

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Page Title</title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>

  <!-- your content here -->

</body>
</html>
```

> ⭐ **VS Code Shortcut:** Type `!` and press `Tab` — it auto-generates this entire boilerplate!

---

## Group 2 — Content Tags

These tags are used for **displaying text and images** — the actual content people read and see.

---

### 06. `<h1>` — Main Heading

**What it is:** The **biggest, most important heading** on the page.

- Use it for the **hero title** — your name, page title, main message
- A page should have **only one `<h1>`** (important for SEO)
- Bold and large by default

```html
<h1>Rahul Sharma</h1>
<h1>Web Development Workshop</h1>
```

---

### 07. `<h2>` — Section Heading

**What it is:** A **section-level heading** — smaller than `<h1>`.

- Used when dividing the page into parts — About, Skills, Projects, Contact
- Can be used **multiple times** on one page
- Search engines use `<h2>` to understand page structure

```html
<h2>About Me</h2>
<h2>My Projects</h2>
<h2>Contact</h2>
```

---

### 08. `<h3>` — Sub-Section Heading

**What it is:** A **sub-heading** — for parts within a section.

- Perfect for card titles, sub-topics, feature names
- H1 → H2 → H3 — this is the **heading hierarchy**
- H4, H5, H6 also exist but are rarely needed by beginners

```html
<h3>JavaScript Project</h3>
<h3>Frontend Skills</h3>
```

---

### 09. `<p>` — Paragraph

**What it is:** The most common tag for **normal block text**.

- Each `<p>` automatically gets **space above and below** it
- Used for descriptions, bios, article content, any multi-word text
- It's a **block element** — takes up the full line width

```html
<p>I am a full stack web developer with a passion for building clean, fast websites.</p>
<p>This workshop covers everything from HTML basics to AI integration.</p>
```

---

### 10. `<span>` — Inline Text Wrapper

**What it is:** Used to **style a small piece of text** without breaking the line flow.

- **Inline element** — stays inside the same line, doesn't cause a line break
- Doesn't do anything visually on its own — needs CSS to be useful
- Use it when you want to highlight or color **one word or phrase**

```html
<p>My name is <span class="highlight">Rahul</span> and I build websites.</p>
<p>Status: <span class="green">Active</span></p>
```

> 💡 `<span>` is to text what `<div>` is to layout — a neutral wrapper.

---

### 11. `<img>` — Image

**What it is:** Embeds an **image** into the page.

**Important attributes:**
- `src` — path to the image file (required)
- `alt` — text description of the image (required for accessibility & SEO)
- `width` / `height` — optional size control (usually done in CSS)

**Self-closing tag** — no closing tag needed.

```html
<!-- Local image -->
<img src="./images/profile.jpg" alt="Rahul's profile photo" />

<!-- Online image -->
<img src="https://example.com/photo.jpg" alt="Workshop banner" />

<!-- Styling in CSS -->
<img src="photo.jpg" alt="Profile" class="profile-pic" />
```

```css
/* In CSS */
.profile-pic {
  width: 150px;
  height: 150px;
  border-radius: 50%;   /* makes it circular */
  object-fit: cover;    /* crops without stretching */
}
```

> ⭐ **Always write `alt` text** — it shows when the image doesn't load, and helps visually impaired users.  
> 💡 **`object-fit: cover`** — most important property for images. Keeps the image filling its box without distortion.

---

## Group 3 — Layout Tags

These tags are used to **divide and organize the page into sections**. They work like boxes that hold other elements.

---

### 12. `<div>` — Generic Container

**What it is:** The **most-used HTML tag** — a generic block container.

- Doesn't add any visual design on its own
- Works once CSS is applied — it becomes a card, a row, a navbar, anything
- **Block element** — takes up full width by default
- Use it when no other semantic tag fits

```html
<div class="card">
  <h3>Project Name</h3>
  <p>Description of the project.</p>
</div>

<div class="navbar">
  <div class="logo">MyBrand</div>
  <div class="links">...</div>
</div>
```

---

### 13. `<section>` — Semantic Section

**What it is:** A **meaningful block** of the page — like About, Projects, Contact.

- Works just like `<div>` but is more **semantic** (meaningful)
- Browsers and screen readers recognize it as a proper section
- Professional code **prefers `<section>` over `<div>`** where it fits

```html
<section id="about">
  <h2>About Me</h2>
  <p>...</p>
</section>

<section id="projects">
  <h2>My Projects</h2>
  ...
</section>
```

---

### 14. `<nav>` — Navigation Bar

**What it is:** A tag **specially for navigation links**.

- Holds links that take you to different sections or pages
- Browsers and screen readers treat it as the navigation landmark
- Usually placed at the **top of the page** or in a sidebar

```html
<nav>
  <ul>
    <li><a href="#home">Home</a></li>
    <li><a href="#about">About</a></li>
    <li><a href="#projects">Projects</a></li>
    <li><a href="#contact">Contact</a></li>
  </ul>
</nav>
```

---

### 15. `<header>` — Page or Section Header

**What it is:** The **top area** of the page or a section — typically contains the navbar, logo, and hero content.

```html
<header>
  <nav>...</nav>
  <h1>Welcome to My Portfolio</h1>
</header>
```

---

### 16. `<footer>` — Page Footer

**What it is:** The **bottom area** of the page — typically contains copyright, links, social media.

```html
<footer>
  <p>© 2025 Rahul Sharma. All rights reserved.</p>
  <a href="https://github.com/rahul">GitHub</a>
</footer>
```

> 💡 **Semantic Tags Summary:**
> `<header>` = top area | `<nav>` = links | `<section>` = page part | `<footer>` = bottom area | `<div>` = everything else

---

## Group 4 — List & Link

---

### 17. `<ul>` — Unordered List

**What it is:** A list where **items don't need numbering** — bullet points by default.

- Acts as the **wrapper** for `<li>` items
- Bullet points can be removed with CSS (`list-style: none`)
- **Navbar links are always built with `<ul>` + `<li>` + `<a>`**

---

### 18. `<li>` — List Item

**What it is:** A **single item** inside a list.

- Always written inside `<ul>` (or `<ol>` for numbered lists)
- Can hold anything inside — text, a link, an image
- In a navbar, each link sits inside its own `<li>`

```html
<!-- Skill list -->
<ul>
  <li>HTML</li>
  <li>CSS</li>
  <li>JavaScript</li>
</ul>

<!-- Navbar -->
<nav>
  <ul>
    <li><a href="#home">Home</a></li>
    <li><a href="#about">About</a></li>
  </ul>
</nav>
```

---

### 19. `<a>` — Anchor / Hyperlink

**What it is:** Creates a **clickable link** — takes you to another page, section, or URL.

**Key attributes:**
- `href` — where the link goes (required)
- `target="_blank"` — opens in a new tab
- `href="#about"` — jumps to a section on the **same page**

```html
<!-- External link -->
<a href="https://github.com/rahul" target="_blank">My GitHub</a>

<!-- Same page section jump -->
<a href="#projects">View Projects</a>

<!-- Email link -->
<a href="mailto:rahul@email.com">Email Me</a>
```

```css
/* Remove default underline */
a {
  text-decoration: none;
  color: inherit;
}
```

---

## Group 5 — Form Basics

Forms are used to **collect input from the user** — contact forms, login, search, etc.

---

### 20. `<form>` — Form Container

**What it is:** The **wrapper** for all form elements.

- All inputs, textareas, buttons go inside `<form>`
- On submit, data is sent somewhere (a server, an email, etc.)
- `action` — where to send data | `method` — how to send (GET/POST)

```html
<form action="/submit" method="POST">
  <!-- inputs go here -->
</form>
```

---

### 21. `<label>` — Input Label

**What it is:** A **text label** linked to an input — tells the user what to fill in.

- `for` attribute must match the `id` of the input it belongs to
- Clicking the label **focuses the input** — better UX
- Important for **accessibility** — screen readers read it aloud

```html
<label for="email">Email Address</label>
<input type="email" id="email" />
```

---

### 22. `<input>` — Single-Line Input

**What it is:** A **single-line box** where the user types.

**Key `type` values:**
| type | What it does |
|------|-------------|
| `text` | Normal text input |
| `email` | Email validation built-in |
| `password` | Hides characters |
| `number` | Only numbers allowed |
| `checkbox` | Tick box |
| `radio` | Choose one option |
| `file` | File upload |
| `date` | Date picker |

**Self-closing tag** — no closing tag.

```html
<input type="text"     placeholder="Your name"     />
<input type="email"    placeholder="Your email"    />
<input type="password" placeholder="Password"      />
<input type="number"   placeholder="Your age"      />
```

---

### 23. `<textarea>` — Multi-Line Input

**What it is:** A **resizable, multi-line input** — used when longer text needs to be entered.

- Used for the "Message" field in contact forms
- `rows` and `cols` set its default size
- User can resize it by dragging the corner

```html
<textarea rows="5" cols="40" placeholder="Type your message here..."></textarea>
```

---

### 24. `<button>` — Clickable Button

**What it is:** Creates a **clickable button**.

- `type="submit"` — submits the form
- `type="button"` — triggers JavaScript, doesn't submit the form
- Can hold text, icons, or both inside

```html
<!-- Submit form -->
<button type="submit">Send Message</button>

<!-- JS action (no form submit) -->
<button type="button" onclick="doSomething()">Click Me</button>
```

---

### Full Contact Form Example

```html
<section id="contact">
  <h2>Contact Me</h2>

  <form action="/submit" method="POST">
    <label for="name">Your Name</label>
    <input type="text" id="name" placeholder="Rahul Sharma" required />

    <label for="email">Email Address</label>
    <input type="email" id="email" placeholder="rahul@email.com" required />

    <label for="message">Message</label>
    <textarea id="message" rows="5" placeholder="Your message..." required></textarea>

    <button type="submit">Send Message</button>
  </form>
</section>
```

---

## ═══ CSS — Cascading Style Sheets ═══
> CSS gives HTML elements their **color, size, position, and animation**. HTML is the structure, CSS is its outfit.

### How to Connect CSS to HTML

```html
<!-- Method 1: External file (Best Practice) -->
<link rel="stylesheet" href="style.css" />

<!-- Method 2: Inside HTML (quick testing only) -->
<style>
  h1 { color: red; }
</style>

<!-- Method 3: Inline (avoid — hard to maintain) -->
<h1 style="color: red;">Hello</h1>
```

### CSS Syntax

```css
selector {
  property: value;
}

/* Examples */
h1 { color: green; }
.card { background-color: #111; padding: 20px; }
#navbar { position: fixed; top: 0; }
```

---

## Group 6 — Typography & Color

---

### 01. `color` — Text Color

Sets the **color of text**.

```css
h1 { color: red; }            /* color name */
p  { color: #00c48c; }        /* hex code */
a  { color: rgb(0, 180, 216); } /* rgb */
span { color: rgba(255,255,255,0.7); } /* rgba — with transparency */
```

> 💡 **`color` = text color only.** For background, use `background-color`.

---

### 02. `background-color` — Background Color

Sets the **background color** of an element.

```css
body  { background-color: #0a0a0a; }   /* dark background */
.card { background-color: #111111; }
.btn  { background-color: #00c48c; }
.box  { background-color: transparent; } /* clears background */
```

---

### 03. `font-size` — Text Size

Controls how **big or small** the text appears.

```css
h1   { font-size: 42px; }   /* pixels — most common */
p    { font-size: 16px; }   /* browser default */
span { font-size: 1.2rem; } /* rem — relative to root (better for responsive) */
```

> 💡 **px vs rem:** `px` is fixed. `rem` scales with user's browser font settings — better for accessibility.

---

### 04. `font-weight` — Text Thickness

Controls how **bold or thin** the text looks.

```css
h1 { font-weight: 700; }   /* bold */
p  { font-weight: 400; }   /* normal / regular */
span { font-weight: 300; } /* light */

/* Named values */
h2 { font-weight: bold; }
p  { font-weight: normal; }
```

> 💡 Different weights (300, 400, 600, 700) need to be **imported from Google Fonts** separately.

---

### 05. `text-align` — Horizontal Text Alignment

Aligns text **left, center, or right** inside its container.

```css
h1     { text-align: center; }  /* centered */
p      { text-align: left; }    /* default */
footer { text-align: center; }
.quote { text-align: right; }
```

---

### 06. `font-family` — Font Style

Changes the **typeface / font** of text.

```css
/* Always include a fallback */
body { font-family: 'Sora', sans-serif; }
code { font-family: 'JetBrains Mono', monospace; }

/* Multiple fallbacks */
p { font-family: 'Inter', 'Helvetica Neue', Arial, sans-serif; }
```

**How to use Google Fonts:**
```html
<!-- Step 1: Add in <head> -->
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" rel="stylesheet">
```
```css
/* Step 2: Use in CSS */
body { font-family: 'Inter', sans-serif; }
```

---

## Group 7 — Box Model

**Every HTML element is a box.** The Box Model defines how that box is sized and spaced.

```
┌─────────────────────────────┐
│           MARGIN            │  ← space outside (between elements)
│  ┌───────────────────────┐  │
│  │        BORDER         │  │  ← the frame/outline
│  │  ┌─────────────────┐  │  │
│  │  │     PADDING     │  │  │  ← space inside (between content & border)
│  │  │  ┌───────────┐  │  │  │
│  │  │  │  CONTENT  │  │  │  │  ← actual text/image
│  │  │  └───────────┘  │  │  │
│  │  └─────────────────┘  │  │
│  └───────────────────────┘  │
└─────────────────────────────┘
```

---

### 07. `margin` — Outside Spacing

Space **outside** the element — pushes it away from other elements.

```css
.card { margin: 20px; }           /* all 4 sides */
.card { margin: 10px 20px; }      /* top-bottom | left-right */
.card { margin: 5px 10px 15px 20px; } /* top right bottom left (clockwise) */
.card { margin: 0 auto; }         /* ← centers element horizontally */
.card { margin-top: 40px; }       /* one side only */
```

> ⭐ **`margin: 0 auto`** — the classic trick to **center a block element** horizontally.

---

### 08. `padding` — Inside Spacing

Space **inside** the element — between the content and the border.

```css
.btn  { padding: 12px 24px; }  /* top-bottom 12px | left-right 24px */
.card { padding: 20px; }       /* all sides */
.card { padding: 24px 32px; }  /* vertical | horizontal */
```

> 💡 **Margin = outside. Padding = inside.** The background color also shows in the padding area.

---

### 09. `border` — Element Outline

Creates a **line around the element**.

```css
.card  { border: 1px solid #333; }
.input { border: 2px solid #00c48c; }
.box   { border: 1px dashed #555; }

/* One side only */
.card { border-bottom: 1px solid #222; }
.card { border-left: 3px solid #00c48c; } /* colored left accent */
```

---

### 10. `width` — Horizontal Size

Sets how **wide** an element is.

```css
.container { width: 1200px; }    /* fixed width */
.card      { width: 300px; }
img        { width: 100%; }      /* fills parent */
.sidebar   { width: 30%; }       /* relative to parent */
.btn       { width: fit-content; } /* only as wide as content */
```

---

### 11. `height` — Vertical Size

Sets how **tall** an element is.

```css
.hero  { height: 100vh; }   /* full screen height */
.card  { height: 200px; }
.image { height: auto; }    /* default — adjusts to content */

/* Min/Max — flexible range */
.card { min-height: 150px; }
.container { max-width: 1200px; }
```

---

### 12. `box-sizing: border-box` — Fix Sizing Math

**The most important CSS reset.** Fixes how width is calculated.

```css
/* WITHOUT border-box (default — broken behavior): */
/* width: 200px + padding: 20px = total becomes 240px */

/* WITH border-box (correct behavior): */
/* width stays 200px — padding counted INSIDE */

/* Always add this at the top of every project */
*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
```

> ⭐ **Start every CSS file with this reset block.** It prevents dozens of sizing bugs.

---

## Group 8 — Flexbox Layout

**Flexbox is the most important layout tool in CSS.** It makes aligning items in a row or column easy.

> 🔑 **Key concept:** Flexbox properties are applied on the **parent (container)**, and they affect the **children (items)**.

---

### 13. `display: flex` — Enable Flexbox

**Turns the element into a flex container.** All direct children line up in a row.

```css
.navbar { display: flex; }
.card-row { display: flex; }
.hero { display: flex; }
```

---

### 14. `justify-content` — Horizontal Alignment

Positions items along the **horizontal direction** (main axis).

```css
.navbar { justify-content: space-between; } /* logo ←→ links */
.hero   { justify-content: center; }        /* centered */
.row    { justify-content: flex-start; }    /* left (default) */
.row    { justify-content: flex-end; }      /* right */
.row    { justify-content: space-around; }  /* equal gaps around */
.row    { justify-content: space-evenly; }  /* perfectly even gaps */
```

---

### 15. `align-items` — Vertical Alignment

Aligns items along the **vertical direction** (cross axis).

```css
.navbar { align-items: center; }   /* vertically centered */
.row    { align-items: flex-start; } /* top */
.row    { align-items: flex-end; }   /* bottom */
.row    { align-items: stretch; }    /* fill height (default) */
```

> 💡 **`justify-content` = horizontal. `align-items` = vertical.** Remember both together.

---

### 16. `flex-direction` — Direction of Items

Decides whether items go **side by side or stacked**.

```css
.row    { flex-direction: row; }         /* side by side (default) */
.column { flex-direction: column; }      /* stacked (one below the other) */
.row    { flex-direction: row-reverse; } /* right to left */
```

> 💡 On **mobile**, switch to `flex-direction: column` so items stack vertically.

---

### 17. `gap` — Space Between Items

Sets **spacing between flex items** — much cleaner than adding margin to each child.

```css
.navbar  { gap: 24px; }
.cards   { gap: 16px; }
.buttons { gap: 8px; }

/* Different horizontal / vertical gap */
.grid { gap: 20px 40px; } /* row-gap | column-gap */
```

---

### 18. `flex-wrap` — Wrap to Next Line

Controls what happens when items **don't fit in one row**.

```css
.tags { flex-wrap: wrap; }   /* items move to next line */
.row  { flex-wrap: nowrap; } /* all in one line (can overflow) — default */
```

> 💡 Use `flex-wrap: wrap` for **skill tags, image galleries, or button groups** — so they wrap on smaller screens.

---

### Flexbox in Practice — Navbar Example

```css
nav {
  display: flex;
  justify-content: space-between;  /* logo left, links right */
  align-items: center;             /* vertically centered */
  padding: 16px 40px;
  background-color: #111;
}

nav ul {
  display: flex;
  list-style: none;
  gap: 24px;
}
```

---

## Group 9 — CSS Grid Layout

**CSS Grid is the most powerful layout system in CSS.** While Flexbox works in one direction (row or column), Grid works in **two directions simultaneously** (rows AND columns).

> 🔑 **When to use what?**
> - **Flexbox** = one direction (navbar, button row, card in a line)
> - **Grid** = two directions (full page layout, card grid, dashboard)

---

### 19. `display: grid` — Enable Grid

```css
.cards-container { display: grid; }
.dashboard       { display: grid; }
```

---

### 20. `grid-template-columns` — Define Columns

**The most important grid property.** Defines how many columns and how wide each is.

```css
/* 3 equal columns */
.cards { grid-template-columns: 1fr 1fr 1fr; }

/* Shorthand */
.cards { grid-template-columns: repeat(3, 1fr); }

/* Fixed + flexible */
.layout { grid-template-columns: 250px 1fr; }  /* sidebar + main */

/* Auto-fill — responsive without media queries! */
.cards { grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); }
```

> ⭐ **`repeat(auto-fill, minmax(300px, 1fr))`** — creates as many columns as fit, each at least 300px. **This is the responsive card grid pattern.**

---

### 21. `grid-template-rows` — Define Rows

```css
.layout { grid-template-rows: 80px 1fr 60px; }  /* header | main | footer */
.layout { grid-template-rows: auto 1fr auto; }   /* flexible */
```

---

### 22. `grid-column` and `grid-row` — Span Across Multiple Cells

```css
/* Item spans 2 columns */
.featured-card { grid-column: span 2; }

/* Item spans full width (all 3 columns) */
.banner { grid-column: 1 / -1; }

/* Specific placement */
.sidebar { grid-column: 1 / 2; }
.main    { grid-column: 2 / 4; }
```

---

### Full Card Grid — Most Used Pattern

```css
/* Container */
.cards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 24px;
  padding: 40px;
}

/* Each card */
.card {
  background: #111;
  border: 1px solid #333;
  border-radius: 12px;
  padding: 24px;
}
```

```html
<div class="cards-grid">
  <div class="card">Card 1</div>
  <div class="card">Card 2</div>
  <div class="card">Card 3</div>
  <div class="card">Card 4</div>
</div>
```

> 💡 This pattern automatically creates **3 columns on desktop, 2 on tablet, 1 on mobile** — without writing a single media query!

---

## Group 10 — Display & Position

---

### 23. `display: block`

Element takes up the **full line** — next element goes below it.

```css
div, p, h1, section { display: block; } /* these are block by default */

/* Making inline elements block */
a    { display: block; }   /* now takes full line */
span { display: block; }
```

---

### 24. `display: inline`

Element only takes as much space as its **content** — next element sits right next to it.

```css
span, a { display: inline; } /* inline by default */

/* Cannot set width/height on pure inline elements */
```

---

### 25. `display: inline-block`

**Best of both worlds** — stays in line like inline, but you can set width/height like block.

```css
.badge { display: inline-block; padding: 4px 12px; border-radius: 20px; }
.tag   { display: inline-block; margin: 4px; }
```

---

### 26. `position: relative`

Element stays in its **normal place** in the page flow, but becomes a **reference point** for absolute children.

```css
.card {
  position: relative; /* parent reference for absolute children */
}
```

---

### 27. `position: absolute`

**Pulls the element out of normal flow.** Positioned exactly relative to its nearest `relative` parent.

```css
.badge {
  position: absolute;
  top: 10px;
  right: 10px;
}

/* Always pair with relative parent */
.card {
  position: relative;
}
```

---

### 28. `position: fixed`

**Stays in the same place even when you scroll** — fixed to the viewport.

```css
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 100; /* stays on top of other elements */
}
```

> 💡 **`z-index`** — controls which element appears on top. Higher number = on top.

---

### 29. `position: sticky`

**Scrolls normally, then "sticks"** at a specified point.

```css
.navbar {
  position: sticky;
  top: 0;           /* sticks when it reaches the top */
}

.sidebar {
  position: sticky;
  top: 80px;
}
```

> ⭐ **`sticky` is the modern navbar solution** — use it instead of `fixed` when you want natural scroll + stick behavior.

---

### 30. `top / left / right / bottom`

Used with `position` to place elements exactly.

```css
/* Top-left corner */
.badge { position: absolute; top: 0; left: 0; }

/* Bottom-right corner */
.badge { position: absolute; bottom: 16px; right: 16px; }

/* Center with absolute */
.overlay {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%); /* true center */
}
```

---

## Group 11 — Design & Effects

---

### 31. `border-radius` — Rounded Corners

```css
.card  { border-radius: 8px; }   /* slightly rounded */
.card  { border-radius: 16px; }  /* more rounded */
.btn   { border-radius: 4px; }
.tag   { border-radius: 20px; }  /* pill shape */
.avatar { border-radius: 50%; }  /* perfect circle */
```

---

### 32. `box-shadow` — Drop Shadow

```css
/* x-offset | y-offset | blur | color */
.card { box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3); }

/* Multiple shadows */
.card { box-shadow: 0 1px 3px rgba(0,0,0,0.1), 0 8px 24px rgba(0,0,0,0.2); }

/* Glow effect */
.btn { box-shadow: 0 0 20px rgba(0, 196, 140, 0.4); }

/* Inset shadow */
.input { box-shadow: inset 0 2px 4px rgba(0,0,0,0.2); }
```

---

### 33. `opacity` — Transparency

```css
.overlay  { opacity: 0.5; }  /* 50% transparent */
.disabled { opacity: 0.4; }  /* faded/disabled look */
.hidden   { opacity: 0; }    /* invisible but takes space */
.visible  { opacity: 1; }    /* fully visible */
```

> 💡 `opacity: 0` makes it invisible but still takes up space. Use `display: none` to completely remove it.

---

### 34. `transition` — Smooth Animations

Makes any CSS change **animate smoothly** instead of snapping.

```css
/* Apply on the element, not on :hover */
.btn  { transition: all 0.3s ease; }
.card { transition: transform 0.2s ease, box-shadow 0.2s ease; }

/* Specific property */
.link { transition: color 0.2s; }
```

> ⭐ **Always put `transition` on the element, not the `:hover` rule.** It makes both in and out smooth.

---

### 35. `transform` — Move, Scale, Rotate

```css
/* Move element */
.card:hover { transform: translateY(-4px); }   /* lift up */
.card:hover { transform: translateX(10px); }    /* nudge right */

/* Scale */
.img:hover  { transform: scale(1.05); }         /* zoom in slightly */

/* Rotate */
.icon:hover { transform: rotate(180deg); }

/* Combine */
.card:hover { transform: translateY(-4px) scale(1.02); }
```

---

### 36. `:hover` — Mouse Over State

```css
.btn:hover   { background-color: #009970; }
.link:hover  { color: #00c48c; }
.card:hover  { border-color: #00c48c; transform: translateY(-4px); }
.nav-link:hover { color: white; }
```

---

### 37. `cursor` — Mouse Pointer Style

```css
.btn  { cursor: pointer; }   /* hand icon — use on ALL clickable things */
.text { cursor: text; }      /* I-beam — text selection */
.drag { cursor: grab; }      /* draggable elements */
input { cursor: not-allowed; } /* disabled state */
```

> ⭐ **Add `cursor: pointer` to every button and link** — it gives users a visual cue that something is clickable.

---

### Hover Card Effect — Full Example

```css
.card {
  background: #111;
  border: 1px solid #222;
  border-radius: 12px;
  padding: 24px;
  transition: all 0.3s ease;   /* smooth */
  cursor: pointer;
}

.card:hover {
  border-color: #00c48c;
  transform: translateY(-6px);
  box-shadow: 0 12px 40px rgba(0, 196, 140, 0.15);
}
```

---

## Group 12 — Responsive Design & Media Queries

**Responsive design means your website looks good on all screen sizes** — desktop, tablet, and mobile.

---

### 38. `@media` — Media Queries

Media queries apply CSS **only when a condition is true** (e.g., screen is smaller than 768px).

```css
/* Base styles (desktop first) */
.navbar { flex-direction: row; }
.cards  { grid-template-columns: repeat(3, 1fr); }

/* Tablet — screens below 1024px */
@media (max-width: 1024px) {
  .cards { grid-template-columns: repeat(2, 1fr); }
}

/* Mobile — screens below 768px */
@media (max-width: 768px) {
  .navbar { flex-direction: column; gap: 16px; }
  .cards  { grid-template-columns: 1fr; }
  .hero h1 { font-size: 28px; }
  .sidebar { display: none; }
}

/* Small mobile — screens below 480px */
@media (max-width: 480px) {
  body { font-size: 14px; }
  .content { padding: 16px; }
}
```

> 💡 **Common breakpoints:**
> - `1200px` — large desktop
> - `1024px` — tablet landscape
> - `768px` — tablet portrait / mobile
> - `480px` — small mobile

---

### 39. `rem` and `em` Units

```css
/* rem — relative to ROOT font size (16px default) */
h1 { font-size: 2.5rem; }   /* 40px */
p  { font-size: 1rem; }     /* 16px */
.card { padding: 1.5rem; }  /* 24px */

/* em — relative to PARENT element's font size */
.card p { font-size: 0.875em; } /* 87.5% of parent */
.btn { padding: 0.75em 1.5em; } /* scales with button's own font-size */
```

> 💡 **Use `rem` for font-sizes and spacing** — it respects the user's browser font preferences.

---

### 40. `vw` and `vh` Units

```css
.hero    { height: 100vh; }   /* full screen height */
.section { min-height: 50vh; }
.hero h1 { font-size: 5vw; } /* scales with screen width */

/* clamp() — min, preferred, max */
h1 { font-size: clamp(24px, 5vw, 56px); } /* never smaller than 24px, never bigger than 56px */
```

> ⭐ **`clamp()`** is the modern way to create **fluid typography** that scales smoothly.

---

### 41. `max-width` — Limit Content Width

```css
/* Stop content from stretching too wide on large screens */
.container {
  max-width: 1200px;
  margin: 0 auto;   /* center it */
  padding: 0 24px;  /* breathing room on sides */
}

img { max-width: 100%; } /* prevent images from overflowing */
```

> ⭐ **`.container { max-width: 1200px; margin: 0 auto; padding: 0 24px; }`** — use this pattern for every section wrapper.

---

## Group 13 — CSS Variables

CSS Variables let you **store values once and reuse them everywhere** — like a settings file for your design.

---

### 42. `--variable` and `var()` — Define and Use Variables

```css
/* Define variables in :root (global — available everywhere) */
:root {
  /* Colors */
  --bg-primary:   #0a0a0a;
  --bg-secondary: #111111;
  --text-primary: #f0f0f0;
  --text-muted:   #888888;
  --accent:       #00c48c;
  --border:       #2a2a2a;

  /* Spacing */
  --spacing-sm:  8px;
  --spacing-md:  16px;
  --spacing-lg:  32px;
  --spacing-xl:  64px;

  /* Border radius */
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 16px;
  --radius-full: 9999px;

  /* Fonts */
  --font-sans: 'Sora', sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
}

/* Use variables with var() */
body {
  background-color: var(--bg-primary);
  color: var(--text-primary);
  font-family: var(--font-sans);
}

.card {
  background: var(--bg-secondary);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  padding: var(--spacing-lg);
}

.btn {
  background: var(--accent);
  border-radius: var(--radius-sm);
  padding: var(--spacing-sm) var(--spacing-md);
}
```

> ⭐ **Why use variables?** Change your brand color once in `:root` — it updates everywhere on the site automatically.

---

### Dark Mode with CSS Variables

```css
:root {
  --bg: #ffffff;
  --text: #000000;
}

[data-theme="dark"] {
  --bg: #0a0a0a;
  --text: #f0f0f0;
}

body {
  background: var(--bg);
  color: var(--text);
  transition: background 0.3s, color 0.3s;
}
```

```javascript
// Toggle dark mode with JS
document.body.setAttribute('data-theme', 'dark');
```

---

## 🏆 Complete Portfolio Page — Putting It All Together

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Rahul Sharma | Portfolio</title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>

  <!-- NAVBAR -->
  <nav class="navbar">
    <div class="logo">Rahul.</div>
    <ul class="nav-links">
      <li><a href="#about">About</a></li>
      <li><a href="#projects">Projects</a></li>
      <li><a href="#contact">Contact</a></li>
    </ul>
  </nav>

  <!-- HERO -->
  <section class="hero" id="home">
    <h1>Hi, I'm <span class="accent">Rahul Sharma</span></h1>
    <p>I build fast, clean, responsive websites.</p>
    <a href="#projects" class="btn">View Projects</a>
  </section>

  <!-- PROJECTS -->
  <section id="projects">
    <h2>My Projects</h2>
    <div class="cards-grid">
      <div class="card">
        <img src="project1.jpg" alt="Project screenshot" />
        <h3>Portfolio Website</h3>
        <p>Built with HTML, CSS, JavaScript.</p>
      </div>
    </div>
  </section>

  <!-- CONTACT -->
  <section id="contact">
    <h2>Contact Me</h2>
    <form>
      <label for="name">Name</label>
      <input type="text" id="name" placeholder="Your name" required />
      <label for="email">Email</label>
      <input type="email" id="email" placeholder="Your email" required />
      <label for="msg">Message</label>
      <textarea id="msg" rows="5" placeholder="Your message"></textarea>
      <button type="submit">Send Message</button>
    </form>
  </section>

  <!-- FOOTER -->
  <footer>
    <p>© 2025 Rahul Sharma</p>
  </footer>

</body>
</html>
```

```css
/* style.css */

/* ── RESET ── */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

/* ── VARIABLES ── */
:root {
  --bg: #0a0a0a;
  --bg2: #111111;
  --white: #f0f0f0;
  --muted: #888;
  --accent: #00c48c;
  --border: #2a2a2a;
}

/* ── BASE ── */
body { background: var(--bg); color: var(--white); font-family: 'Sora', sans-serif; }

/* ── NAVBAR ── */
.navbar {
  position: sticky; top: 0;
  display: flex; justify-content: space-between; align-items: center;
  padding: 16px 40px;
  background: var(--bg2); border-bottom: 1px solid var(--border);
  z-index: 100;
}
.logo { font-size: 20px; font-weight: 700; color: var(--accent); }
.nav-links { display: flex; list-style: none; gap: 24px; }
.nav-links a { text-decoration: none; color: var(--muted); transition: color 0.2s; }
.nav-links a:hover { color: var(--white); }

/* ── HERO ── */
.hero { min-height: 100vh; display: flex; flex-direction: column;
        justify-content: center; align-items: center; text-align: center; padding: 40px; }
.hero h1 { font-size: clamp(32px, 5vw, 56px); margin-bottom: 16px; }
.accent { color: var(--accent); }

/* ── CARDS ── */
.cards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 24px; padding: 40px;
}
.card { background: var(--bg2); border: 1px solid var(--border);
        border-radius: 12px; padding: 24px;
        transition: all 0.3s ease; cursor: pointer; }
.card:hover { border-color: var(--accent); transform: translateY(-4px);
              box-shadow: 0 12px 40px rgba(0,196,140,0.1); }
.card img { width: 100%; border-radius: 8px; object-fit: cover; margin-bottom: 16px; }

/* ── BUTTON ── */
.btn { display: inline-block; padding: 12px 28px;
       background: var(--accent); color: #000; font-weight: 600;
       border-radius: 6px; text-decoration: none;
       transition: all 0.2s; cursor: pointer; }
.btn:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(0,196,140,0.3); }

/* ── FOOTER ── */
footer { text-align: center; padding: 24px; color: var(--muted);
         border-top: 1px solid var(--border); }

/* ── RESPONSIVE ── */
@media (max-width: 768px) {
  .navbar { flex-direction: column; gap: 16px; padding: 16px; }
  .hero h1 { font-size: 28px; }
  .cards-grid { grid-template-columns: 1fr; padding: 20px; }
}
```

---

## ⚡ Quick Reference Cheat Sheet

```
HTML STRUCTURE          CONTENT             LAYOUT              FORM
───────────────         ──────────          ──────────          ──────────
!DOCTYPE html           h1/h2/h3            div                 form
html[lang]              p                   section             label
head                    span                nav                 input[type]
title                   img[src,alt]        header              textarea
body                    a[href]             footer              button[type]
                        ul / li

CSS QUICK REFERENCE
───────────────────────────────────────────────────────────────
/* Colors */     color  |  background-color
/* Text */       font-size  |  font-weight  |  font-family  |  text-align
/* Box Model */  margin  |  padding  |  border  |  width  |  height
/* Flexbox */    display:flex  |  justify-content  |  align-items  |  gap
/* Grid */       display:grid  |  grid-template-columns  |  repeat()  |  fr
/* Position */   relative  |  absolute  |  fixed  |  sticky  |  z-index
/* Effects */    border-radius  |  box-shadow  |  transition  |  transform
/* Responsive */ @media  |  max-width  |  rem  |  vw/vh  |  clamp()
/* Variables */  :root { --name: value; }  |  var(--name)
```

---

*📌 Last Updated: June 2026 | Web Development Workshop*  
*🎯 HTML Tags: 24 | CSS Properties: 42 | Complete with responsive design + CSS variables*