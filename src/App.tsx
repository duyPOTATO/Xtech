import React, { useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { Breadcrumb } from './components/Breadcrumb';
import { HomeView } from './views/HomeView';
import { PolicyView } from './views/PolicyView';
import { ProductDetailView } from './views/ProductDetailView';
import { ProductsView } from './views/ProductsView';
import { CartItem, Product } from './types';

export default function App() {
  const [currentView, setCurrentView] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [filterParams, setFilterParams] = useState<any>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const handleNavigate = React.useCallback((view: string, params?: any) => {
    setCurrentView(view);
    setFilterParams(params || null);
    if (view !== 'product-detail') {
      setSelectedProduct(null);
    }
  }, []);

  const handleViewProduct = React.useCallback((product: Product) => {
    setSelectedProduct(product);
    setCurrentView('product-detail');
    window.scrollTo(0, 0);
  }, []);

  const handleAddToCart = React.useCallback((product: Product, quantity: number = 1, selectedVariant?: string) => {
    setCartItems(prev => {
      // Find item with same id AND same variant
      const existing = prev.find(item => item.id === product.id && item.selectedVariant === selectedVariant);
      if (existing) {
        return prev.map(item => 
          (item.id === product.id && item.selectedVariant === selectedVariant) 
            ? { ...item, quantity: item.quantity + quantity } 
            : item
        );
      }
      return [...prev, { ...product, quantity, selectedVariant }];
    });
    setIsCartOpen(true);
  }, []);

  const handleUpdateQuantity = React.useCallback((id: string, selectedVariant: string | undefined, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id && item.selectedVariant === selectedVariant) {
        const newQuantity = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQuantity };
      }
      return item;
    }));
  }, []);

  const handleRemoveItem = React.useCallback((id: string, selectedVariant: string | undefined) => {
    setCartItems(prev => prev.filter(item => !(item.id === id && item.selectedVariant === selectedVariant)));
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#060606] font-sans">
      <Header 
        cartItems={cartItems} 
        onOpenCart={() => setIsCartOpen(true)} 
        onNavigate={handleNavigate}
        currentView={currentView}
      />
      
      <Breadcrumb 
        currentView={currentView}
        selectedProduct={selectedProduct}
        onNavigate={handleNavigate}
      />

      <main className="flex-grow">
        {currentView === 'home' && (
          <HomeView 
            onAddToCart={handleAddToCart} 
            onViewProduct={handleViewProduct}
            onNavigate={handleNavigate}
          />
        )}
        {currentView === 'policy' && <PolicyView />}
        {currentView === 'products' && (
          <ProductsView
            onAddToCart={handleAddToCart}
            onViewProduct={handleViewProduct}
            initialFilters={filterParams}
          />
        )}
        {currentView === 'product-detail' && selectedProduct && (
          <ProductDetailView 
            product={selectedProduct} 
            onAddToCart={handleAddToCart} 
            onViewProduct={handleViewProduct}
          />
        )}
      </main>

      <Footer />

      <CartDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
      />
    </div>
  );
}
