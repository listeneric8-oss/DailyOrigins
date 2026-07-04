const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const SRC = path.join(__dirname, "..", "public", "scroll animation");
const DEST = path.join(__dirname, "..", "public", "scroll-animation");

async function run() {
  const files = fs.readdirSync(SRC).filter((f) => /^frame_\d{4}\.jpg$/.test(f)).sort();
  console.log(`Optimizing ${files.length} frames...`);
  let totalIn = 0;
  let totalOut = 0;
  for (const file of files) {
    const srcPath = path.join(SRC, file);
    const destPath = path.join(DEST, file);
    const inStat = fs.statSync(srcPath);
    totalIn += inStat.size;
    await sharp(srcPath)
      .resize(960, 540, { fit: "cover" })
      .jpeg({ quality: 68, mozjpeg: true })
      .toFile(destPath);
    totalOut += fs.statSync(destPath).size;
  }
  console.log(`Done. In: ${(totalIn / 1024 / 1024).toFixed(1)}MB -> Out: ${(totalOut / 1024 / 1024).toFixed(1)}MB`);
}

run();
