const fs = require('fs');

let content = fs.readFileSync('src/views/HomeView.tsx', 'utf-8');

// Replace standard filters with useMemo
const filterReplacements = [
  { search: "const highlightProducts = products.filter(p => p.isHighlight);", replace: "const highlightProducts = React.useMemo(() => products.filter(p => p.isHighlight), [products]);" },
  { search: "const promotionalProducts = products.filter(p => p.originalPrice && p.originalPrice > p.price).slice(0, 4);", replace: "const promotionalProducts = React.useMemo(() => products.filter(p => p.originalPrice && p.originalPrice > p.price).slice(0, 4), [products]);" },
  { search: "const ppfProducts = products.filter(p => p.category === 'ppf');", replace: "const ppfProducts = React.useMemo(() => products.filter(p => p.category === 'ppf'), [products]);" },
  { search: "const accessoryProducts = products.filter(p => p.category === 'accessory');", replace: "const accessoryProducts = React.useMemo(() => products.filter(p => p.category === 'accessory'), [products]);" },
  { search: "const vinfastProducts = products.filter(p => p.compatibleCars?.includes('VinFast'));", replace: "const vinfastProducts = React.useMemo(() => products.filter(p => p.compatibleCars?.includes('VinFast')), [products]);" },
  { search: "const hyundaiProducts = products.filter(p => p.compatibleCars?.includes('Hyundai'));", replace: "const hyundaiProducts = React.useMemo(() => products.filter(p => p.compatibleCars?.includes('Hyundai')), [products]);" }
];

filterReplacements.forEach(r => {
  content = content.replace(r.search, r.replace);
});

fs.writeFileSync('src/views/HomeView.tsx', content, 'utf-8');
