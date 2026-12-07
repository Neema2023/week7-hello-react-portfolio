# Week 7 Day 1 — Self-check answers

1. **Explain React in one sentence. Is it a library, framework or language?**  
   React is a JavaScript library for building user interfaces; it is not a programming language.

2. **What UI problem becomes difficult when an application grows using manual DOM updates?**  
   Developers must manually update many DOM elements and can forget an update, causing the screen and data to become inconsistent.

3. **Give an example of imperative UI and declarative UI.**  
   Imperative: query an element and set its `textContent` and classes manually. Declarative: return JSX based on a value, such as `{isOnline ? 'Online' : 'Offline'}`.

4. **What is a React component? Why do names start with capital letters?**  
   A component is a reusable piece of UI, commonly a JavaScript function that returns JSX. Capitalisation lets JSX distinguish React components from built-in HTML tags.

5. **What does JSX look like? Name two differences between JSX and HTML.**  
   JSX looks similar to HTML inside JavaScript. Use `className` instead of `class`, and close tags such as `<img />`. JavaScript expressions are placed inside curly braces.

6. **What are props? In which direction does data flow?**  
   Props are read-only inputs passed from a parent component to a child. Data flows one way, parent to child.

7. **What does reconciliation mean? Does a render always replace every real DOM node?**  
   Reconciliation is React comparing the previous and next UI descriptions to decide which DOM changes are needed. No, React does not necessarily replace every DOM node.

8. **What is the difference between React, Vite and Tailwind CSS?**  
   React builds the UI; Vite provides the development server and build tooling; Tailwind CSS provides utility classes for styling.

9. **Which file mounts the React app? What do App.jsx and index.html do?**  
   `src/main.jsx` mounts the app into the `root` element. `App.jsx` is the main application component. `index.html` provides the page shell and root element.

10. **Which commands run the app, create a production build and preview it?**  
    `npm run dev`, `npm run build`, and `npm run preview`.

11. **What is React DevTools useful for?**  
    It lets developers inspect the React component tree, props, state and profile rendering performance.

12. **Why should node_modules not be committed to Git?**  
    It contains installed dependency files that can be recreated from `package.json` and the lock file using `npm install`; committing it makes repositories unnecessarily large.
