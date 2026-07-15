import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

const publicDir = './public';

// Check if sharp is installed
let sharpInstalled = false;
try {
  await import('sharp');
  sharpInstalled = true;
} catch (e) {
  // Not installed
}

if (!sharpInstalled) {
  console.log('Installing sharp package as a devDependency...');
  execSync('npm install --save-dev sharp', { stdio: 'inherit' });
}

// Re-import sharp dynamically
const sharpModule = await import('sharp');
const sharp = sharpModule.default;

const files = fs.readdirSync(publicDir);
for (const file of files) {
  if (file.startsWith('finishing_') && file.endsWith('.png')) {
    const pngPath = path.join(publicDir, file);
    const webpName = file.replace('.png', '.webp');
    const webpPath = path.join(publicDir, webpName);
    
    console.log(`Converting ${file} to WebP...`);
    await sharp(pngPath)
      .webp({ quality: 80 })
      .toFile(webpPath);
    
    console.log(`Successfully saved ${webpName}`);
  }
}
console.log('Image conversion complete!');
