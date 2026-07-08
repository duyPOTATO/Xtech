const fs = require('fs');

let content = fs.readFileSync('src/components/ProductCard.tsx', 'utf-8');

// replace import
let importMatch = content.match(/import.*?from.*?['"].*?['"];/g);
let lastImport = importMatch ? importMatch[importMatch.length - 1] : '';
content = content.replace(lastImport, `${lastImport}\nimport { ImageFallback } from './ImageFallback';`);

content = content.replace(/<img/g, '<ImageFallback');

fs.writeFileSync('src/components/ProductCard.tsx', content, 'utf-8');
