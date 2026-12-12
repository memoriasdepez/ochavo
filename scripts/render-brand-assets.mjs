// Optional artwork export. The checked-in PNGs keep native builds independent of Sharp.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {existsSync, mkdirSync, readFileSync, writeFileSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const require = createRequire(import.meta.url);
const sharp = require(process.argv.find(arg => arg.startsWith('--sharp='))?.slice(8) || 'sharp');
const master = readFileSync(path.join(root, 'assets/brand/ochavo-mark.svg'), 'utf8');
const portrait = master.replace(/<rect id="background"[^>]+\/>/, '');
assert.notEqual(master, portrait, 'Separate the background from Chavo before exporting');
const ios = 'ios/App/App/Assets.xcassets/';
const android = 'android/app/src/main/res/';

async function exportIcon(file, artwork, size, {padding = 0, surface} = {}) {
  const target = path.join(root, file);
  mkdirSync(path.dirname(target), {recursive: true});
  const image = sharp(Buffer.from(artwork), {density: 144}).resize(size - 2*padding);
  if (padding) image.extend({top: padding, bottom: padding, left: padding, right: padding, background: '#00000000'});
  if (surface) image.flatten({background: surface});
  const info = await image.png({compressionLevel: 9}).toFile(target);
  assert.equal(info.width, size);
  assert.equal(info.height, size);
  assert.equal(info.channels, surface ? 3 : 4);
  console.log(file, info.width, info.height, info.channels === 3 ? 'RGB' : 'RGBA');
  return target;
}

// Stores supply the corner mask. LaunchScreen.storyboard uses this exact solid surface.
writeFileSync(path.join(root, 'ios/brand/viruta-mark.svg'), master);
await exportIcon(ios+'AppIcon.appiconset/AppIcon-512@2x.png', master, 1024, {surface: '#2bb84a'});
await exportIcon(ios+'BrandMark.imageset/viruta-mark.png', portrait, 1024, {surface: '#f2f5ed'});
await exportIcon('assets/brand/icono-google-play-512.png', master, 512, {surface: '#2bb84a'});

// The iOS-only mirror has no Android resources. Android masks a 108 dp foreground
// at runtime, leaving a guaranteed 66 dp centre circle. Check the actual alpha.
if (existsSync(path.join(root, android))) {
  const file = await exportIcon(android+'drawable-xxxhdpi/brote_mark.png', portrait, 432, {padding: 74});
  const alpha = await sharp(file).extractChannel('alpha').raw().toBuffer();
  assert.ok(alpha.includes(255) && alpha.includes(0));
  for (const [index, value] of alpha.entries()) {
    if (value < 8) continue;
    const x = index % 432 + 0.5, y = Math.floor(index / 432) + 0.5;
    assert.ok(Math.hypot(x - 216, y - 216) <= 33 * 4, 'Portrait exceeds the adaptive icon safe area');
  }
}
