import React from 'react';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import { CartItem } from '../types';
import { ImageFallback } from '../components/ImageFallback';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, selectedVariant: string | undefined, delta: number) => void;
  onRemoveItem: (id: string, selectedVariant: string | undefined) => void;
}

export function CartDrawer({ isOpen, onClose, cartItems, onUpdateQuantity, onRemoveItem }: CartDrawerProps) {
  const totalAmount = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  
  if (!isOpen) return null;

  return (
    <>
      <div 
        className="fixed inset-0 bg-black/40 z-50 transition-opacity backdrop-blur-sm"
        onClick={onClose}
      />
      
      <div className="fixed inset-y-0 right-0 w-full md:w-[400px] bg-[#121212] shadow-2xl z-50 flex flex-col transform transition-transform duration-300">
        <div className="flex items-center justify-between p-4 md:p-6 border-b border-[#262626]">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-primary-500" />
            <h2 className="text-lg font-semibold text-white">Giỏ Hàng Của Bạn</h2>
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-400 hover:bg-[#1f1f1f] rounded-full transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 md:p-6">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-gray-400 space-y-4">
              <ShoppingBag className="h-12 w-12 text-gray-300" />
              <p>Giỏ hàng đang trống</p>
              <button onClick={onClose} className="mt-4 px-6 py-2 bg-primary-950 text-primary-500 rounded-lg font-medium hover:bg-primary-900 transition-colors">
                Tiếp tục mua sắm
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {cartItems.map((item) => (
                <div key={`${item.id}-${item.selectedVariant || 'default'}`} className="flex gap-4">
                  <div className="h-20 w-20 rounded-lg overflow-hidden bg-[#121212] flex-shrink-0">
                    <ImageFallback src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-sm font-medium text-white line-clamp-2">{item.name}</h3>
                      {item.selectedVariant && (
                        <p className="text-xs text-gray-400 mt-0.5">Phân loại: {item.selectedVariant}</p>
                      )}
                      <p className="text-sm font-semibold text-primary-500 mt-1">
                        {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(item.price)}
                      </p>
                    </div>
                    
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center border border-[#262626] rounded-lg">
                        <button 
                          onClick={() => onUpdateQuantity(item.id, item.selectedVariant, -1)}
                          className="p-1 text-gray-400 hover:text-gray-300"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                        <button 
                          onClick={() => onUpdateQuantity(item.id, item.selectedVariant, 1)}
                          className="p-1 text-gray-400 hover:text-gray-300"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                      
                      <button 
                        onClick={() => onRemoveItem(item.id, item.selectedVariant)}
                        className="text-xs text-red-500 hover:text-red-700 font-medium"
                      >
                        Xóa
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="p-4 md:p-6 border-t border-[#262626] bg-[#121212]">
            <div className="flex items-center justify-between mb-4">
              <span className="text-gray-400">Tổng cộng</span>
              <span className="text-lg font-bold text-white">
                {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(totalAmount)}
              </span>
            </div>
            <button className="w-full bg-primary-600 text-white py-3 rounded-lg font-medium hover:bg-primary-700 transition-colors">
              Tiến hành thanh toán
            </button>
          </div>
        )}
      </div>
    </>
  );
}
