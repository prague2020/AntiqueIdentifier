const fs = require('fs');
const path = require('path');

const sizes = [72, 96, 128, 144, 152, 192, 384, 512];
const iconsDir = path.join(__dirname, '../client/public/icons');

if (!fs.existsSync(iconsDir)) {
  fs.mkdirSync(iconsDir, { recursive: true });
}

function generateSVG(size, isMaskable = false) {
  const padding = isMaskable ? size * 0.1 : 0;
  const innerSize = size - (padding * 2);
  const centerX = size / 2;
  const centerY = size / 2;
  
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <rect width="${size}" height="${size}" fill="#202217"/>
  <circle cx="${centerX}" cy="${centerY}" r="${innerSize * 0.35}" fill="#446084"/>
  <text x="${centerX}" y="${centerY + innerSize * 0.08}" 
        font-family="Georgia, serif" 
        font-size="${innerSize * 0.25}px" 
        font-weight="bold"
        fill="#D5B258" 
        text-anchor="middle">M</text>
  <text x="${centerX}" y="${centerY + innerSize * 0.22}" 
        font-family="Arial, sans-serif" 
        font-size="${innerSize * 0.08}px" 
        fill="#D5B258" 
        text-anchor="middle">ART</text>
</svg>`;
}

sizes.forEach(size => {
  const svg = generateSVG(size, false);
  fs.writeFileSync(path.join(iconsDir, `icon-${size}x${size}.svg`), svg);
  console.log(`Generated icon-${size}x${size}.svg`);
});

[192, 512].forEach(size => {
  const svg = generateSVG(size, true);
  fs.writeFileSync(path.join(iconsDir, `icon-maskable-${size}x${size}.svg`), svg);
  console.log(`Generated icon-maskable-${size}x${size}.svg`);
});

const appleTouchSizes = [120, 152, 167, 180];
appleTouchSizes.forEach(size => {
  const svg = generateSVG(size, false);
  fs.writeFileSync(path.join(iconsDir, `apple-touch-icon-${size}x${size}.svg`), svg);
  console.log(`Generated apple-touch-icon-${size}x${size}.svg`);
});

const defaultAppleIcon = generateSVG(180, false);
fs.writeFileSync(path.join(iconsDir, 'apple-touch-icon.svg'), defaultAppleIcon);
console.log('Generated apple-touch-icon.svg');

console.log('\nAll SVG icons generated successfully!');
console.log('Note: For production, convert these SVGs to PNGs using a tool like sharp or an online converter.');
