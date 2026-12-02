# Developer Profiles (`lab11-profiles`)

CS-301L: Full Stack Web Development — Lab 11 Project built with Vite and React.

## How to Run

1. Install dependencies:
   `npm install`
2. Start the development server:
   `npm run dev`
3. Create production build & preview:
   `npm run build` and `npm run preview`

## Component Tree

- App
  - Header
  - ProfileList
    - ProfileCard (x5)
      - SkillList
        - SkillBadge (xN)
  - Footer

## Reflection Questions

1. **What is JSX, and why can the browser not run it directly?**  
   JSX (JavaScript XML) is a syntax extension for JavaScript that lets us write HTML-like markup inside JavaScript files. Browsers only understand standard JavaScript, so a bundler/compiler like Vite (using Babel/esbuild) must first transform JSX into `React.createElement()` calls before the browser can execute it.

2. **Why must a component start with a capital letter, and why can it return only one root element?**  
   React treats lowercase tags (like `<div>`) as built-in HTML elements and capitalized tags (like `<ProfileCard />`) as custom React components. A component must return a single root element (or a Fragment `<>...</>`) because JSX compiles into a single JavaScript function call, and a function can only return one value.

3. **What is the difference between a prop and a normal variable? Why must a component never change its props?**  
   A normal variable is local to a function, whereas props are inputs passed from a parent component to a child component. Props are read-only (immutable) to enforce unidirectional data flow, keeping UI rendering predictable and preventing unintended side effects in parent components.

4. **Why does every item in a `map()` list need a key, and why is the array index a poor key when items can be reordered?**  
   Keys help React uniquely identify which items changed, were added, or were removed during re-renders. Using the array index as a key breaks element identity when items are reordered, inserted, or deleted, causing React to reuse the wrong DOM nodes or component state.

5. **When would you choose a CSS Module, and when an inline style?**  
   CSS Modules are ideal for component layouts, hover/focus states (`:hover`, `:disabled`), and media queries because they support full CSS features with locally scoped class names. Inline styles are best for dynamic values calculated in JavaScript at runtime, such as `width: ${level}%` or a dynamic badge color prop.