// Simple script to generate icon files for the X-Ray Lens Chrome extension
const fs = require('fs');
const path = require('path');

// Ensure the icons directory exists
const iconsDir = path.join(__dirname, 'xray-lens-extension', 'icons');
if (!fs.existsSync(iconsDir)) {
  fs.mkdirSync(iconsDir, { recursive: true });
}

// Generate a simple SVG for each icon size
const generateSVG = (size) => {
  const halfSize = size / 2;
  const quarterSize = size / 4;
  const strokeWidth = Math.max(1, Math.floor(size / 32));
  
  return `<svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
    <rect width="100%" height="100%" fill="white"/>
    <circle cx="${halfSize}" cy="${halfSize}" r="${halfSize - strokeWidth}" fill="#e74c3c" fill-opacity="0.2" stroke="#e74c3c" stroke-width="${strokeWidth}"/>
    <circle cx="${halfSize}" cy="${halfSize}" r="${quarterSize}" fill="#e74c3c" fill-opacity="0.6"/>
    <line x1="${strokeWidth * 2}" y1="${halfSize}" x2="${size - strokeWidth * 2}" y2="${halfSize}" stroke="#e74c3c" stroke-width="${strokeWidth}"/>
    <line x1="${halfSize}" y1="${strokeWidth * 2}" x2="${halfSize}" y2="${size - strokeWidth * 2}" stroke="#e74c3c" stroke-width="${strokeWidth}"/>
  </svg>`;
};

// Create SVG files for each size
const sizes = [16, 48, 128];
sizes.forEach(size => {
  const svg = generateSVG(size);
  const filePath = path.join(iconsDir, `icon${size}.svg`);
  fs.writeFileSync(filePath, svg);
  console.log(`Created ${filePath}`);
});

console.log('\nSVG icons have been created in the xray-lens-extension/icons directory.');
console.log('You will need to convert these SVG files to PNG format.');
console.log('\nTo do this:');
console.log('1. Open each SVG file in a browser');
console.log('2. Take a screenshot of each icon');
console.log('3. Use an image editor to save each screenshot as a PNG file with the same name (replacing .svg with .png)');
console.log('\nAlternatively, you can use online tools to convert SVG to PNG.');
