const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, '../public/sequence');
const files = fs.readdirSync(dir);

files.forEach(file => {
    if (path.extname(file) === '.svg') {
        const oldPath = path.join(dir, file);
        const newPath = path.join(dir, path.basename(file, '.svg') + '.webp');
        fs.renameSync(oldPath, newPath);
    }
});

console.log('Renamed all .svg files to .webp in ' + dir);
