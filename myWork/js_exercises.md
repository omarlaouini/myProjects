# Best JavaScript Coding Exercises to "Really" Improve

To "really" improve at JavaScript, you need to move beyond syntax and basic algorithms (like reversing a string) and tackle problems that force you to understand **asynchronous code, the DOM, closures, scoping, and state management.**

Here are the best exercises broken down by the specific skill they target, ranging from "Under the Hood" to "Real World Architecture."

---

### Tier 1: Mastering "Under the Hood" (No DOM, just logic)

These exercises cure "framework reliance." If you can write these, you understand how JS actually works.

#### 1. Recreate Array Methods (Polyfills)

Don't use the built-in methods. Write your own functions that mimic them exactly.

- **The Task:** Write `myMap`, `myFilter`, and `myReduce` from scratch.
- **The Constraint:** They must exist on the `Array.prototype` so you can call them like `[1,2,3].myMap()`.
- **What you learn:** Prototypes, `this` context, callbacks, and higher-order functions.

#### 2. The "Debounce" and "Throttle" Functions

These are standard interview questions that are essential for app performance.

- **The Task:**
  - Write a `debounce` function (ensures a function is only called once after X milliseconds of silence).
  - Write a `throttle` function (ensures a function is called at most once every X milliseconds).
- **What you learn:** Closures, `setTimeout`, logic timing, and High-Order Functions.

#### 3. Deep Clone Object

- **The Task:** Write a function `deepClone(obj)` that copies an object. It must handle nested objects, arrays, dates, and `null` correctly.
- **The Constraint:** Do not use `JSON.parse(JSON.stringify(obj))`. Use recursion.
- **What you learn:** Recursion, reference vs. value types, and type checking.

---

### Tier 2: DOM Manipulation & Events (UI Logic)

Stop using React/Vue for a second. Can you manipulate the page efficiently with Vanilla JS?

#### 4. Drag-and-Drop Kanban Board

- **The Task:** Create three columns (To Do, Doing, Done). Allow the user to drag a "card" from one column to another.
- **The Twist:** Save the state to `localStorage` so the board remains after a refresh.
- **What you learn:** The HTML5 Drag and Drop API, DOM event bubbling, JSON serialization.

#### 5. Custom Video Player

- **The Task:** Hide the default HTML5 video controls. Build your own interface with Play/Pause, a custom progress bar (that you can click to scrub), and volume control.
- **What you learn:** The `HTMLMediaElement` API, time calculation logic, and event listeners.

#### 6. Infinite Scroll (with Intersection Observer)

- **The Task:** Fetch a list of images/posts from a public API (like JSONPlaceholder or Unsplash). When the user scrolls to the bottom, automatically fetch and append the next batch.
- **The Constraint:** Do NOT use the `scroll` event listener (it's bad for performance). Use the `IntersectionObserver` API.
- **What you learn:** Async/Await, Fetch API, DOM performance, and modern browser APIs.

---

### Tier 3: Async & Complex State

This is where most junior developers get stuck.

#### 7. Typeahead / Autocomplete

- **The Task:** Create an input box. As the user types, fetch suggestions from an API and display them in a dropdown.
- **The Challenges:**
  - **Race Conditions:** If I type "A" then "Ab", and the request for "A" returns _after_ "Ab", show the correct one.
  - **Debouncing:** Don't fire an API request for every keystroke.
  - **Keyboard Nav:** Allow the user to use Up/Down arrows to select a suggestion.
- **What you learn:** Request cancellation (AbortController), Async logic, and keyboard accessibility.

#### 8. A "Memory" Game

- **The Task:** A grid of cards faced down. Click to flip. If two match, they stay up. If not, they flip back after 1 second.
- **The Challenge:** Prevent the user from clicking more than 2 cards at once. Handle the "locked" state while the animation plays.
- **What you learn:** State locking, `setTimeout` management, and game logic loops.

---

### Tier 4: Architecture (Mini-Frameworks)

If you do these, you are approaching Senior territory.

#### 9. Build a Mini "Data Binding" System

- **The Task:** Create a function that links a JavaScript object to the HTML.
- **Example:**
  ```javascript
  const state = { count: 0 };
  bind(state, "count", "#counter-display");
  state.count++; // The HTML text should automatically update to "1" without calling .innerHTML manually
  ```
- **What you learn:** `Object.defineProperty` (Getters/Setters) or the modern `Proxy` API. This is how Vue and React work internally.

#### 10. SPA Router from Scratch

- **The Task:** Build a Single Page Application without a framework. Create a nav bar. When you click a link, change the URL (without reloading the page) and render different content.
- **What you learn:** The `History` API (`pushState`, `popState`), URL parsing, and dynamic content injection.

---

### How to approach these for maximum gain:

1.  **No Libraries:** Do not use Lodash, jQuery, Axios, or React. Use Vanilla JS only.
2.  **Read Docs, Not Tutorials:** Try to solve the Infinite Scroll by reading the MDN documentation on `IntersectionObserver`, rather than watching a YouTube video that gives you the code.
3.  **Refactor:** Once it works, look at your code. Is it "Dry"? Are your functions massive? Break them down.

**Recommendation:** Start with **#4 (Kanban Board)** if you want visual fun, or **#1 (Array Polyfills)** if you want to sharpen your logic immediately.
