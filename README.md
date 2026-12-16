# I Got Your Back

**▶ [Live demo](https://eetu.github.io/i-got-your-back/)**

Animated backgrounds for the web, from geometric tiles to WebGL generative art. The npm package is
[`@anarkisti/igyb`](https://www.npmjs.com/package/@anarkisti/igyb), and it works with or without a
framework.

- **Small bundles.** Import one pattern, and the others stay out of the bundle.
- **Themes that switch live.** Use a built-in palette, or bring colors of your own.
- **Interaction.** Patterns can react to the mouse and to touch.
- **Layers.** Stack several patterns, with blending, into one background.
- **Considerate motion.** Visitors who prefer reduced motion get a still image, and animation pauses
  when the background is out of view.

## Quick start

```sh
yarn add @anarkisti/igyb
```

```ts
import { flowField } from "@anarkisti/igyb/core";

const hero = document.querySelector<HTMLElement>("#hero")!;
const bg = flowField(hero, { theme: "neon", interactive: true });
bg.start();
```

The background fills its host element, so give that element a height.

The [package README](packages/igyb/README.md) covers Svelte, React and plain HTML, and lists every
pattern, option and theme. It also shows how to write a pattern.

## Develop

The library is in `packages/igyb`, and the playground is in `examples/svelte-gallery`. Use the Node
version in `.node-version`. Yarn is included in the repository.

```sh
yarn install
yarn workspace @anarkisti/igyb playwright install chromium   # once, for the browser tests
yarn dev        # playground, with the library served from source
yarn validate   # lint, typecheck and test
yarn build      # library and playground
yarn size       # bundle-size limits, measured on the build
```

## License

MIT © eetu
