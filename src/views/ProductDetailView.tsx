import React, { useState, useEffect } from 'react';
import { Product } from '../types';
import { ShoppingCart, Check, Car, Shield, Info, Plus, Minus, Tag, CreditCard } from 'lucide-react';
import { products } from '../data';
import { ImageFallback } from '../components/ImageFallback';

interface ProductDetailViewProps {
  product: Product;
  onAddToCart: (product: Product, quantity?: number, selectedVariant?: string) => void;
  onViewProduct: (product: Product) => void;
}

export function ProductDetailView({ product, onAddToCart, onViewProduct }: ProductDetailViewProps) {
  const [activeImage, setActiveImage] = useState(product.imageUrl);
  const [quantity, setQuantity] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState<string | undefined>(product.variants?.[0]);

  useEffect(() => {
    setActiveImage(product.imageUrl);
    setQuantity(1);
    setSelectedVariant(product.variants?.[0]);
  }, [product]);

  const allImages = product.images || [product.imageUrl];

  const relatedProducts = products.filter(p => p.id !== product.id).slice(0, 3);

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3 space-y-8">
          {/* Row 1: Product Images and Basic Info / Actions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 bg-[#121212] p-6 md:p-8 rounded-3xl border border-[#262626] shadow-sm">
            {/* Images section */}
            <div className="space-y-4">
              <div className="aspect-square rounded-2xl overflow-hidden bg-[#121212] border border-[#262626]">
                <ImageFallback 
                  src={activeImage} 
                  alt={product.name} 
                  className="w-full h-full object-cover"
                />
              </div>
              {allImages.length > 1 && (
                <div className="grid grid-cols-4 gap-4">
                  {allImages.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImage(img)}
                      className={`aspect-square rounded-xl overflow-hidden bg-[#121212] border-2 transition-colors ${
                        activeImage === img ? 'border-primary-600' : 'border-transparent hover:border-[#333333]'
                      }`}
                    >
                      <ImageFallback src={img} alt={`${product.name} ${idx + 1}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Basic Info & Actions */}
            <div className="flex flex-col">
              {product.category === 'ppf' && (
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-950 text-primary-400 text-sm font-semibold w-max mb-4">
                  <Shield className="h-4 w-4" />
                  Bảo vệ PPF
                </div>
              )}
              {product.category === 'accessory' && (
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 text-orange-700 text-sm font-semibold w-max mb-4">
                  <Car className="h-4 w-4" />
                  Phụ kiện xe
                </div>
              )}

              <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">{product.name}</h1>
              
              <div className="flex items-baseline gap-4 mb-6">
                <div className="text-3xl font-bold text-primary-500">
                  {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.price)}
                </div>
                {product.originalPrice && (
                  <div className="text-lg text-gray-400 line-through">
                    {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.originalPrice)}
                  </div>
                )}
              </div>

              <div className="bg-orange-50 border border-orange-100 rounded-xl p-4 mb-6 flex items-start gap-3">
                <Tag className="h-5 w-5 text-orange-500 mt-0.5 shrink-0" />
                <div>
                  <h4 className="font-bold text-orange-800 text-sm">Ưu đãi mua kèm Combo</h4>
                  <p className="text-orange-700 text-sm mt-1">Giảm thêm 10% khi mua kèm Bọc vô lăng hoặc Thảm lót sàn XTech. Áp dụng tự động tại giỏ hàng.</p>
                </div>
              </div>

              {/* Variant Selection */}
              {product.variants && (
                <div className="mb-6 mt-4">
                  <span className="font-semibold text-white block mb-3">Loại / Màu sắc:</span>
                  <div className="flex flex-wrap gap-2">
                    {product.variants.map(v => (
                      <button 
                        key={v}
                        onClick={() => setSelectedVariant(v)}
                        className={`px-4 py-2 rounded-xl border text-sm font-medium transition-colors ${
                          selectedVariant === v ? 'border-primary-600 text-primary-400 bg-primary-950' : 'border-[#262626] text-gray-300 hover:border-[#333333]'
                        }`}
                      >
                        {v}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity Selection */}
              <div className="flex items-center gap-4 mb-8 mt-2">
                <span className="font-semibold text-white">Số lượng:</span>
                <div className="flex items-center border border-[#262626] rounded-xl bg-[#121212] overflow-hidden">
                  <button 
                    onClick={() => setQuantity(q => Math.max(1, q - 1))} 
                    className="p-3 text-gray-400 hover:text-gray-300 hover:bg-[#1f1f1f] transition-colors"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-12 text-center font-medium text-white">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(q => q + 1)} 
                    className="p-3 text-gray-400 hover:text-gray-300 hover:bg-[#1f1f1f] transition-colors"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="mt-auto pt-4 flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => onAddToCart(product, quantity, selectedVariant)}
                  className="flex-1 bg-primary-950 text-primary-400 border border-primary-900 px-6 py-4 rounded-xl font-bold text-lg hover:bg-primary-900 transition-colors flex items-center justify-center gap-2"
                >
                  <ShoppingCart className="h-5 w-5" />
                  Thêm vào giỏ
                </button>
                <button
                  onClick={() => onAddToCart(product, quantity, selectedVariant)}
                  className="flex-1 bg-[#1f1f1f] text-white px-6 py-4 rounded-xl font-bold text-lg hover:bg-[#262626] transition-colors flex items-center justify-center gap-2"
                >
                  <CreditCard className="h-5 w-5" />
                  Mua ngay
                </button>
              </div>
            </div>
          </div>

          {/* Row 2: Product Description & Details */}
          <div className="bg-[#121212] p-6 md:p-8 rounded-3xl border border-[#262626] shadow-sm space-y-10">
            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Mô tả sản phẩm</h2>
              <p className="text-gray-400 text-lg leading-relaxed whitespace-pre-line">
                {product.description}
              </p>
            </div>

            {/* Key Features */}
            {product.features && (
              <div>
                <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                  <Info className="h-5 w-5 text-primary-500" />
                  Đặc điểm nổi bật
                </h3>
                <ul className="space-y-3 grid grid-cols-1 md:grid-cols-2 gap-x-8">
                  {product.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Compatibility */}
            {product.compatibleCars && (
              <div className="bg-[#121212] rounded-xl p-6 border border-[#262626] flex items-start gap-4">
                <Car className="h-6 w-6 text-gray-400 shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-white mb-2">Độ tương thích</h4>
                  <p className="text-gray-400">{product.compatibleCars}</p>
                  {product.category === 'ppf' && (
                    <p className="text-sm text-primary-500 mt-2 font-medium">
                      * Vui lòng ghi chú tên xe, đời xe khi thanh toán để XTech cắt form chuẩn nhất.
                    </p>
                  )}
                </div>
              </div>
            )}
            
            {/* Description Images */}
            {allImages.length > 0 && (
              <div>
                <h3 className="text-xl font-semibold text-white mb-6">Hình ảnh thực tế</h3>
                <div className="flex flex-col gap-6">
                  {allImages.map((img, idx) => (
                    <div key={idx} className="rounded-2xl overflow-hidden bg-[#121212] border border-[#262626]">
                      <ImageFallback src={img} alt={`Hình ảnh mô tả ${idx + 1}`} className="w-full h-auto object-cover" />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Products Sidebar */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto pb-4 pr-1 space-y-6 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-transparent hover:[&::-webkit-scrollbar-thumb]:bg-[#1f1f1f] [&::-webkit-scrollbar-thumb]:rounded-full transition-colors">
            <h3 className="text-xl font-bold text-white">Thường mua kèm</h3>
            <div className="flex flex-col gap-4">
            {relatedProducts.map(p => (
              <div 
                key={p.id} 
                className="bg-[#121212] p-3 rounded-2xl border border-[#262626] shadow-sm hover:shadow-md transition-all cursor-pointer flex items-center gap-4 group"
                onClick={() => {
                  onViewProduct(p);
                  setActiveImage(p.imageUrl);
                }}
              >
                <div className="w-20 h-20 overflow-hidden rounded-xl bg-[#121212] shrink-0">
                  <ImageFallback 
                    src={p.imageUrl} 
                    alt={p.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-semibold text-white line-clamp-2 mb-1 group-hover:text-primary-500 transition-colors">{p.name}</h4>
                  <p className="text-primary-500 font-bold text-sm">
                    {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(p.price)}
                  </p>
                </div>
              </div>
            ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

