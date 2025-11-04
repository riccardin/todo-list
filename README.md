# To‑Do App (Vanilla Web Stack)

A lightweight, accessible To‑Do application built with plain HTML, CSS, and JavaScript. No frameworks or build steps required.

## Features
- Add tasks, inline edit, toggle complete, delete
- Filters: `All`, `Active`, `Completed`
- Clear completed tasks
- Persistent storage via `localStorage`
- Responsive dark UI with accessible labels and live status updates

## Tech Stack
- HTML5
- CSS3
- JavaScript (ES6+)

## Project Structure
```
/.
├── index.html   # App markup and UI structure
├── style.css    # Styling (responsive, accessible, dark theme)
└── script.js    # App logic (CRUD, filters, persistence)
```

## Run Locally
- Quick open: double‑click `index.html` or drag it into a browser.
- Local server (recommended):
  - Python: `python3 -m http.server 3000` then visit `http://localhost:3000/`
  - Node (optional): `npm install -g serve` then `serve . -l 3000`

## Screenshots
Preview images are included under `docs/` and referenced here:

![Add and filter tasks](docs/screenshot-1.svg)
![Inline edit and clear completed](docs/screenshot-2.svg)

## Create GIF (Optional)
Record a short demo and convert to GIF.
- macOS recording: press `Shift+Cmd+5` → record a window or selection → save as `docs/demo.mov`.
- Convert to GIF (requires `ffmpeg`):
  - Install: `brew install ffmpeg`
  - Convert: `ffmpeg -i docs/demo.mov -vf "scale=800:-1:flags=lanczos,fps=15" -loop 0 docs/demo.gif`
- Then update README to embed it:

![App demo](docs/demo.gif)

## Tasks Executed
1. Scaffold vanilla web app files (HTML, CSS, JS)
2. Implement To‑Do logic: add, edit, toggle, delete, filter, persist
3. Style UI for clarity, responsiveness, and accessibility
4. Launch local server and open live preview

## Accessibility Notes
- Inputs and controls include `aria-label`s and live status updates (`aria-live="polite"`).
- Filter buttons reflect selection via `aria-selected`.
- Inline editing supports `Enter` (save) and `Escape` (cancel).

## Data Persistence
- Tasks are stored in `localStorage` under the key `todo-items-v1`.
- Clearing browser storage resets tasks.

## Future Enhancements (Optional)
- Drag‑and‑drop reordering
- Due dates and reminders
- Keyboard shortcuts for task actions
- Import/export tasks (JSON)