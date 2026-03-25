const fs = require('fs');
const path = require('path');

const sequenceDir = path.join(__dirname, '../public/sequence');

// Find all webp files in subdirectories
const findImages = (dir) => {
    const results = [];
    const items = fs.readdirSync(dir);

    for (const item of items) {
        const fullPath = path.join(dir, item);
        const stat = fs.statSync(fullPath);

        if (stat.isDirectory()) {
            results.push(...findImages(fullPath));
        } else if (path.extname(item) === '.webp') {
            results.push(fullPath);
        }
    }

    return results;
};

const images = findImages(sequenceDir);
console.log(`Found ${images.length} webp images`);

// Sort images by their frame number
images.sort((a, b) => {
    const frameA = parseInt(a.match(/frame_(\d+)/)?.[1] || '0');
    const frameB = parseInt(b.match(/frame_(\d+)/)?.[1] || '0');
    return frameA - frameB;
});

// Copy and rename to sequence root
images.forEach((imagePath, index) => {
    const newName = `frame_${index}.webp`;
    const newPath = path.join(sequenceDir, newName);

    // Only copy if not already in the right place
    if (imagePath !== newPath) {
        fs.copyFileSync(imagePath, newPath);
        console.log(`Copied ${path.basename(imagePath)} -> ${newName}`);
    }
});

console.log(`\nReorganized ${images.length} images to /public/sequence/`);
console.log('You can now delete the subdirectories if desired.');
