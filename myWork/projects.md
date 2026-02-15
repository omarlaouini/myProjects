Escaping "tutorial hell" means shifting from **passive consumption** (following a video step-by-step) to **active problem solving** (building from a concept/design).

To truly improve, you must follow one rule for these projects: **Do not watch a "build x" video tutorial.** Instead, write down the features you need, break them into small problems, and Google specifically for those small problems (e.g., "how to center a div flexbox" or "how to fetch data from API js") when you get stuck.

Here are 3 projects for each category, ranked from "Warm-up" to "Challenge."

### 🎨 3 Projects to Master HTML & CSS (Layout & Design)

_Goal: Master Flexbox, Grid, responsiveness, and clean file structure without relying on JS logic._

#### 1. The "Pricing Card" Component (Warm-up)

Build a section that displays 3 pricing tiers (Basic, Pro, Enterprise). This forces you to be precise with alignment, spacing, and hover effects.

- **Key Skills:** CSS Flexbox (for aligning the cards), Hover states, Box-shadows, Button styling.
- **The Challenge:** Make the center card ("Pro") slightly larger or "popped out" with a shadow to emphasize it.
- **Responsiveness:** On mobile, stack them vertically. On desktop, align them horizontally.

#### 2. A Multi-Page Personal Portfolio (Intermediate)

Instead of a single scrolling page, build a site with distinct pages (`Home`, `About`, `Projects`, `Contact`). This forces you to learn how to structure common styles (like a navigation bar and footer) that are reused across pages.

- **Key Skills:** CSS Grid (for project galleries), Semantic HTML (`<nav>`, `<main>`, `<footer>`), File structure, Linking pages.
- **The Challenge:** Create a "Hamburger Menu" for mobile navigation using **only** HTML/CSS (using the "checkbox hack" or `:target` pseudo-class), no JavaScript allowed.

#### 3. A News Homepage / Magazine Layout (Hard)

Build a complex grid layout similar to a news site (like BBC or NYT). You need a large "hero" article, a sidebar with "top stories," and a bottom section with smaller cards.

- **Key Skills:** Advanced CSS Grid (grid-template-areas), Typography hierarchy, Responsive images (`object-fit`).
- **The Challenge:** Use `display: grid` to completely rearrange the layout for mobile (1 column), tablet (2 columns), and desktop (complex grid) without changing the HTML order.

---

### ⚡ 3 Projects to Master JavaScript (Logic & DOM)

_Goal: Master data manipulation, API fetching, and state management._

#### 1. The "Local Storage" Todo App (Warm-up)

A classic for a reason, but you must add **persistence**. The user should be able to close the browser, come back, and see their list exactly as they left it.

- **Key Skills:** DOM Manipulation (`document.createElement`), Event Listeners, `localStorage` API, JSON parsing (`JSON.stringify`/`JSON.parse`).
- **The Feature List:** Add task, delete task, mark as done (strikethrough).
- **Escape Hell Move:** Don't follow a "Todo App" tutorial. Read the MDN documentation on `localStorage` and try to figure out how to save an array of tasks.

#### 2. The Weather Dashboard (Intermediate)

Build an app that takes a city name and displays current weather. This teaches you how to talk to the outside world (APIs) and handle asynchronous code.

- **Key Skills:** Fetch API / Async & Await, Promises, Error Handling (what if the city doesn't exist?), JSON data handling.
- **The Setup:** Use the free OpenWeatherMap API.
- **The Challenge:** Change the background image of the app dynamically based on the weather returned (e.g., rainy image for rain, sunny for clear sky).

#### 3. A Memory Card Game (Hard)

Build a grid of cards face down. The user clicks two; if they match, they stay up. If not, they flip back. This is pure logic and state management.

- **Key Skills:** Game Logic (locking the board while waiting for un-flip), `setTimeout`, Array shuffling (Fisher-Yates algorithm), CSS Classes for flipping animations.
- **The Logic:** You need to track: `hasFlippedCard`, `lockBoard`, `firstCard`, and `secondCard`.
- **The Challenge:** Add a "Move Counter" and a "Restart" button that reshuffles the board without reloading the page.

### 💡 Recommendation:

If you struggle with _designing_ these (i.e., you don't know what they should look like), go to **Frontend Mentor**. They provide the professional design files (images, fonts, colors) for projects exactly like these, so you can focus 100% on the code.
