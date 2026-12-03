import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readdir, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import test from "node:test";
import sharp from "sharp";

const art = new URL("../public/deko/", import.meta.url);

test("source cutouts have distinct silhouettes and a transparent margin on all four sides", async () => {
  const flowers = (await readdir(new URL("flowers/", art))).filter(file => file.endsWith(".webp"));
  const balloons = (await readdir(art)).filter(file => /^balloon-.*\.webp$/.test(file));
  assert.equal(flowers.length, 16);
  assert.equal(balloons.length, 4);

  const seen = new Set();
  for (const name of [...flowers.map(file => "flowers/" + file), ...balloons]) {
    const cutout = sharp(fileURLToPath(new URL(name, art)));
    const { data, info } = await cutout.extractChannel("alpha").raw().toBuffer({ resolveWithObject: true });
    const { width, height } = info;
    assert.ok(data.includes(255), `${name} has a visible subject`);
    for (let y = 0; y < height; y++) {
      const row = data.subarray(y * width, (y + 1) * width);
      const touchesEdge = y === 0 || y === height - 1 ? row.some(alpha => alpha > 0) : row[0] || row[width - 1];
      assert.ok(!touchesEdge, `${name} touches the outside of the image`);
    }
    const silhouette = createHash("sha256").update(data).digest("hex");
    assert.ok(!seen.has(silhouette), `${name} repeats another silhouette`);
    seen.add(silhouette);
  }
});

test("the display is transparent outside the freestanding panels and plinth", async () => {
  const { data, info } = await sharp(fileURLToPath(new URL("display.svg", art)))
    .extractChannel("alpha").raw().toBuffer({ resolveWithObject: true });
  const alpha = (x, y) => data[y * info.width + x];
  for (const [x, y] of [[10, 10], [480, 20], [40, 300], [730, 300], [405, 555]]) {
    assert.equal(alpha(x, y), 0);
  }
  assert.equal(alpha(420, 300), 255);
  assert.equal(alpha(230, 360), 255);
  assert.equal(alpha(405, 480), 255);
});

test("each designer option has a distinct silhouette that stays aligned across its five palettes", async () => {
  const previews = JSON.parse(await readFile(new URL("../src/_components/DekoConcept/design-thumbnails.json", import.meta.url), "utf8"));
  const silhouettes = new Set();
  for (const style of ["arch", "bow", "canopy", "rainbow"]) {
    const masks = new Set();
    const colours = new Set();
    for (const palette of ["blush", "champagne", "sage", "pastel", "pearl"]) {
      const picture = sharp(fileURLToPath(new URL(`designs/${style}/${palette}.webp`, art)));
      const info = await picture.metadata();
      assert.deepEqual([info.width, info.height, info.hasAlpha], [1440, 1080, true]);
      const alpha = await picture.clone().extractChannel("alpha").raw().toBuffer();
      masks.add(createHash("sha256").update(alpha).digest("hex"));
      const thumbnail = await picture.flatten().resize(40, 30).raw().toBuffer();
      const instant = await sharp(Buffer.from(previews[style][palette], "base64")).flatten().resize(40, 30).raw().toBuffer();
      const colourError = thumbnail.reduce((sum, value, i) => sum + Math.abs(value - instant[i]), 0) / thumbnail.length;
      assert.ok(colourError < 4, `The instant preview does not match ${style}/${palette}`);
      colours.add(createHash("sha256").update(thumbnail).digest("hex"));
    }
    assert.equal(masks.size, 1, `${style} moved when its palette changed`);
    assert.equal(colours.size, 5, `${style} repeats a colourway`);
    silhouettes.add([...masks][0]);
  }
  assert.equal(silhouettes.size, 4);
});
