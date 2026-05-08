const fs = require('fs');
const path = require('path');

const imagesDir = path.join(__dirname, '../public/images');
const exts = ['.jpg', '.jpeg', '.png', '.webp', '.svg'];

function getAllFiles(dir, files = []) {
  fs.readdirSync(dir).forEach(file => {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      getAllFiles(fullPath, files);
    } else {
      files.push(fullPath);
    }
  });
  return files;
}

const imageFiles = getAllFiles(imagesDir).filter(f => exts.includes(path.extname(f).toLowerCase()));
const codeFiles = getAllFiles(path.join(__dirname, '..')).filter(f => /\.(js|jsx|ts|tsx|md|json)$/.test(f));

const codeContent = codeFiles.map(f => fs.readFileSync(f, 'utf8')).join('\n');

const unused = imageFiles.filter(img => !codeContent.includes(path.basename(img)));

console.log('Ảnh không dùng:', unused);
unused.forEach(f => fs.unlinkSync(f));