import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const platesDir = path.join(root, 'public', 'images', 'plates');
const logoSrcDir = path.join(root, 'reference', 'logo');
const logoDestDir = path.join(root, 'public', 'logo');

async function copyLogosAndFavicons() {
  await fs.mkdir(logoDestDir, { recursive: true });
  const files = await fs.readdir(logoSrcDir);
  for (const file of files) {
    if (file === 'README.txt') continue;
    const src = path.join(logoSrcDir, file);
    await fs.copyFile(src, path.join(logoDestDir, file));
  }
  // Standard favicon locations at root of public/
  await fs.copyFile(path.join(logoSrcDir, 'favicon.svg'), path.join(root, 'public', 'favicon.svg'));
  await fs.copyFile(
    path.join(logoSrcDir, 'favicon-32.png'),
    path.join(root, 'public', 'favicon-32x32.png'),
  );
  await fs.copyFile(
    path.join(logoSrcDir, 'favicon-180.png'),
    path.join(root, 'public', 'apple-touch-icon.png'),
  );
  await fs.copyFile(
    path.join(logoSrcDir, 'favicon-512.png'),
    path.join(root, 'public', 'icon-512.png'),
  );
  console.log('Copied logos and favicons.');
}

async function convertPlates() {
  const specs = [
    { name: 'plate-tower-forest', width: 900, height: 1200 }, // 3:4 portrait
    { name: 'plate-key-candle', width: 1000, height: 750 }, // 4:3 landscape
    { name: 'plate-aem-armillary', width: 1000, height: 750 }, // 4:3 landscape
    { name: 'plate-commerce-scale', width: 1000, height: 750 }, // 4:3 landscape
    { name: 'plate-fonts-compass', width: 1000, height: 750 }, // 4:3 landscape
  ];

  for (const spec of specs) {
    const rawPath = path.join(platesDir, `${spec.name}.raw`);
    const outPath = path.join(platesDir, `${spec.name}.webp`);
    try {
      await fs.access(rawPath);
    } catch {
      console.warn(`Missing raw file: ${rawPath}`);
      continue;
    }
    const meta = await sharp(rawPath).metadata();
    await sharp(rawPath)
      .resize(spec.width, spec.height, { fit: 'cover', position: 'center' })
      .webp({ quality: 84, effort: 5 })
      .toFile(outPath);
    const stat = await fs.stat(outPath);
    console.log(
      `Converted ${spec.name}: ${meta.width}x${meta.height} (${meta.format}) -> ${spec.width}x${spec.height} webp (${Math.round(stat.size / 1024)} KB)`,
    );
    await fs.unlink(rawPath);
  }
}

async function generateOgImages() {
  const wordmarkSvg = await fs.readFile(path.join(logoSrcDir, 'grimm-wordmark-dark.svg'), 'utf8');
  const sealSvg = await fs.readFile(path.join(logoSrcDir, 'grimm-seal-wax.svg'), 'utf8');

  // Extract inner elements from wordmark and seal to embed cleanly in 1200x630 canvas
  const wordmarkInner = wordmarkSvg
    .trim()
    .replace(/^<svg[^>]*>/, '')
    .replace(/<\/svg>$/, '')
    .replace(/<title>[^<]*<\/title>/, '');
  const sealInner = sealSvg
    .trim()
    .replace(/^<svg[^>]*>/, '')
    .replace(/<\/svg>$/, '')
    .replace(/<title>[^<]*<\/title>/, '');

  const variants = [
    {
      filename: 'og-image.png',
      eyebrow: 'PROLOGUE // GRIMMDEV.COM',
      line1: 'Dark tales,',
      line2: 'bright code.',
      subtitle: 'Independent Software Engineering Studio · Porto Alegre, Brazil',
    },
    {
      filename: 'og-image-pt.png',
      eyebrow: 'PRÓLOGO // GRIMMDEV.COM',
      line1: 'Contos sombrios,',
      line2: 'código luminoso.',
      subtitle: 'Estúdio Independente de Engenharia de Software · Porto Alegre, Brasil',
    },
  ];

  for (const v of variants) {
    const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="halo" cx="78%" cy="46%" r="48%">
      <stop offset="0%" stop-color="#D9A441" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#0A0A0B" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="vignette" cx="50%" cy="45%" r="70%">
      <stop offset="55%" stop-color="#0A0A0B" stop-opacity="0"/>
      <stop offset="100%" stop-color="#050506" stop-opacity="0.72"/>
    </radialGradient>
  </defs>

  <!-- Ink Background -->
  <rect width="1200" height="630" fill="#0A0A0B"/>
  <rect width="1200" height="630" fill="url(#halo)"/>
  <rect width="1200" height="630" fill="url(#vignette)"/>

  <!-- Antique Book Double Hairline Frame -->
  <rect x="36" y="36" width="1128" height="558" rx="8" fill="none" stroke="#EDE6DA" stroke-opacity="0.16" stroke-width="1"/>
  <rect x="48" y="48" width="1104" height="534" rx="4" fill="none" stroke="#EDE6DA" stroke-opacity="0.08" stroke-width="1"/>

  <!-- Wordmark top-left -->
  <g transform="translate(88, 92) scale(0.56)">
    ${wordmarkInner}
  </g>

  <!-- Wax Seal top-right -->
  <g transform="translate(940, 88) scale(0.68)">
    ${sealInner}
  </g>

  <!-- Eyebrow -->
  <text x="88" y="236" font-family="ui-monospace, Consolas, monospace" font-size="18" letter-spacing="3.2" fill="#D9A441" font-weight="600">${v.eyebrow}</text>
  <line x1="88" y1="256" x2="176" y2="256" stroke="#EDE6DA" stroke-opacity="0.22" stroke-width="1"/>

  <!-- Headline -->
  <text x="88" y="346" font-family="Georgia, 'Times New Roman', serif" font-size="74" font-weight="500" fill="#EDE6DA" letter-spacing="-1">${v.line1}</text>
  <text x="88" y="432" font-family="Georgia, 'Times New Roman', serif" font-size="74" font-weight="500" font-style="italic" fill="#D9A441" letter-spacing="-1">${v.line2}</text>

  <!-- Footer rule & subtitle -->
  <line x1="88" y1="504" x2="1112" y2="504" stroke="#EDE6DA" stroke-opacity="0.14" stroke-width="1"/>
  <text x="88" y="544" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif" font-size="20" fill="#A8A298">${v.subtitle}</text>
  <text x="1112" y="544" text-anchor="end" font-family="ui-monospace, Consolas, monospace" font-size="16" letter-spacing="2.4" fill="#807D76">REACT · SHOPIFY · AEM · EDGE</text>
</svg>`;

    const outPath = path.join(root, 'public', v.filename);
    await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(outPath);
    const stat = await fs.stat(outPath);
    console.log(`Generated ${v.filename} (1200x630, ${Math.round(stat.size / 1024)} KB)`);
  }
}

await copyLogosAndFavicons();
await convertPlates();
await generateOgImages();
