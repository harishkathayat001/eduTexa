/**
 * JPEG logo → PNG with near-white background made transparent.
 * Run from app/: node scripts/make-logo-png.cjs
 */
const sharp = require("sharp");
const path = require("path");

const root = path.join(__dirname, "..");
const input = path.join(root, "public/edutaxa-logo.jpeg");
const output = path.join(root, "public/edutaxa-logo.png");

async function main() {
  const { data, info } = await sharp(input).ensureAlpha().raw().toBuffer({
    resolveWithObject: true,
  });

  const { width, height } = info;
  const out = Buffer.from(data);

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      const r = out[i];
      const g = out[i + 1];
      const b = out[i + 2];
      const max = Math.max(r, g, b);
      const min = Math.min(r, g, b);
      const spread = max - min;
      const avg = (r + g + b) / 3;

      if (avg > 232 && spread < 28) {
        const t = Math.min(1, (avg - 220) / 35);
        out[i + 3] = Math.round(255 * (1 - t));
      }
    }
  }

  await sharp(out, {
    raw: { width, height, channels: 4 },
  })
    .png({ compressionLevel: 9, effort: 10 })
    .toFile(output);

  console.log("Wrote", output);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
