const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const inputFile = 'C:\\Users\\Usuario\\.gemini\\antigravity-ide\\brain\\f19e03f6-12e3-4012-a2c2-47b49e99dad5\\media__1789249156155.jpg';
const publicDir = 'C:\\Users\\Usuario\\.gemini\\antigravity-ide\\scratch\\jorge-tavares-portfolio\\public';
const appDir = 'C:\\Users\\Usuario\\.gemini\\antigravity-ide\\scratch\\jorge-tavares-portfolio\\app';

async function run() {
  const sizes = [16, 32, 48, 180, 192, 512];
  
  // Clean old icons
  const oldIcons = ['/favicon.ico', '/favicon.png', '/icon.png', '/icon.svg', '/apple-icon.png', '/mark.svg'];
  for (const file of oldIcons) {
    const f1 = path.join(publicDir, file);
    if (fs.existsSync(f1)) fs.unlinkSync(f1);
    const f2 = path.join(appDir, file);
    if (fs.existsSync(f2)) fs.unlinkSync(f2);
  }

  // Generate PNGs
  for (const size of sizes) {
    const output = path.join(publicDir, `favicon-${size}x${size}.png`);
    await sharp(inputFile).resize(size, size, { fit: 'cover' }).toFile(output);
    console.log(`Generated: ${output}`);
  }
}

run().catch(console.error);
