const fs = require('fs');
const path = require('path');

function getJpegSize(filePath) {
    const buffer = fs.readFileSync(filePath);
    let i = 2; // skip SOI
    while (i < buffer.length) {
        // Find next marker
        if (buffer[i] !== 0xFF) {
            i++;
            continue;
        }
        const marker = buffer[i + 1];
        if (marker === 0xC0 || marker === 0xC2) { // SOF0 or SOF2
            const height = buffer.readUInt16BE(i + 5);
            const width = buffer.readUInt16BE(i + 7);
            return { width, height };
        }
        // skip segment
        const length = buffer.readUInt16BE(i + 2);
        i += length + 2;
    }
    return null;
}

const images = ['img/6.jpg', 'img/2.jpg', 'img/12.jpg'];
images.forEach(img => {
    try {
        const size = getJpegSize(path.join(__dirname, '..', img));
        console.log(`${img}: ${size ? `${size.width}x${size.height} (Ratio: ${size.width/size.height})` : 'failed to parse'}`);
    } catch(e) {
        console.log(`${img}: error reading file`, e.message);
    }
});
