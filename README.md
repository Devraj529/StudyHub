# STUDYHUB

A student dashboard built with HTML, CSS, and vanilla JavaScript. No accounts, backend, or runtime dependencies are required.

## Run locally

1. Open a terminal in the directory containing `index.html`, `style.css`, and `script.js`.
2. Run `python3 -m http.server 8000`.
3. Visit [http://localhost:8000](http://localhost:8000).

Use a static server instead of opening `index.html` directly so the browser can load the JavaScript module and provide a consistent storage origin. In Figma Make, use the existing preview.

## Data and reminders

Changes are saved in the current browser with `localStorage`. They do not sync across devices or browser origins. Reminders appear in the app only. Sample records are labeled **Demo**; reset or remove them in **Settings** without affecting your own records. **Clear saved data** resets the workspace without adding the samples back.
