import sharp from "sharp";
import fs from "fs/promises";

const jobs = [
  {
    input: "src/assets/brand-system.jpg",
    output: "src/assets/brand-system.webp",
    width: 1600,
    quality: 78,
  },
  {
    input: "src/assets/belfoundry-identity.jpg",
    output: "src/assets/belfoundry-identity.webp",
    width: 1400,
    quality: 80,
  },
  {
    input: "src/assets/txmeg-mockup.jpg",
    output: "src/assets/txmeg-mockup.webp",
    width: 1400,
    quality: 80,
  },
  {
    input: "src/assets/odum-transformation.jpg",
    output: "src/assets/odum-transformation.webp",
    width: 1400,
    quality: 80,
  },
  {
    input: "src/assets/hero-mark.png",
    output: "src/assets/hero-mark.webp",
    width: 1200,
    quality: 82,
  },
];

for (const job of jobs) {
  await sharp(job.input)
    .resize({
      width: job.width,
      withoutEnlargement: true,
    })
    .webp({
      quality: job.quality,
      effort: 6,
    })
    .toFile(job.output);

  console.log(`Created ${job.output}`);
}

await sharp("public/og-image.png")
  .resize({
    width: 1200,
    height: 630,
    fit: "cover",
  })
  .jpeg({
    quality: 82,
    mozjpeg: true,
  })
  .toFile("public/og-image.jpg");

console.log("Created public/og-image.jpg");

await sharp("public/favicon.png")
  .resize({
    width: 96,
    height: 96,
    fit: "contain",
  })
  .png({
    compressionLevel: 9,
    adaptiveFiltering: true,
  })
  .toFile("public/favicon-optimized.png");

console.log("Created public/favicon-optimized.png");

await fs.rename("public/favicon.png", "public/favicon-original.png");
await fs.rename("public/favicon-optimized.png", "public/favicon.png");

console.log("Replaced public/favicon.png with optimized version");
