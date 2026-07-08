const fs = require('fs');
const path = require('path');

const walkSync = (dir, filelist = []) => {
  fs.readdirSync(dir).forEach(file => {
    filelist = fs.statSync(path.join(dir, file)).isDirectory()
      ? walkSync(path.join(dir, file), filelist)
      : filelist.concat(path.join(dir, file));
  });
  return filelist;
};

const files = walkSync('./src').filter(f => f.endsWith('.tsx'));

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf-8');
  
  // Exclude files that might not need it or need careful manual update if we just do simple regex
  // But wait, `<img` is pretty standard. We can replace `<img ` with `<ImageFallback ` and add import.
  if (content.includes('<img ')) {
    if (!content.includes('ImageFallback')) {
        let importMatch = content.match(/import.*?from.*?['"].*?['"];/g);
        let lastImport = importMatch ? importMatch[importMatch.length - 1] : '';
        
        let depth = file.split('/').length - 2;
        let importPath = depth === 0 ? './components/ImageFallback' : '../components/ImageFallback';
        
        content = content.replace(lastImport, `${lastImport}\nimport { ImageFallback } from '${importPath}';`);
    }
    
    content = content.replace(/<img /g, '<ImageFallback ');
    fs.writeFileSync(file, content, 'utf-8');
  }
});
