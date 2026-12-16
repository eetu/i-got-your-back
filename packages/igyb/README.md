# @anarkisti/igyb

**▶ [Live demo](https://eetu.github.io/i-got-your-back/)**

Animated backgrounds for the web, from geometric tiles to WebGL generative art. Use them from plain
JavaScript, as a Svelte component or as a custom element in any framework.

```sh
yarn add @anarkisti/igyb
```

- [Usage](#usage): [JavaScript](#javascript), [Svelte](#svelte), [custom element](#custom-element),
  [React](#react)
- [Patterns](#patterns), [options](#options), [methods](#methods) and [themes](#themes)
- [Layers](#layers)
- [Themes from CSS variables](#themes-from-css-variables)
- [Custom glyphs](#custom-glyphs)
- [Listing every pattern](#listing-every-pattern)
- [Writing a pattern](#writing-a-pattern)

## Usage

A background fills its host element, so give that element a height.

### JavaScript

```ts
import { flowField } from "@anarkisti/igyb/core";

const hero = document.querySelector<HTMLElement>("#hero")!;
const bg = flowField(hero, { theme: "neon", interactive: true });
bg.start();

bg.update({ theme: "terminal" }); // change options while it runs
bg.destroy(); // stop and remove the canvas
```

Your bundler drops the patterns you don't import. Without tree-shaking, import a single pattern from
its own path, such as `@anarkisti/igyb/patterns/flow-field`.

### Svelte

```svelte
<script>
  import { plasma } from "@anarkisti/igyb/core";
  import Background from "@anarkisti/igyb/svelte";
</script>

<div style="height: 100vh">
  <Background pattern={plasma} options={{ theme: "ink", interactive: true }} />
</div>
```

Changes to `options` apply to the running background. The component also takes `paused` and `class`.

### Custom element

```ts
import { register } from "@anarkisti/igyb/element";

register(); // defines <igyb-background>
```

```html
<igyb-background
  pattern="gradientMesh"
  theme="sunset"
  interactive
  style="display: block; height: 100vh"
></igyb-background>
```

The element looks its pattern up by import name, so it puts every pattern in the bundle. Its
attributes are `pattern`, `theme`, `interactive`, `speed` and `paused`.

### React

The custom element works in React. To bundle only the patterns you import, use a wrapper like this
one instead:

```tsx
import type { AnyBackgroundFactory, BaseOptions } from "@anarkisti/igyb/core";
import { useEffect, useRef } from "react";

type Props = {
  pattern: AnyBackgroundFactory;
  options?: BaseOptions & Record<string, unknown>;
  paused?: boolean;
};

export function Background({ pattern, options, paused }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const bg = useRef<ReturnType<AnyBackgroundFactory> | null>(null);
  useEffect(() => {
    bg.current = pattern(host.current!, options);
    if (!paused) bg.current.start();
    return () => bg.current?.destroy();
  }, [pattern]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => bg.current?.update(options ?? {}), [options]);
  useEffect(() => (paused ? bg.current?.stop() : bg.current?.start()), [paused]);
  return <div ref={host} style={{ position: "relative", width: "100%", height: "100%" }} />;
}
```

## Patterns

Import patterns by name from `@anarkisti/igyb/core`. Sizes and distances are in CSS pixels.

| Pattern       | Import         | Renderer | Options and defaults                                          |
| ------------- | -------------- | -------- | ------------------------------------------------------------- |
| Flow field    | `flowField`    | WebGL    | `scale: 1.8`                                                  |
| Plasma        | `plasma`       | WebGL    | `scale: 3.5`                                                  |
| Gradient mesh | `gradientMesh` | WebGL    | `scale: 1.2`                                                  |
| Aurora        | `aurora`       | WebGL    | `scale: 1.5`                                                  |
| Metaballs     | `metaballs`    | WebGL    | `size: 1`                                                     |
| Voronoi       | `voronoi`      | WebGL    | `scale: 5`                                                    |
| Particles     | `particles`    | Canvas2D | `spacing: 110`, `linkDistance: 130`, `pointerMode: "attract"` |
| Ripple        | `ripple`       | Canvas2D | `expand: 160`, `life: 2.4`, `interval: 0.16`                  |
| Matrix rain   | `matrixRain`   | Canvas2D | `fontSize: 16`, `trail: 14`                                   |
| Starfield     | `starfield`    | Canvas2D | `count: 700`, `warp: 1`                                       |
| Truchet       | `truchet`      | Canvas2D | `tile: 52`, `lineWidth: 7`                                    |
| Hex           | `hex`          | Canvas2D | `radius: 34`, `gap: 3`                                        |
| Isometric     | `iso`          | Canvas2D | `size: 40`                                                    |
| Dot grid      | `dotGrid`      | Canvas2D | `spacing: 34`, `dotSize: 3`                                   |
| Wave lines    | `waveLines`    | Canvas2D | `spacing: 26`, `amplitude: 1`                                 |
| Low poly      | `lowPoly`      | Canvas2D | `cell: 72`                                                    |
| Glyph tile    | `glyphTile`    | Canvas2D | `glyph`, `size: 44`, `layout: "grid"`, `jitterRotate: 0`      |

Four more are transparent overlays, made to go on top of other patterns as [layers](#layers):

| Overlay   | Import      | Options and defaults             |
| --------- | ----------- | -------------------------------- |
| Grain     | `grain`     | `intensity: 0.08`, `scale: 1.5`  |
| Vignette  | `vignette`  | `intensity: 0.55`, `inner: 0.45` |
| Scanlines | `scanlines` | `spacing: 4`, `intensity: 0.22`  |
| Spotlight | `spotlight` | `radius: 200`, `dim: 0.72`       |

WebGL patterns need WebGL 2 and throw an error when the browser can't provide it.

## Options

Every pattern also accepts these options:

| Option             | Default     | Effect                                                         |
| ------------------ | ----------- | -------------------------------------------------------------- |
| `theme`            | `"ink"`     | theme name, palette, or a function returning either            |
| `animate`          | `true`      | animation on or off                                            |
| `speed`            | `1`         | animation speed multiplier                                     |
| `interactive`      | `false`     | pointer reactions; `"fine"` for mouse and trackpad only        |
| `pointerSource`    | `"element"` | where the pointer is tracked; `"window"` for the whole page    |
| `pointerSmoothing` | `0`         | pointer easing; `0.2` to `0.5` is smooth                       |
| `themeTransition`  | `0`         | crossfade between themes, in seconds                           |
| `reducedMotion`    | `"respect"` | still frame under `prefers-reduced-motion`; `"off"` to animate |
| `autoPause`        | `true`      | pause in a hidden tab or when scrolled out of view             |
| `dpr`              | automatic   | device pixel ratio; the screen's, up to 2, by default          |

Set `pointerSource: "window"` when the background sits behind content or has `pointer-events: none`,
because its canvas gets no pointer events there.

## Methods

| Method                     | Effect                                                       |
| -------------------------- | ------------------------------------------------------------ |
| `start()`, `stop()`        | run or pause the animation                                   |
| `update(options)`          | change options in place                                      |
| `refresh()`                | call the `theme` function again and repaint                  |
| `resize()`                 | measure the host again; automatic when the host changes size |
| `capture(type?, quality?)` | current frame as a data URL, PNG by default                  |
| `destroy()`                | stop, remove the canvas and its listeners                    |

## Themes

| Theme       | Look                          |
| ----------- | ----------------------------- |
| `ink`       | indigo on near-black, default |
| `neon`      | bright neon on black          |
| `pastel`    | soft pastels on warm white    |
| `terminal`  | phosphor green on dark        |
| `mono`      | greys on dark                 |
| `paper`     | dark neutrals on off-white    |
| `halo`      | warm orange on dark           |
| `sunset`    | coral and amber on plum       |
| `ocean`     | blues and cyans on dark teal  |
| `cyberpunk` | magenta and cyan on black     |
| `forest`    | greens on dark                |

A palette of your own has a background, a foreground and any number of accents. Patterns cycle
through the accents, so a single one gives a monochrome result:

```ts
import { hex } from "@anarkisti/igyb/core";

hex(el, { theme: { bg: "#0d0d0f", fg: "#fff", accents: ["#e8630a"] } });
```

## Layers

`layers` stacks patterns into one background. Each layer can have an opacity and a CSS blend mode,
and WebGL and Canvas2D patterns mix freely:

```ts
import { aurora, grain, layers, particles, vignette } from "@anarkisti/igyb/core";

const stack = layers(
  [
    { pattern: aurora },
    { pattern: particles, blend: "screen", opacity: 0.6 },
    { pattern: grain, blend: "overlay", opacity: 0.5 },
    { pattern: vignette, options: { animate: false } },
  ],
  { theme: "sunset" }, // shared by every layer
);

const bg = stack(el);
bg.start();
```

The result works like any other pattern, so you can also pass `stack` to the Svelte component.

## Themes from CSS variables

`paletteFromCSS` reads a palette from CSS custom properties. Pass it inside a function, and call
`refresh()` after the variables change, for example when the page switches between light and dark:

```ts
import { glyphTile, paletteFromCSS } from "@anarkisti/igyb/core";

const map = { bg: "--surface", fg: "--ink", accents: ["--accent"] };
const bg = glyphTile(el, { theme: () => paletteFromCSS(map) });
bg.start();

// after the new values are on the page:
bg.refresh();
```

The variables are read from `<html>` unless you pass another element as the second argument.

## Custom glyphs

`glyphTile` repeats a character, an emoji or anything you draw yourself. A drawing function gets the
palette and a `highlight` from 0 to 1 that rises as the pointer comes closer:

```ts
import { glyphTile, lighten, mix } from "@anarkisti/igyb/core";

glyphTile(el, {
  interactive: true,
  glyph(ctx, size, _index, { palette, highlight }) {
    ctx.strokeStyle = mix(palette.fg, lighten(palette.fg, 0.8), highlight);
    ctx.strokeRect(-size / 4, -size / 4, size / 2, size / 2);
  },
});
```

Pass an array to vary the glyph from cell to cell. The color helpers `mix`, `lighten`, `darken` and
`toRgb` take hex or `rgb()` colors, and `toRgbString` turns an `[r, g, b]` array back into one.

## Listing every pattern

`@anarkisti/igyb/registry` exports `patterns`, `overlays` and `themeNames`, which is enough to build
a gallery or a shuffle button. Each pattern comes with its name, defaults and adjustable options.
The registry imports every pattern, so use `core` when you need only a few.

## Writing a pattern

`defineCanvas2D` turns a function that draws one frame into a pattern with all the options and
methods above:

```ts
import { defineCanvas2D } from "@anarkisti/igyb/core";

export const stripes = defineCanvas2D<{ width: number }>({
  defaults: { width: 20 },
  frame({ ctx, surface, palette, time, options }) {
    const width = options.width * surface.dpr;
    ctx.fillStyle = palette.bg;
    ctx.fillRect(0, 0, surface.width, surface.height);
    ctx.fillStyle = palette.fg;
    const offset = (time * width) % (width * 2);
    for (let x = offset - width * 2; x < surface.width; x += width * 2) {
      ctx.fillRect(x, 0, width, surface.height);
    }
  },
});
```

`surface` is measured in device pixels, so multiply CSS pixels by `surface.dpr`. `defineWebGL` takes
the same shape and passes a WebGL 2 context as `gl`.

Put anything expensive in `setup`, which runs at the start and again after a resize or an update, and
keep the result in `env.state`. `env.pointer` holds the pointer position, with every touch in
`pointer.points`, and `env.scroll` holds how far the page is scrolled.
