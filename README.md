<div align="center">

# Studio Blocks

**Interactive, accessible blocks for the WordPress block editor.**

Tabs · FAQ with schema · Pricing table with a billing toggle · Animated stats counter. Written in React, server-rendered in PHP and powered by the **WordPress Interactivity API**.

[**▶ Try the live demo**](https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/zebicninoslav/studio-blocks/main/playground/blueprint.json) · [Download](https://github.com/zebicninoslav/studio-blocks/archive/refs/heads/main.zip) · [Author](https://zebicninoslav.github.io/)

![Studio Blocks preview](docs/preview.png)

</div>

## The blocks

| Block | What it does | Highlights |
|---|---|---|
| **Tabs** | Tabbed content with any blocks inside each tab | WAI-ARIA tabs pattern, arrow/Home/End keys, roving tabindex, two styles |
| **FAQ** | Accordion of questions and answers | Optional `FAQPage` JSON-LD for Google rich results, single or multi-open, smooth CSS-only height animation |
| **Pricing table** | Plans with a monthly / yearly switch | Prices rendered by the server (indexable), instant toggle, highlighted plan & badge |
| **Stats counter** | Key numbers that count up on scroll | Final numbers are in the HTML, `IntersectionObserver`, respects `prefers-reduced-motion`, locale-aware formatting |

## How it's built

- **Editor:** React components using `@wordpress/block-editor` and `@wordpress/components`, with inline editing (RichText) and sidebar controls.
- **Front end:** dynamic blocks (`render.php`) + **Interactivity API** stores (`view.js`, loaded as ES modules through the Script Modules API). Server-side derived state means the first paint already matches the interactive state: no flicker, no layout shift.
- **No jQuery, no front-end framework bundle.** The view scripts are a few hundred bytes each.
- **Build:** a 100-line [esbuild](https://esbuild.github.io/) script (`scripts/build.mjs`) that does what `@wordpress/scripts` does for this project: JSX, `@wordpress/*` externals and `*.asset.php` dependency files, in well under a second.

```
src/blocks/<block>/
├── block.json     # Metadata, attributes, supports
├── index.js       # Editor UI (React)
├── render.php     # Server rendering + Interactivity directives
├── view.js        # Interactivity API store (front end)
├── style.css      # Front-end + editor styles
└── editor.css     # Editor-only styles
```

## Development

```bash
npm install
npm run start      # watch mode
npm run build      # production build into build/
```

`build/` is committed so the plugin works straight from GitHub (and in the Playground demo). CI rebuilds it on every push to make sure it compiles.

## Requirements

WordPress 6.6+ · PHP 7.4+

## License

GPLv2 or later.

---

Made by [Ninoslav Zebic](https://zebicninoslav.github.io/), a WordPress developer from Serbia.
