import React from 'react';
import { ChevronRight, Home } from 'lucide-react';
import { Product } from '../types';

interface BreadcrumbProps {
  currentView: string;
  selectedProduct?: Product | null;
  onNavigate: (view: string) => void;
}

export function Breadcrumb({ currentView, selectedProduct, onNavigate }: BreadcrumbProps) {
  if (currentView === 'home') return null;

  return (
    <div className="bg-[#121212] border-b border-[#262626]">
      <div className="container mx-auto px-4 py-3 flex items-center text-sm whitespace-nowrap overflow-x-auto hide-scrollbar">
        <button 
          onClick={() => onNavigate('home')}
          className="flex items-center text-gray-400 hover:text-primary-500 transition-colors shrink-0"
        >
          <Home className="h-4 w-4 mr-1.5 mb-0.5" />
          Trang chủ
        </button>
        
        {currentView === 'policy' && (
          <>
            <ChevronRight className="h-4 w-4 text-gray-400 mx-2 shrink-0" />
            <span className="text-white font-medium shrink-0">Chính sách & Hướng dẫn</span>
          </>
        )}

        {currentView === 'products' && (
          <>
            <ChevronRight className="h-4 w-4 text-gray-400 mx-2 shrink-0" />
            <span className="text-white font-medium shrink-0">Sản phẩm</span>
          </>
        )}

        {currentView === 'product-detail' && selectedProduct && (
          <>
            <ChevronRight className="h-4 w-4 text-gray-400 mx-2 shrink-0" />
            <button 
              onClick={() => onNavigate('products')}
              className="text-gray-400 hover:text-primary-500 transition-colors shrink-0"
            >
              Sản phẩm
            </button>
            <ChevronRight className="h-4 w-4 text-gray-400 mx-2 shrink-0" />
            <span className="text-white font-medium truncate">{selectedProduct.name}</span>
          </>
        )}
      </div>
    </div>
  );
}
