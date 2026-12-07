
# Week 7 Day 1 — Hello React Portfolio

A real, responsive developer profile website built with **React 19, Vite and Tailwind CSS v4**. This is the practical Hello React assignment, not just a notes summary.

## Features in the project

- Responsive navigation with working section links.
- Profile hero with name, role, location and calls to action.
- About section with education and development focus.
- Skills rendered from an array using `.map()` and stable keys.
- Three project cards rendered from data using reusable components and props.
- Contact section with email, LinkedIn and GitHub links.
- Responsive layout styled with Tailwind CSS v4 utility classes.
- Semantic sections, headings, navigation and external-link security attributes.

## Run it in VS Code

1. Extract `week7-hello-react-portfolio.zip`.
2. Open the `week7-hello-react-portfolio` folder in VS Code.
3. Open **Terminal → New Terminal**.
4. Check that Node.js and npm are installed:
   ```bash
   node -v
   npm -v
   ```
5. Install the packages:
   ```bash
   npm install
   ```
6. Start Vite:
   ```bash
   npm run dev
   ```
7. Open the local URL printed in the terminal, normally `http://localhost:5173`.
8. Keep the terminal open while developing. Press `Ctrl + C` to stop the server.
9. Create the production build:
   ```bash
   npm run build
   ```
10. Preview the production build:
    ```bash
    npm run preview
    ```

## Project structure

```text
week7-hello-react-portfolio/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── ProfileHeader.jsx
│   │   ├── ProfileAbout.jsx
│   │   ├── SectionHeading.jsx
│   │   ├── SkillList.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── ProjectGrid.jsx
│   │   ├── ContactSection.jsx
│   │   └── Footer.jsx
│   ├── App.jsx
│   ├── data.js
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Where to edit your information

Open `src/data.js`. Update:
- `profile.name`, `role`, `location`, `introduction`, `about`
- `profile.email`, `linkedin`, and `github`
- `skills` array
- `projects` array (title, description, stack, and repository URL)

The email is intentionally a placeholder and should be changed before publishing.

## React concepts demonstrated

- **Components:** each page section is a reusable function component in `src/components/`.
- **JSX:** components describe the UI using JSX.
- **Props:** `ProjectGrid` passes each `project` object to `ProjectCard`; `SectionHeading` receives `eyebrow`, `title`, and `description`.
- **One-way data flow:** content is held in `src/data.js` and passed down from parent components to child components.
- **Lists and keys:** skills and project cards are rendered with `.map()` and stable keys.
- **Declarative UI:** the components describe what should appear; React handles DOM updates.
- **Tailwind CSS:** styling is applied with utility classes; Tailwind v4 is connected through the Vite plugin.

## Assignment completion checklist

- [x] React functional components and JSX.
- [x] At least four reusable components (there are more than four).
- [x] Full name, role, city and short bio.
- [x] At least four skills.
- [x] At least two sample projects.
- [x] Props passed to reusable components.
- [x] `.map()` used with stable keys.
- [x] Tailwind utility classes and mobile-friendly layout.
- [x] Semantic HTML and meaningful link labels.
- [ ] Install React Developer Tools in your browser and inspect the component tree.
- [ ] Run `npm run build` locally and confirm it succeeds.
- [ ] Update the placeholder email address before publishing.

## React DevTools task

1. Install the official React Developer Tools browser extension.
2. Run this project in the browser.
3. Open Developer Tools with F12.
4. Select the **Components** tab.
5. Inspect `App`, `ProfileHeader`, `ProjectGrid`, and `ProjectCard`.
6. Select a `ProjectCard` and inspect its `project` prop.

## Note

The project uses real portfolio information and repository references available in the working context. Review the content and update any project details or links you want to present publicly.
