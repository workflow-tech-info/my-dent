const fs = require('fs');
const path = require('path');

const outputDir = path.join(__dirname, '../public/sequence');

// Ensure directory exists
if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
}

const totalFrames = 180;

for (let i = 0; i < totalFrames; i++) {
    const progress = Math.floor((i / totalFrames) * 100);
    // Simple SVG with frame number and progress
    const svgContent = `
<svg width="1920" height="1080" xmlns="http://www.w3.org/2000/svg">
  <rect width="100%" height="100%" fill="#000000"/>
  <text x="50%" y="50%" font-family="Arial" font-size="100" fill="#3b82f6" text-anchor="middle" dominant-baseline="middle">
    Frame ${i}
  </text>
  <text x="50%" y="60%" font-family="Arial" font-size="50" fill="#ffffff" text-anchor="middle" dominant-baseline="middle">
    ${progress}%
  </text>
  <rect x="0" y="0" width="${(i / totalFrames) * 1920}" height="20" fill="#3b82f6" />
</svg>`;

    // Write as .webp (Note: We are cheating here for placeholders. 
    // Browsers might strictly check mime type, but usually 'checking' image src with SVG content works if we name it .svg. 
    // However, the prompt asked for .webp. 
    // To be safe and minimal, I will save them as .svg, but the logic will need to look for .svg.
    // OR I can just save them as .svg and update the component to load .svg.
    // Let's stick to .svg for placeholders and assume the user will replace them with real webp later.
    // I'll update the component to look for .svg OR make the extension configurable.)

    // Actually, to avoid confusion, let's just make them .svg and I'll code the component to default to .webp but I will change it to .svg for now in the code, or add a comment.

    fs.writeFileSync(path.join(outputDir, `frame_${i}.svg`), svgContent);
}

console.log(`Generated ${totalFrames} placeholder frames in ${outputDir}`);
