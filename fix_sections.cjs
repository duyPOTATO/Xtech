const fs = require('fs');
let content = fs.readFileSync('src/views/HomeView.tsx', 'utf-8');

const oldVars = `  const vinfastProducts = React.useMemo(() => products.filter(p => p.compatibleCars?.includes('VinFast')), [products]);
  const hyundaiProducts = React.useMemo(() => products.filter(p => p.compatibleCars?.includes('Hyundai')), [products]);`;

const newVars = `  const vinfastProducts = React.useMemo(() => products.filter(p => p.compatibleCars?.includes('VinFast')), [products]);
  const lexusProducts = React.useMemo(() => products.filter(p => p.compatibleCars?.includes('Lexus')), [products]);
  const hyundaiProducts = React.useMemo(() => products.filter(p => p.compatibleCars?.includes('Hyundai')), [products]);
  const fordProducts = React.useMemo(() => products.filter(p => p.compatibleCars?.includes('Ford')), [products]);
  const mitsubishiProducts = React.useMemo(() => products.filter(p => p.compatibleCars?.includes('Mitsubishi')), [products]);`;

content = content.replace(oldVars, newVars);

const lexusSection = `
        {lexusProducts.length > 0 && (
          <section className="my-16">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl md:text-2xl font-bold text-white">Phụ Kiện Xe Lexus</h2>
              <button 
                onClick={() => onNavigate?.('products', { brand: 'Lexus' })}
                className="text-primary-500 hover:text-primary-400 font-medium text-sm"
              >
                Xem thêm &rarr;
              </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
              {lexusProducts.slice(0, 5).map((product) => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onAddToCart={onAddToCart}
                  onViewProduct={onViewProduct}
                />
              ))}
            </div>
          </section>
        )}
`;

const fordSection = `
        {fordProducts.length > 0 && (
          <section className="my-16">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl md:text-2xl font-bold text-white">Phụ Kiện Xe Ford</h2>
              <button 
                onClick={() => onNavigate?.('products', { brand: 'Ford' })}
                className="text-primary-500 hover:text-primary-400 font-medium text-sm"
              >
                Xem thêm &rarr;
              </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
              {fordProducts.slice(0, 5).map((product) => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onAddToCart={onAddToCart}
                  onViewProduct={onViewProduct}
                />
              ))}
            </div>
          </section>
        )}
`;

const mitsubishiSection = `
        {mitsubishiProducts.length > 0 && (
          <section className="my-16">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl md:text-2xl font-bold text-white">Phụ Kiện Xe Mitsubishi</h2>
              <button 
                onClick={() => onNavigate?.('products', { brand: 'Mitsubishi' })}
                className="text-primary-500 hover:text-primary-400 font-medium text-sm"
              >
                Xem thêm &rarr;
              </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
              {mitsubishiProducts.slice(0, 5).map((product) => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onAddToCart={onAddToCart}
                  onViewProduct={onViewProduct}
                />
              ))}
            </div>
          </section>
        )}
`;

const vinfastSectionReplaced = `
        {vinfastProducts.length > 0 && (
          <section className="my-16">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl md:text-2xl font-bold text-white">Phụ Kiện Xe VinFast</h2>
              <button 
                onClick={() => onNavigate?.('products', { brand: 'VinFast' })}
                className="text-primary-500 hover:text-primary-400 font-medium text-sm"
              >
                Xem thêm &rarr;
              </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
              {vinfastProducts.slice(0, 5).map((product) => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onAddToCart={onAddToCart}
                  onViewProduct={onViewProduct}
                />
              ))}
            </div>
          </section>
        )}`;

const hyundaiSectionReplaced = `
        {hyundaiProducts.length > 0 && (
          <section className="my-16">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl md:text-2xl font-bold text-white">Phụ Kiện Xe Hyundai</h2>
              <button 
                onClick={() => onNavigate?.('products', { brand: 'Hyundai' })}
                className="text-primary-500 hover:text-primary-400 font-medium text-sm"
              >
                Xem thêm &rarr;
              </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
              {hyundaiProducts.slice(0, 5).map((product) => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onAddToCart={onAddToCart}
                  onViewProduct={onViewProduct}
                />
              ))}
            </div>
          </section>
        )}`;


// Replace existing vinfast with new vinfast+lexus
content = content.replace(/\{vinfastProducts\.length > 0 && \([\s\S]*?<\/section>\s*\)}/m, vinfastSectionReplaced + lexusSection);

// Replace existing hyundai with new hyundai+ford+mitsubishi
content = content.replace(/\{hyundaiProducts\.length > 0 && \([\s\S]*?<\/section>\s*\)}/m, hyundaiSectionReplaced + fordSection + mitsubishiSection);

fs.writeFileSync('src/views/HomeView.tsx', content, 'utf-8');
