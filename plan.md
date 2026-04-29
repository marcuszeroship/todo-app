# Todo App Plan

## Overview
Build a React + Tailwind CSS todo application that supports:
- Multiple todo lists identified by hashtags.
- Users can create new lists, add items, and search by tags.
- Data persisted in browser `localStorage` (no backend, no user accounts).
- No extra features beyond core functionality (no due dates, sharing, etc.).
- Deploy the app using GitHub Pages for easy testing.

## Tech Stack
- **Frontend**: React 18+, Vite, Tailwind CSS.
- **State Management**: React Context or simple `useState`/`useReducer`.
- **Storage**: `localStorage` (JSON serialized).
- **Styling**: Tailwind CSS (JIT mode).
- **Build Tool**: Vite (fast dev server, production build).
- **Version Control**: Git (local repo, push to GitHub).
- **Deployment**: GitHub Pages (via `gh-pages` npm package).

## Functional Requirements
1. **List Management**
   - Create a new list (enter name, optional hashtag).
   - List is identified by its hashtag (e.g., `#work`, `#personal`).
   - Lists can be switched via UI.
2. **Item Management**
   - Add a new item to the current list (text input + add button).
   - Toggle item completion (checkbox).
   - Items display list text with strikethrough when completed.
3. **Search / Filter**
   - Search bar to filter items by hashtag (type hashtag or select from dropdown).
4. **Persistence**
   - On app load, read todo data from `localStorage`.
   - On any change, write updated data back to `localStorage`.
5. **No Auth**
   - Single‑user app; no sign‑in, no user accounts.
6. **No Extra Features**
   - No due dates, reminders, sharing, or collaboration.

## Non‑Functional Requirements
- **Performance**: Fast UI, lazy load components if needed.
- **Accessibility**: Use semantic HTML, ARIA labels where appropriate.
- **Responsive**: Tailwind responsive classes for mobile/desktop.
- **Error Handling**: Graceful handling of `localStorage` errors.

## Project Structure
```
todo-app/
├─ .gitignore
├─ index.html
├─ package.json
├─ tailwind.config.cjs
├─ postcss.config.cjs
├─ vite.config.js
├─ src/
│  ├─ main.jsx
│  ├─ App.jsx
│  └─ components/
│     ├─ TodoApp.jsx
│     ├─ List.jsx
│     ├─ Item.jsx
│     ├─ HashtagInput.jsx
│     ├─ NewListForm.jsx
│     └─ NewItemForm.jsx
└─ README.md
```

## Development Steps
1. **Initialize Project**
   - `cd /root/todo-app`
   - `npm init -y`
   - Install dependencies: `npm i react react-dom @vitejs/plugin-react vite tailwindcss postcss autoprefixer gh-pages`
   - Install dev dependencies: `npm i -D @types/react @types/react-dom`
2. **Configure Tailwind**
   - Run `npx tailwindcss init -p` to generate `tailwind.config.cjs` and `postcss.config.cjs`.
   - Edit `tailwind.config.cjs` to enable JIT and specify `content` paths (`src/**/*.{js,jsx,ts,tsx}`).
3. **Set Up Vite**
   - Create `vite.config.js` with `plugin-react()` and `base: './'`.
4. **Create Source Files**
   - `src/main.jsx`: ReactDOM.render(<App />, ...).
   - `src/App.jsx`: Main component handling list selection, item input, and rendering.
   - Implement small components (`List`, `Item`, `HashtagInput`, `NewListForm`, `NewItemForm`) for clarity.
5. **State Management**
   - Use a single context or a `useReducer` to manage:
     - `lists`: `{ [hashtag]: [{ id, text, completed }, ...] }`
     - `currentHashtag`: string.
   - Persist `lists` to `localStorage` on each change.
6. **UI Components**
   - **NewListForm**: Input for list name, optional hashtag input, add button.
   - **NewItemForm**: Text input, add button, optional hashtag tag chip.
   - **List**: Displays items filtered by current hashtag; includes toggle checkbox.
   - **Search**: Input to filter items by hashtag; optionally show a dropdown of existing hashtags.
7. **Styling**
   - Use Tailwind classes for layout (flex, grid), buttons, inputs, and responsive design.
8. **Testing**
   - Manual testing in dev mode (`npm run dev`).
   - Verify data persists across reloads.
9. **Build for Production**
   - `npm run build` (creates `dist/`).
   - Deploy using `gh-pages`:
     - Add `"homepage"` and `"gh-pages"` scripts in `package.json`.
     - Run `npm run deploy` (pushes `dist` to `gh-pages` branch).
10. **Git Workflow**
    - `git init`
    - `git add .`
    - `git commit -m "Initial commit"`
    - Create a new public repo on GitHub (e.g., `github.com/yourusername/todo-app`).
    - Link remote: `git remote add origin https://github.com/yourusername/todo-app.git`
    - `git push -u origin main`
    - Enable GitHub Pages in repo settings (source: `gh-pages` branch).

## Risks & Mitigations
- **LocalStorage size**: Limit total items or purge old lists if needed (not required for MVP).
- **Hashtag collisions**: Ensure hashtag uniqueness by normalizing (lowercase, trim).
- **Build size**: Keep dependencies minimal; use Vite's tree shaking.

## Success Criteria
- App runs locally with hot reload.
- Users can create multiple lists, add items, toggle completion, and search by hashtag.
- Data survives page reloads (verified via `localStorage` inspection).
- App is publicly accessible via GitHub Pages URL.

---

*End of plan.*