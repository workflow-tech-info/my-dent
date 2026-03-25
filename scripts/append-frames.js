const fs = require('fs');
const path = require('path');

const sequenceDir = path.join(__dirname, '../public/sequence');

// Count existing frames
const existingFrames = fs.readdirSync(sequenceDir)
    .filter(f => f.match(/^frame_\d+\.webp$/))
    .length;

console.log(`Found ${existingFrames} existing frames`);

// Find all new frames with delay naming
const findNewFrames = (dir) => {
    const results = [];
    const items = fs.readdirSync(dir);

    for (const item of items) {
        const fullPath = path.join(dir, item);
        const stat = fs.statSync(fullPath);

        if (stat.isDirectory()) {
            results.push(...findNewFrames(fullPath));
        } else if (item.includes('delay') && path.extname(item) === '.webp') {
            results.push(fullPath);
        }
    }

    return results;
};

const newFrames = findNewFrames(sequenceDir);
console.log(`Found ${newFrames.length} new frames with 'delay' naming`);

// Sort new frames by their frame number
newFrames.sort((a, b) => {
    const frameA = parseInt(a.match(/frame_(\d+)/)?.[1] || '0');
    const frameB = parseInt(b.match(/frame_(\d+)/)?.[1] || '0');
    return frameA - frameB;
});

// Copy and rename new frames starting from existingFrames count
newFrames.forEach((framePath, index) => {
    const newFrameNumber = existingFrames + index;
    const newName = `frame_${newFrameNumber}.webp`;
    const newPath = path.join(sequenceDir, newName);

    fs.copyFileSync(framePath, newPath);
    console.log(`Added ${path.basename(framePath)} -> ${newName}`);
});

const totalFrames = existingFrames + newFrames.length;
console.log(`\nTotal frames now: ${totalFrames}`);
console.log(`Update TOTAL_FRAMES in NovusScrollCanvas.tsx to ${totalFrames}`);
