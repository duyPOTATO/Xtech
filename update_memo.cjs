const fs = require('fs');

let content = fs.readFileSync('src/components/ProductCard.tsx', 'utf-8');

// Replace export function ProductCard(
content = content.replace(
  'export function ProductCard({ product, onAddToCart, onViewProduct, showPromoDetails }: ProductCardProps) {',
  'export const ProductCard = React.memo(function ProductCard({ product, onAddToCart, onViewProduct, showPromoDetails }: ProductCardProps) {'
);

// close the bracket at the end
content = content.replace(/}\s*$/, '});\n');

fs.writeFileSync('src/components/ProductCard.tsx', content, 'utf-8');
