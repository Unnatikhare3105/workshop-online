# React JS — Day 1 Complete Guide
### (For Teachers and Students — Beginner Friendly)

This README covers all Day 1 topics — definitions, real-life examples, code examples, and a step-by-step setup guide. Even if you're a complete beginner, you can follow this file to learn React from scratch.

---

## Table of Contents

1. [Introduction to React](#1-introduction-to-react)
2. [Environment Setup](#2-environment-setup)
3. [React Folder Structure](#3-react-folder-structure)
4. [JSX](#4-jsx)
5. [Components](#5-components)
6. [Props](#6-props)
7. [CSS in React](#7-css-in-react)
8. [Homework](#8-homework)

---

## 1. Introduction to React

### What is React?

React is a **JavaScript Library** built by Facebook (Meta), used to build **User Interfaces (UI)** — especially for **web applications**.

> In simple terms: React helps us build the "visible part" of a website in a fast, reusable, and organized way.

### Why was React needed?

Earlier, when we built websites using **plain JavaScript (Vanilla JS)**:
- Even a small update often required reloading the whole page (or manually updating the DOM).
- Code became messy as applications grew larger.
- Reusability was very low — the same button's code had to be written again and again.

React solves all these problems:
- Reusable Components
- Fast updates (thanks to the Virtual DOM)
- Organized and maintainable code

### Traditional JavaScript vs React

| Traditional JS (Vanilla) | React |
|---|---|
| DOM has to be updated manually (`document.getElementById`) | UI updates automatically when data changes |
| Low code reusability | Components are reusable |
| Hard to manage large projects | Large projects are managed easily |
| Whole page reloads | Only the changed part updates |

### What is an SPA (Single Page Application)?

An SPA is a website where **the entire page never reloads**. Whenever you click a link, only the necessary content changes — the rest of the page (like Navbar, Footer) stays the same.

**Example:** Gmail — when you open an email, the whole page doesn't reload, only the email section changes.

### What is the Virtual DOM?

- The **DOM (Document Object Model)** is the browser's structure that represents the entire webpage.
- Updating the Real DOM repeatedly is **slow**.
- React creates a **Virtual DOM** — a lightweight copy of the real DOM (in the form of a JavaScript object).

**How the process works:**
1. Whenever data changes, React first updates the Virtual DOM.
2. Then React compares the old Virtual DOM with the new one (this is called **Diffing**).
3. Only the parts that actually changed get updated in the Real DOM (this is called **Reconciliation**).

This is why React is so fast.

### Features of React

- **Component-Based Architecture** — breaking the UI into small, reusable pieces
- **Virtual DOM** — fast rendering
- **One-Way Data Binding** — predictable data flow
- **JSX** — HTML-like syntax inside JavaScript
- **Reusable Components**
- **Large Community & Ecosystem**
- **React Hooks** (useState, useEffect, etc.)

### Where is React used? (Real World Examples)

- **Instagram** — Feed, Stories, Reels are all built on React (React Native)
- **Facebook** — the creator of React itself
- **Netflix** — UI loads dynamically
- **WhatsApp Web** — the chat interface is built with React

---

## 2. Environment Setup

In this section, we'll set up a React project step by step.

### Step 1: Install Prerequisites

#### a) Install Node.js
Without Node.js, we can't use npm (Node Package Manager).

1. Go to: https://nodejs.org
2. Download the **LTS Version** (recommended for most users)
3. Run the installer and click "Next Next Finish"

**To verify, type in the terminal:**
```bash
node -v
```
This will show the Node.js version, e.g.: `v20.11.0`

```bash
npm -v
```
This will show the npm version, e.g.: `10.2.4`

> If both commands show a version number, the installation was successful.

#### b) Install VS Code
1. Go to: https://code.visualstudio.com
2. Download according to your OS (Windows/Mac/Linux)
3. Install it

#### c) Google Chrome
Chrome browser is recommended for using React Developer Tools.

### Step 2: Install VS Code Extensions

Open VS Code, go to the Extensions tab (left sidebar, or `Ctrl+Shift+X`), and install these extensions:

| Extension | Purpose |
|---|---|
| **ES7+ React/Redux/React-Native Snippets** | Shortcuts to write React code quickly (e.g. `rafce`) |
| **Prettier - Code Formatter** | Automatically formats your code |
| **Auto Rename Tag** | Renaming an HTML/JSX tag automatically renames its closing tag too |

### Step 3: Create a React Project (Using Vite)

> Nowadays, **Vite** is the most popular tool to create a React project (faster than Create-React-App).

Open the terminal (in VS Code: `Ctrl+``) and type:

```bash
npm create vite@latest
```

It will then ask a few questions — answer them like this:

```
✔ Project name: … react-app
✔ Select a framework: › React
✔ Select a variant: › JavaScript
```

### Step 4: Go into the Project Folder and Install Dependencies

```bash
cd react-app
npm install
```

### Step 5: Run the Project

```bash
npm run dev
```

You'll get a local URL in the terminal, like:
```
Local: http://localhost:5173/
```

Copy this link and paste it into Chrome — your React app will open in the browser! 🎉

### Understanding the Folder Structure

After the project is created, you'll see these folders/files:

```
react-app/
├── node_modules/     → All installed libraries live here (don't touch this)
├── public/           → Static files (like favicon, images) served directly
├── src/               → Your actual code goes here
├── index.html         → The main HTML file where React app gets "mounted"
├── package.json       → Project details and list of dependencies
├── vite.config.js      → Vite's configuration file
```

**What the important files mean:**

- **node_modules** → When you run `npm install`, all libraries (React, ReactDOM, etc.) get downloaded into this folder.
- **public** → Files here are used directly without any processing (like logo.png).
- **package.json** → This is the project's "identity card" — the project's name, version, and which libraries are being used are all written here.
- **vite.config.js** → The settings for the Vite tool are configured here.

---

## 3. React Folder Structure (Inside the src folder)

The `src` folder is the "heart" of a React project. Let's understand what goes inside it:

```
src/
├── main.jsx          → Entry point — this is where the React app starts
├── App.jsx            → Main/root component
├── index.css          → Global CSS styles
├── assets/            → Images, fonts, icons are kept here
├── components/        → Small reusable components (Navbar, Button, Card)
├── pages/              → Complete pages (Home, About, Contact)
├── hooks/              → Custom Hooks are created here
├── context/            → Context API related files (global state)
├── services/           → Functions for API calls
├── utils/              → Helper/utility functions
```

### What does main.jsx do?

This file "injects" (mounts) the React app into the HTML page.

```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

> In simple terms: `index.html` has a `<div id="root"></div>`. `main.jsx` renders the `App` component inside that div.

### What does App.jsx do?

This is your **root/main component** — the first component that gets rendered, and it's where all other components are used.

```jsx
function App() {
  return (
    <div>
      <h1>Hello React!</h1>
    </div>
  )
}

export default App
```

### What does index.css do?

This is where you write **global CSS styles** for your entire app (like the body's font, background color, etc.)

---

## 4. JSX

### What is JSX?

**JSX (JavaScript XML)** is a syntax extension that lets us write **HTML-like code** inside JavaScript.

```jsx
const element = <h1>Hello, World!</h1>;
```

Browsers can't understand JSX directly — so **Vite/Babel** compiles it into regular JavaScript:

```javascript
// JSX
const element = <h1>Hello</h1>;

// After compiling (behind the scenes)
const element = React.createElement('h1', null, 'Hello');
```

### Rules of JSX

**Rule 1: You can only return one Parent Element**

❌ Wrong:
```jsx
function App() {
  return (
    <h1>Hello</h1>
    <p>Welcome</p>
  );
}
```

✅ Correct:
```jsx
function App() {
  return (
    <div>
      <h1>Hello</h1>
      <p>Welcome</p>
    </div>
  );
}
```

> If you don't want an extra `<div>`, use a **Fragment**: `<> </>`

```jsx
function App() {
  return (
    <>
      <h1>Hello</h1>
      <p>Welcome</p>
    </>
  );
}
```

**Rule 2: Use `className`, not `class`**

In HTML we write `class`, but in JSX `class` is a reserved JavaScript keyword, so `className` is used instead.

```jsx
// HTML
<div class="container"></div>

// JSX
<div className="container"></div>
```

**Rule 3: Use `htmlFor`, not `for`**

```jsx
// HTML
<label for="name">Name</label>

// JSX
<label htmlFor="name">Name</label>
```

**Rule 4: Attributes must be written in camelCase**

```jsx
<button onClick={handleClick} tabIndex={1}>Click</button>
```

### JavaScript Expressions in JSX

You can write any JavaScript expression inside curly braces `{ }`:

```jsx
const name = "Khushi";

function App() {
  return (
    <div>
      <h1>Hello, {name}!</h1>
      <p>2 + 2 = {2 + 2}</p>
    </div>
  );
}
```

**Output:**
```
Hello, Khushi!
2 + 2 = 4
```

---

## 5. Components

### What is a Component?

A component is an **independent, reusable piece of UI** — like a function that returns HTML (JSX).

> Think of a website as being built from LEGO blocks — Navbar is one block, Footer is another block, Card is another block. Each block is a "Component."

### Functional Component

These days, React mostly uses **Functional Components** (Class Components are the older way).

```jsx
function Header() {
  return <h1>Hello, Welcome to my Website!</h1>;
}

export default Header;
```

**How to use it (in App.jsx):**

```jsx
import Header from './components/Header';

function App() {
  return (
    <div>
      <Header />
    </div>
  );
}

export default App;
```

### Reusable Components — Real Examples

Common components found on most websites:

- **Header / Navbar** — navigation bar at the top
- **Footer** — information at the bottom of the page
- **Card** — a box to display a product or profile
- **Button** — a reusable button used everywhere

**Example — Navbar Component:**

```jsx
function Navbar() {
  return (
    <nav>
      <h2>MyWebsite</h2>
      <ul>
        <li>Home</li>
        <li>About</li>
        <li>Contact</li>
      </ul>
    </nav>
  );
}

export default Navbar;
```

---

## 6. Props

### What are Props?

**Props (Properties)** are used to **pass data** from one component to another.

> Think of props like a "parcel" — the Parent component (like App.jsx) sends data (the parcel) to a Child component.

### Sending Props (from the Parent Component)

```jsx
function App() {
  return (
    <div>
      <Card name="Laptop" price="50000" />
      <Card name="Mobile" price="20000" />
    </div>
  );
}
```

### Receiving Props (in the Child Component)

**Method 1: Through the `props` object**

```jsx
function Card(props) {
  return (
    <div className="card">
      <h2>{props.name}</h2>
      <p>Price: ₹{props.price}</p>
    </div>
  );
}
```

**Method 2: Through Destructuring (Recommended)**

```jsx
function Card({ name, price }) {
  return (
    <div className="card">
      <h2>{name}</h2>
      <p>Price: ₹{price}</p>
    </div>
  );
}
```

> Both methods do the same thing, but destructuring is cleaner and more readable.

### Children Props

Whatever you write **between a component's tags** is accessible through the `children` prop.

```jsx
function Card({ children }) {
  return <div className="card">{children}</div>;
}
```

**When using it:**

```jsx
function App() {
  return (
    <Card>
      <h2>This is inside the card!</h2>
      <p>Written using children props</p>
    </Card>
  );
}
```

> This pattern is useful when you want to build a generic wrapper component (like a Modal, Card, or Container).

---

## 7. CSS in React

There are multiple ways to write CSS in React:

### a) Inline CSS

CSS has to be written as a JavaScript **object** (property names in camelCase).

```jsx
function App() {
  const style = {
    color: "blue",
    fontSize: "20px",
    backgroundColor: "lightgray"
  };

  return <h1 style={style}>Hello React</h1>;
}
```

### b) CSS File (Regular CSS)

Create a file named `App.css` and write normal CSS in it:

```css
/* App.css */
.title {
  color: blue;
  font-size: 24px;
}
```

Import it into your component:

```jsx
import './App.css';

function App() {
  return <h1 className="title">Hello React</h1>;
}
```

### c) CSS Modules

This method is used when you want CSS to **stay scoped to a single component only** (to avoid naming clashes).

The file name would be: `Card.module.css`

```css
/* Card.module.css */
.card {
  border: 1px solid gray;
  padding: 10px;
}
```

```jsx
import styles from './Card.module.css';

function Card() {
  return <div className={styles.card}>This is a card</div>;
}
```

### d) Tailwind CSS

Tailwind is a **utility-first CSS framework** where you use pre-defined classes directly in your HTML/JSX.

```jsx
function App() {
  return (
    <h1 className="text-blue-500 text-2xl font-bold">
      Hello React with Tailwind
    </h1>
  );
}
```

> Installing Tailwind is a separate topic — for now, just understand this as an introduction.

### e) Styled Components (Introduction Only)

This is a library that lets you write actual CSS inside your JavaScript.

```jsx
import styled from 'styled-components';

const Title = styled.h1`
  color: blue;
  font-size: 24px;
`;

function App() {
  return <Title>Hello React</Title>;
}
```

> This is an advanced topic — we'll cover it in detail later.

---

## 8. Homework (For Practice)

Students need to build these 4 components (with their own styling):

1. **Navbar** — Logo + 3-4 menu links
2. **Card Component** — A reusable card that takes data via props
3. **Profile Card** — Shows Photo, Name, Bio (using props)
4. **Product Card** — Product image, name, price, and a "Buy Now" button

> Tip: Build each component in a separate file inside `src/components/`, and test them by importing them into `App.jsx`.

---

## Quick Recap Cheat-Sheet

| Topic | Key Point |
|---|---|
| React | A JS library for building UIs |
| Virtual DOM | A lightweight copy of the DOM for fast updates |
| SPA | The whole page never reloads |
| JSX | HTML-like syntax inside JS |
| Component | A reusable piece of UI |
| Props | Passing data from parent to child |
| className | Used instead of `class` in JSX |

---

**Next Class (Day 2):** State, useState, Event Handling, Conditional Rendering, Lists & Keys

*Happy Coding! 🚀*
