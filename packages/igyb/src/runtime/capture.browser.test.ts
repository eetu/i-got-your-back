import { expect, test } from "vitest";

import { aurora } from "../patterns/aurora";
import { grain } from "../patterns/grain";
import { truchet } from "../patterns/truchet";
import { layers } from "./layers";

/** Alpha (0–255) of the middle pixel of the image behind `url`. */
async function centerAlpha(url: string): Promise<number> {
  const image = new Image();
  image.src = url;
  await image.decode();
  const canvas = document.createElement("canvas");
  canvas.width = image.width;
  canvas.height = image.height;
  const ctx = canvas.getContext("2d") as CanvasRenderingContext2D;
  ctx.drawImage(image, 0, 0);
  return ctx.getImageData(image.width >> 1, image.height >> 1, 1, 1).data[3];
}

test("capture() returns a PNG data URL for a single pattern", () => {
  const host = document.createElement("div");
  host.style.width = "120px";
  host.style.height = "90px";
  document.body.appendChild(host);

  const bg = truchet(host, { animate: false });
  bg.start();
  expect(bg.capture().startsWith("data:image/png")).toBe(true);

  bg.destroy();
  host.remove();
});

test.each([
  { name: "WebGL", pattern: aurora },
  { name: "Canvas2D", pattern: truchet },
])(
  "capture() flattens a layered stack with a $name base to a painted image",
  async ({ pattern }) => {
    const host = document.createElement("div");
    host.style.width = "120px";
    host.style.height = "90px";
    document.body.appendChild(host);

    const bg = layers([{ pattern }, { pattern: grain, blend: "overlay" }])(host);
    bg.start();
    expect(await centerAlpha(bg.capture())).toBe(255);

    bg.destroy();
    host.remove();
  },
);
