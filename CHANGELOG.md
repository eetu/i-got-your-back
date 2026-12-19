# Changelog

Notable changes to `@anarkisti/igyb`. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and igyb uses
[Semantic Versioning](https://semver.org/spec/v2.0.0.html): while it is 0.y, a minor release may
break.

## [Unreleased]

### Fixed

- `layers(...).capture()` returned a blank image before the first frame, and left out the WebGL
  layers after it.

## [0.5.0] - 2026-07-23

### Added

- **Layers:** `layers([...])` stacks patterns, WebGL and Canvas2D alike, each with its own
  opacity and blend mode, with `grain`, `vignette`, `scanlines` and `spotlight` overlays.
- `capture()` renders one frame of a background, single or layered, as a data URL: a poster for
  SSR or reduced motion.
- Patterns: `gradientMesh`, `ripple` (rings from every touch point) and `spotlight`.
- Themes: `sunset`, `ocean`, `cyberpunk` and `forest`.
- `@anarkisti/igyb/registry` lists every pattern and overlay with its parameters, for pickers,
  randomizing and generated controls.
- `@anarkisti/igyb/element`: an `<igyb-background>` web component for any framework;
  `register()` defines it.
- `themeTransition` crossfades the palette over that many seconds when the theme changes.
- `autoPause`, on by default, stops the loop while the tab is hidden or the background is
  scrolled offscreen.
- `pointerSmoothing` eases the pointer, `interactive: 'fine'` reacts to a mouse or trackpad only,
  and interactive patterns follow every touch point. Pattern authors get `pointer.points` and
  `env.scroll`.

### Fixed

- WebGL patterns read `rgb()` palette colours, not only hex.

## [0.4.0] - 2026-07-22

### Added

- **CSS-variable theming:** `paletteFromCSS(map, el?)`, a `theme` given as a function, and the
  background's `refresh()`, which re-themes in place on a light/dark switch.
- `@anarkisti/igyb/core` exports the colour helpers `toRgb`, `toRgbString`, `mix`, `lighten` and
  `darken`.
- `glyphTile`: a glyph callback's `GlyphEnv` carries the resolved `palette`.

## [0.3.0] - 2026-07-22

### Added

- `pointerSource: 'window'` lets interactive patterns follow the pointer behind
  `pointer-events: none`, as a full-page background is.

## [0.2.0] - 2026-07-22

### Added

- `glyphTile`: a `GlyphDraw` callback gets a fourth argument, `GlyphEnv`, with the animation
  `time` and the cell's pointer `highlight`.

## [0.1.0] - 2026-07-22

### Added

- **First release:** animated, themeable backgrounds on a canvas, one tree-shakeable module per
  pattern (`@anarkisti/igyb/patterns/*`), with a core (`@anarkisti/igyb/core`) and a Svelte
  `<Background>` (`@anarkisti/igyb/svelte`).
- Patterns: `flowField`, `plasma`, `aurora`, `metaballs`, `voronoi` (WebGL); `particles`,
  `truchet`, `hex`, `iso`, `dotGrid`, `matrixRain`, `starfield`, `waveLines`, `lowPoly` and
  `glyphTile`, which tiles a text or drawn glyph (Canvas2D).
- Themes: `ink`, `neon`, `pastel`, `terminal`, `mono`, `paper` and `halo`, or a palette of your
  own; `prefers-reduced-motion` freezes to a still frame.

[Unreleased]: https://github.com/eetu/i-got-your-back/compare/v0.5.0...HEAD
[0.5.0]: https://github.com/eetu/i-got-your-back/compare/v0.4.0...v0.5.0
[0.4.0]: https://github.com/eetu/i-got-your-back/compare/v0.3.0...v0.4.0
[0.3.0]: https://github.com/eetu/i-got-your-back/compare/c96d53f...v0.3.0
[0.2.0]: https://github.com/eetu/i-got-your-back/compare/cf31b69...c96d53f
[0.1.0]: https://github.com/eetu/i-got-your-back/tree/cf31b69
