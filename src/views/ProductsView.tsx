import React, { useState, useMemo } from 'react';
import { ProductCard } from '../components/ProductCard';
import { products, carBrands } from '../data';
import { Product } from '../types';
import { Filter, X, Search } from 'lucide-react';

interface ProductsViewProps {
  onAddToCart: (product: Product) => void;
  onViewProduct: (product: Product) => void;
  initialFilters?: {
    brand?: string;
    category?: string;
  };
}

export function ProductsView({ onAddToCart, onViewProduct, initialFilters }: ProductsViewProps) {
  const [selectedBrand, setSelectedBrand] = useState<string>(initialFilters?.brand || 'all');
  const [selectedCategory, setSelectedCategory] = useState<string>(initialFilters?.category || 'all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  React.useEffect(() => {
    setSelectedBrand(initialFilters?.brand || 'all');
    setSelectedCategory(initialFilters?.category || 'all');
  }, [initialFilters]);

  const categories = [
    { id: 'all', name: 'Tất cả danh mục' },
    { id: 'carbon', name: 'Chống xước da carbon' }, { id: 'android-box', name: 'Android box' },
    { id: 'accessory', name: 'Phụ kiện ô tô' }
  ];

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      // Filter by category
      if (selectedCategory !== 'all' && product.category !== selectedCategory) {
        return false;
      }

      // Filter by brand (compatibleCars)
      if (selectedBrand !== 'all') {
        if (!product.compatibleCars) return false;
        if (!product.compatibleCars.includes(selectedBrand) && product.compatibleCars !== 'Phù hợp mọi không gian xe') {
          return false;
        }
      }

      // Filter by search query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        if (!product.name.toLowerCase().includes(query) && !product.description.toLowerCase().includes(query)) {
          return false;
        }
      }

      return true;
    });
  }, [selectedBrand, selectedCategory, searchQuery]);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Mobile Filter Toggle */}
        <div className="lg:hidden flex items-center justify-between bg-[#121212] p-4 rounded-2xl border border-[#262626] shadow-sm">
          <div className="flex-1 relative mr-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input 
              type="text" 
              placeholder="Tìm kiếm sản phẩm..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-[#121212] border border-[#262626] rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
            />
          </div>
          <button 
            onClick={() => setIsMobileFilterOpen(!isMobileFilterOpen)}
            className="flex items-center gap-2 px-4 py-2 bg-[#1f1f1f] text-white rounded-xl font-medium"
          >
            <Filter className="w-5 h-5" />
            Lọc
          </button>
        </div>

        {/* Sidebar Filters */}
        <div className={`lg:w-1/4 flex-shrink-0 ${isMobileFilterOpen ? 'block' : 'hidden lg:block'}`}>
          <div className="bg-[#121212] rounded-3xl border border-[#262626] p-6 shadow-sm sticky top-24">
            <div className="flex items-center justify-between mb-6 lg:mb-8">
              <h2 className="text-xl font-bold text-white">Bộ lọc tìm kiếm</h2>
              {isMobileFilterOpen && (
                <button onClick={() => setIsMobileFilterOpen(false)} className="lg:hidden p-2 text-gray-400 hover:bg-[#1f1f1f] rounded-full">
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Desktop Search */}
            <div className="hidden lg:block mb-8 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input 
                type="text" 
                placeholder="Tìm kiếm sản phẩm..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-[#121212] border border-[#262626] rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
              />
            </div>

            {/* Categories */}
            <div className="mb-8">
              <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Danh mục</h3>
              <div className="space-y-2">
                {categories.map(category => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      selectedCategory === category.id 
                        ? 'bg-primary-950 text-primary-400' 
                        : 'text-gray-400 hover:bg-[#1f1f1f] hover:text-white'
                    }`}
                  >
                    {category.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Brands */}
            <div>
              <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Theo Hãng Xe</h3>
              <div className="space-y-2">
                <button
                  onClick={() => setSelectedBrand('all')}
                  className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-colors flex items-center justify-between ${
                    selectedBrand === 'all'
                      ? 'bg-primary-950 text-primary-400'
                      : 'text-gray-400 hover:bg-[#1f1f1f] hover:text-white'
                  }`}
                >
                  Tất cả hãng xe
                </button>
                {carBrands.map(brand => (
                  <button
                    key={brand.name}
                    onClick={() => setSelectedBrand(brand.name)}
                    className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      selectedBrand === brand.name 
                        ? 'bg-primary-950 text-primary-400' 
                        : 'text-gray-400 hover:bg-[#1f1f1f] hover:text-white'
                    }`}
                  >
                    {brand.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="flex-1">
          <div className="mb-6">
            <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">
              {selectedBrand !== 'all' ? `Phụ kiện xe ${selectedBrand}` : 'Tất cả sản phẩm'}
            </h1>
            <p className="text-gray-400">
              Hiển thị {filteredProducts.length} sản phẩm
            </p>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
              {filteredProducts.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={onAddToCart}
                  onViewProduct={onViewProduct}
                />
              ))}
            </div>
          ) : (
            <div className="bg-[#121212] rounded-3xl p-12 text-center flex flex-col items-center justify-center min-h-[400px]">
              <div className="w-20 h-20 bg-[#1f1f1f] text-gray-400 rounded-full flex items-center justify-center mb-6">
                <Search className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Không tìm thấy sản phẩm</h3>
              <p className="text-gray-400 max-w-md">
                Rất tiếc, chúng tôi không tìm thấy sản phẩm nào phù hợp với bộ lọc hiện tại. Vui lòng thử thay đổi các tùy chọn tìm kiếm.
              </p>
              <button 
                onClick={() => {
                  setSelectedBrand('all');
                  setSelectedCategory('all');
                  setSearchQuery('');
                }}
                className="mt-8 px-6 py-3 bg-primary-600 text-white rounded-xl font-medium hover:bg-primary-700 transition-colors"
              >
                Xóa bộ lọc
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
