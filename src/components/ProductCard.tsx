import React, { useState, useEffect } from 'react';
import { ShoppingCart, Timer, Tag } from 'lucide-react';
import { Product } from '../types';
import { ImageFallback } from './ImageFallback';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onViewProduct: (product: Product) => void;
  showPromoDetails?: boolean;
}

export const ProductCard = React.memo(function ProductCard({ product, onAddToCart, onViewProduct, showPromoDetails }: ProductCardProps) {
  const getBrandTag = (compatibleCars?: string) => {
    if (!compatibleCars) return null;
    const brands = ['VinFast', 'Hyundai', 'Toyota', 'Mazda', 'Kia', 'Honda', 'Ford', 'Mercedes'];
    for (const brand of brands) {
      if (compatibleCars.includes(brand)) return brand;
    }
    return 'Dùng chung';
  };

  const brandTag = getBrandTag(product.compatibleCars);
  
  const discountPercent = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) 
    : 0;

  // Simple mock countdown timer for promo section
  const [timeLeft, setTimeLeft] = useState({ hours: 23, minutes: 59, seconds: 59 });
  
  useEffect(() => {
    if (!showPromoDetails) return;
    
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [showPromoDetails]);

  return (
    <div 
      className="group flex flex-col bg-[#121212] border border-[#262626] rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer h-full"
      onClick={() => onViewProduct(product)}
    >
      <div className="relative aspect-square overflow-hidden bg-[#121212]">
        <ImageFallback
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {product.isHighlight && !showPromoDetails && (
          <div className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
            Nổi Bật
          </div>
        )}
        {showPromoDetails && discountPercent > 0 && (
          <div className="absolute top-3 right-3 bg-red-500 text-white text-sm font-bold px-2 py-1 rounded shadow-sm">
            -{discountPercent}%
          </div>
        )}
      </div>
      
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="font-semibold text-white mb-1.5 line-clamp-2 text-sm leading-5 h-10">{product.name}</h3>
        
        {brandTag && (
          <div className="mb-1">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#121212] text-gray-400 text-[11px] font-medium">
              <Tag className="w-3 h-3" />
              {brandTag}
            </span>
          </div>
        )}
        
        <div className="mt-auto">
          {showPromoDetails && product.originalPrice && (
            <div className="">
              <span className="text-xs text-gray-400 line-through">
                {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.originalPrice)}
              </span>
            </div>
          )}
          
          <div className="flex items-center justify-between">
            <span className="font-bold text-lg text-primary-500">
              {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.price)}
            </span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onAddToCart(product);
              }}
              className="p-2 bg-[#1f1f1f] text-white rounded-lg hover:bg-primary-600 transition-colors shrink-0"
              title="Thêm vào giỏ hàng"
            >
              <ShoppingCart className="h-4 w-4" />
            </button>
          </div>
          
          {showPromoDetails && (
            <div className="mt-3 pt-3 border-t border-red-100 flex items-center justify-between text-xs font-medium text-red-600 bg-red-50 -mx-4 -mb-4 px-4 py-2">
              <div className="flex items-center gap-1">
                <Timer className="w-3.5 h-3.5" />
                <span>Kết thúc sau:</span>
              </div>
              <span className="tabular-nums">
                {String(timeLeft.hours).padStart(2, '0')}:{String(timeLeft.minutes).padStart(2, '0')}:{String(timeLeft.seconds).padStart(2, '0')}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
});
