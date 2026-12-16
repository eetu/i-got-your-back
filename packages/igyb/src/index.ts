// Public types

// Patterns (each is independently tree-shakeable)
export { type AuroraOptions, aurora } from "./patterns/aurora";
export { type DotGridOptions, dotGrid } from "./patterns/dot-grid";
export { type FlowFieldOptions, flowField } from "./patterns/flow-field";
export {
  type Glyph,
  type GlyphDraw,
  type GlyphEnv,
  type GlyphTileOptions,
  glyphTile,
} from "./patterns/glyph-tile";
export { type GradientMeshOptions, gradientMesh } from "./patterns/gradient-mesh";
export { type GrainOptions, grain } from "./patterns/grain";
export { type HexOptions, hex } from "./patterns/hex";
export { type IsoOptions, iso } from "./patterns/iso";
export { type LowPolyOptions, lowPoly } from "./patterns/low-poly";
export { type MatrixRainOptions, matrixRain } from "./patterns/matrix-rain";
export { type MetaballsOptions, metaballs } from "./patterns/metaballs";
export { type ParticlesOptions, particles } from "./patterns/particles";
export { type PlasmaOptions, plasma } from "./patterns/plasma";
export { type RippleOptions, ripple } from "./patterns/ripple";
export { type ScanlinesOptions, scanlines } from "./patterns/scanlines";
export { type SpotlightOptions, spotlight } from "./patterns/spotlight";
export { type StarfieldOptions, starfield } from "./patterns/starfield";
export { type TruchetOptions, truchet } from "./patterns/truchet";
export { type VignetteOptions, vignette } from "./patterns/vignette";
export { type VoronoiOptions, voronoi } from "./patterns/voronoi";
export { type WaveLinesOptions, waveLines } from "./patterns/wave-lines";
// Color helpers — for drawing your own glyphs/marks against a themed palette
export { darken, lighten, mix, toRgb, toRgbString } from "./runtime/color";
// Authoring helpers — build your own patterns
export type { Canvas2DEnv, WebGLEnv } from "./runtime/define";
export { defineCanvas2D, defineWebGL } from "./runtime/define";
// Compositor — stack patterns into one background
export { type Layer, layers } from "./runtime/layers";
export type { PatternEnv } from "./runtime/mount";
export type { Scroll } from "./runtime/scroll";
// Themes
export { type CSSVarMap, paletteFromCSS, type ResolvedPalette } from "./runtime/theme";
export {
  cyberpunk,
  forest,
  halo,
  ink,
  mono,
  neon,
  ocean,
  palettes,
  paper,
  pastel,
  sunset,
  terminal,
} from "./themes/palettes";
export type {
  AnyBackgroundFactory,
  Background,
  BackgroundFactory,
  BaseOptions,
  Palette,
  ThemeInput,
  ThemeName,
} from "./types";
