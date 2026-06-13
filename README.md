# WP Theme — Vite + React + Tailwind CSS WordPress Starter

A modern WordPress starter template.

## Structure

```
wp-theme/
├── style.css          # Theme metadata (required by WordPress)
├── index.php          # Main WordPress template (renders #root)
├── header.php         # WordPress header
├── footer.php         # WordPress footer
├── functions.php      # Enqueues built assets from /dist
├── index.html         # Vite dev entry point
├── vite.config.js
├── src/
│   ├── main.jsx       # React entry
│   ├── App.jsx
│   ├── index.css      # Tailwind imports + custom theme
│   └── components/
│       ├── Header.jsx
│       ├── Hero.jsx
│       ├── PostCard.jsx
│       ├── Sidebar.jsx
│       └── Footer.jsx
└── dist/              # Built assets (generated)
```

## Development

```bash
npm run dev       # Vite dev server with HMR
npm run build     # Production build → /dist
npm run watch     # Watch mode, rebuilds on change
```

## WordPress Setup

1. Copy this folder into `wp-content/themes/`
2. Run `npm run build` to generate the `dist/` folder
3. Activate the theme in **WordPress Admin → Appearance → Themes**
4. The React app renders inside `#root` via `index.php`

The theme works entirely through the Vite build output. `functions.php` reads `.vite/manifest.json` from `dist/` to enqueue the correct CSS and JS files.
