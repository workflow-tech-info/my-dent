const fs = require('fs');
const path = require('path');

const sequenceDir = path.join(__dirname, '../public/sequence');
const section2Dir = path.join(sequenceDir, 'services section2');

// Check if section2 exists
if (!fs.existsSync(section2Dir)) {
    console.error('services section2 directory not found!');
    process.exit(1);
}

// Find all webp files in section2
const section2Files = fs.readdirSync(section2Dir)
    .filter(f => f.endsWith('.webp'))
    .sort((a, b) => {
        const numA = parseInt(a.match(/frame_(\d+)/)?.[1] || '0');
        const numB = parseInt(b.match(/frame_(\d+)/)?.[1] || '0');
        return numA - numB;
    });

console.log(`Found ${section2Files.length} files in services section2`);

// Starting frame number is 192
const startingFrame = 192;

// Move and rename each file
section2Files.forEach((filename, index) => {
    const oldPath = path.join(section2Dir, filename);
    const newFrameNumber = startingFrame + index;
    const newName = `frame_${newFrameNumber}.webp`;
    const newPath = path.join(sequenceDir, newName);

    // Move file (rename across same drive)
    fs.renameSync(oldPath, newPath);
    console.log(`Moved ${filename} -> ${newName}`);
});

const totalFrames = startingFrame + section2Files.length;
console.log(`\nTotal frames now: ${totalFrames} (frame_0 to frame_${totalFrames - 1})`);
console.log(`Update TOTAL_FRAMES in NovusScrollCanvas.tsx to ${totalFrames}`);

// Try to remove the empty directory
try {
    fs.rmdirSync(section2Dir);
    console.log('Removed empty services section2 directory');
} catch (err) {
    console.log('Note: services section2 directory may not be empty or already removed');
}
