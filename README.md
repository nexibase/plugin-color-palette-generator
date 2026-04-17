# Color Palette Generator — Nexibase Plugin

A lightweight color-palette generator plugin for [Nexibase](https://nexibase.com). Generate random hex palettes, lock favorites, copy hex codes, and export as CSS variables — all in the browser, no backend required.

![Color Palette Generator screenshot](screenshots/preview.png)

## Features

- **5-color random palettes** generated with pure `Math.random()` — no API key, no AI call
- **Per-slot lock** — keep colors you like, regenerate the rest
- **Copy-to-clipboard** for individual hex codes or all colors at once
- **Export as CSS variables** — copies a `:root { --color-1: ... }` block to clipboard
- **Keyboard shortcuts** — `Space` to generate, `C` to copy all, `E` to export CSS
- **Friendly color names** (Red / Blue / Pink / etc.) displayed above each hex
- **Toast notifications** via `react-hot-toast`
- **Light and dark mode** via Tailwind CSS
- **Fully client-side** — no database, no admin UI, no server API

## Installation

1. Copy the plugin directory into your Nexibase project:

   ```bash
   git clone https://github.com/nexibase/plugin-color-palette-generator.git \
     your-nexibase-project/src/plugins/color-palette-generator
   ```

   (or drop the `plugin.ts` and `routes/` folder directly into `src/plugins/color-palette-generator/`)

2. Install the one runtime dependency the plugin needs:

   ```bash
   npm install react-hot-toast
   ```

3. Run the Nexibase plugin scanner and start the dev server:

   ```bash
   npm run dev
   ```

   The plugin scanner auto-registers the route. Visit `/color-palette-generator` in your browser.

## Files

```
plugin.ts                   Plugin manifest (name, slug, version)
routes/page.tsx             The generator page (client component)
screenshots/preview.png     Preview image for this README
```

## Built with

[vibe-coding-recipes](https://nexibase.com/vibe-coding-recipes) — the recipe that seeded this plugin: https://nexibase.com/vibe-coding-recipes/color-palette-generator

## License

MIT
