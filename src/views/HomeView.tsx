import React, { useRef, useState } from 'react';
import { Banner } from '../components/Banner';
import { ProductCard } from '../components/ProductCard';
import { products, companyInfo, carBrands, articles } from '../data';
import { Product } from '../types';
import { ShieldCheck, Truck, CreditCard, MapPin, Phone, Mail, ChevronLeft, ChevronRight } from 'lucide-react';
import { ImageFallback } from '../components/ImageFallback';


const PromoTimer = () => {
  const [promoTimeLeft, setPromoTimeLeft] = React.useState({ hours: 13, minutes: 20, seconds: 5 });
  React.useEffect(() => {
    const timer = setInterval(() => {
      setPromoTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex items-center gap-1">
      <span className="bg-[#000000] text-primary-400 font-bold px-2 py-1 rounded shadow-sm min-w-[32px] text-center">{String(promoTimeLeft.hours).padStart(2, '0')}</span>
      <span className="font-bold text-white">:</span>
      <span className="bg-[#000000] text-primary-400 font-bold px-2 py-1 rounded shadow-sm min-w-[32px] text-center">{String(promoTimeLeft.minutes).padStart(2, '0')}</span>
      <span className="font-bold text-white">:</span>
      <span className="bg-[#000000] text-primary-400 font-bold px-2 py-1 rounded shadow-sm min-w-[32px] text-center">{String(promoTimeLeft.seconds).padStart(2, '0')}</span>
    </div>
  );
};


interface HomeViewProps {
  onAddToCart: (product: Product) => void;
  onViewProduct: (product: Product) => void;
  onNavigate?: (view: string, params?: any) => void;
}

export function HomeView({ onAddToCart, onViewProduct, onNavigate }: HomeViewProps) {
  // Products filtered by categories requested
  const promotionalProducts = products.filter(p => p.originalPrice);
  const infinitePromoProducts = [...promotionalProducts, ...promotionalProducts, ...promotionalProducts, ...promotionalProducts, ...promotionalProducts];

  const vinfastProducts = React.useMemo(() => products.filter(p => p.compatibleCars?.includes('VinFast')), [products]);
  const lexusProducts = React.useMemo(() => products.filter(p => p.compatibleCars?.includes('Lexus')), [products]);
  const hyundaiProducts = React.useMemo(() => products.filter(p => p.compatibleCars?.includes('Hyundai')), [products]);
  const fordProducts = React.useMemo(() => products.filter(p => p.compatibleCars?.includes('Ford')), [products]);
  const mitsubishiProducts = React.useMemo(() => products.filter(p => p.compatibleCars?.includes('Mitsubishi')), [products]);

  const brandScrollRef = useRef<HTMLDivElement>(null);
  const [isBrandDragging, setIsBrandDragging] = useState(false);
  const [brandStartX, setBrandStartX] = useState(0);
  const [brandScrollLeft, setBrandScrollLeft] = useState(0);
  const [isHoveringBrand, setIsHoveringBrand] = useState(false);

  React.useEffect(() => {
    let interval: NodeJS.Timeout;
    if (!isBrandDragging && !isHoveringBrand && brandScrollRef.current) {
      interval = setInterval(() => {
        if (brandScrollRef.current) {
          const { scrollLeft, scrollWidth, clientWidth } = brandScrollRef.current;
          if (scrollLeft + clientWidth >= scrollWidth - 10) {
            brandScrollRef.current.scrollLeft = 0;
          } else {
            brandScrollRef.current.scrollBy({ left: 200, behavior: 'smooth' });
          }
        }
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [isBrandDragging, isHoveringBrand]);

  const handleBrandMouseDown = (e: React.MouseEvent) => {
    if (!brandScrollRef.current) return;
    setIsBrandDragging(true);
    setBrandStartX(e.pageX - brandScrollRef.current.offsetLeft);
    setBrandScrollLeft(brandScrollRef.current.scrollLeft);
  };
  const handleBrandMouseLeave = () => setIsBrandDragging(false);
  const handleBrandMouseUp = () => setIsBrandDragging(false);
  const handleBrandMouseMove = (e: React.MouseEvent) => {
    if (!isBrandDragging || !brandScrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - brandScrollRef.current.offsetLeft;
    const walk = (x - brandStartX) * 2;
    brandScrollRef.current.scrollLeft = brandScrollLeft - walk;
  };

  const scrollRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [isHoveringSlider, setIsHoveringSlider] = useState(false);
  
  
  React.useEffect(() => {
    let interval: NodeJS.Timeout;
    if (!isDragging && !isHoveringSlider && scrollRef.current) {
      interval = setInterval(() => {
        if (scrollRef.current) {
          scrollRef.current.scrollBy({ left: 260, behavior: 'smooth' }); 
        }
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [isDragging, isHoveringSlider]);

  React.useEffect(() => {
    if (scrollRef.current) {
      // Start in the middle
      const totalWidth = scrollRef.current.scrollWidth;
      scrollRef.current.scrollLeft = (totalWidth / 5) * 2;
    }
  }, []);

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth } = scrollRef.current;
    const blockWidth = scrollWidth / 5;
    
    if (scrollLeft < blockWidth) {
      scrollRef.current.scrollLeft = scrollLeft + blockWidth * 2;
    } else if (scrollLeft >= blockWidth * 4) {
      scrollRef.current.scrollLeft = scrollLeft - blockWidth * 2;
    }
  };

  const handlePrev = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -260, behavior: 'smooth' });
    }
  };

  const handleNext = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 260, behavior: 'smooth' });
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollRef.current) return;
    setIsDragging(true);
    setStartX(e.pageX - scrollRef.current.offsetLeft);
    setScrollLeft(scrollRef.current.scrollLeft);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 2;
    scrollRef.current.scrollLeft = scrollLeft - walk;
  };

  return (
    <div className="space-y-16 py-8">
      {/* Container wrapper for max width */}
      <div className="container mx-auto px-4">
        
        {/* 1. Hero Banner Section */}
        <section>
          <Banner />
        </section>

        {/* 2. Danh mục hãng xe (Car Brands) */}
        <section className="my-12">
          <h2 className="text-xl md:text-2xl font-bold text-white mb-6 text-center">Hãng xe đa dạng</h2>
          <div className="overflow-hidden w-full relative">
            {/* Left/Right fading gradients for smooth effect */}
            <div className="absolute top-0 left-0 bottom-0 w-12 md:w-24 bg-gradient-to-r from-[#060606] to-transparent z-10 pointer-events-none"></div>
            <div className="absolute top-0 right-0 bottom-0 w-12 md:w-24 bg-gradient-to-l from-[#060606] to-transparent z-10 pointer-events-none"></div>
            
            <div 
              ref={brandScrollRef}
              onMouseEnter={() => setIsHoveringBrand(true)}
              onMouseLeave={() => { setIsHoveringBrand(false); handleBrandMouseLeave(); }}
              onMouseDown={handleBrandMouseDown}
              onMouseUp={handleBrandMouseUp}
              onMouseMove={handleBrandMouseMove}
              className="flex overflow-x-auto gap-4 md:gap-6 cursor-grab active:cursor-grabbing [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] pb-4 pt-2"
            >
              {carBrands.map((brand, idx) => (
                <button 
                  key={idx} 
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate?.('products', { brand: brand.name });
                  }}
                  className="flex flex-col items-center justify-center p-4 bg-[#121212] rounded-2xl border border-[#262626] hover:border-primary-600 hover:shadow-md transition-all group w-32 shrink-0 mx-2"
                >
                  <div className="w-12 h-12 flex items-center justify-center mb-3 bg-white/5 rounded-full p-2">
                    <ImageFallback src={brand.logo} alt={brand.name} className="max-w-full max-h-full object-contain filter grayscale group-hover:grayscale-0 transition-all" />
                  </div>
                  <span className="text-xs font-semibold text-gray-400 group-hover:text-primary-500">{brand.name}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Banner khuyến mãi theo đợt */}
        <section className="my-12">
          <a href="#" className="block rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
            <ImageFallback src="https://images.unsplash.com/photo-1601362840469-51e4d8d58785?w=1200&q=80" alt="Siêu Sale Phụ Kiện - Giảm Tới 30%" className="w-full h-[200px] md:h-[300px] object-cover" />
          </a>
        </section>

        {/* 4. Danh mục sản phẩm đang khuyến mãi */}
        {promotionalProducts.length > 0 && (
          <section className="my-16">
            <div className="bg-primary-600 rounded-3xl overflow-hidden shadow-lg border border-primary-900 flex flex-col">
              
              {/* Header */}
              <div className="px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-center justify-start w-full md:w-1/2">
                  <h2 className="text-xl md:text-3xl font-extrabold text-white italic tracking-wider drop-shadow-md">
                    🔥 SIÊU SALE KHUYẾN MÃI
                  </h2>
                </div>

                <div className="flex items-center justify-end gap-2 w-full md:w-1/2 text-white">
                  <span className="font-medium text-sm">Kết thúc sau:</span>
                  <PromoTimer />
                </div>
              </div>

              {/* Body */}
              <div 
                className="bg-gradient-to-b from-primary-900 to-primary-950 p-6 relative group"
                onMouseEnter={() => setIsHoveringSlider(true)}
                onMouseLeave={() => setIsHoveringSlider(false)}
              >
                <button 
                  onClick={handlePrev}
                  className="absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-[#121212]/80 hover:bg-[#1f1f1f] text-primary-500 p-2 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button 
                  onClick={handleNext}
                  className="absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-[#121212]/80 hover:bg-[#1f1f1f] text-primary-500 p-2 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>

                <div 
                  ref={scrollRef}
                  onScroll={handleScroll}
                  className={`flex overflow-x-auto gap-4 md:gap-6 snap-x cursor-grab active:cursor-grabbing [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] pb-2 ${isDragging ? 'snap-none' : ''}`}
                  onMouseDown={handleMouseDown}
                  onMouseLeave={handleMouseLeave}
                  onMouseUp={handleMouseUp}
                  onMouseMove={handleMouseMove}
                >
                  {infinitePromoProducts.map((product, idx) => (
                    <div key={`${product.id}-${idx}`} className={`min-w-[240px] max-w-[280px] shrink-0 snap-start flex-1 ${isDragging ? 'pointer-events-none' : ''}`}>
                      <ProductCard 
                        product={product} 
                        onAddToCart={onAddToCart}
                        onViewProduct={onViewProduct}
                        showPromoDetails={true}
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Footer */}
              <a href="#" className="bg-primary-700 hover:bg-primary-800 text-white py-3 text-center font-medium transition-colors">
                Xem thêm &rarr;
              </a>
            </div>
          </section>
        )}

        {/* 5. Dòng xe VinFast */}
        
        {vinfastProducts.length > 0 && (
          <section className="my-16">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl md:text-2xl font-bold text-white">Chống xước xe VinFast</h2>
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
        )}
        {lexusProducts.length > 0 && (
          <section className="my-16">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl md:text-2xl font-bold text-white">Chống xước xe Lexus</h2>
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


        {/* 6. Dòng xe Hyundai */}
        
        {hyundaiProducts.length > 0 && (
          <section className="my-16">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl md:text-2xl font-bold text-white">Chống xước xe Hyundai</h2>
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
        )}
        {fordProducts.length > 0 && (
          <section className="my-16">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl md:text-2xl font-bold text-white">Chống xước xe Ford</h2>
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

        {mitsubishiProducts.length > 0 && (
          <section className="my-16">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl md:text-2xl font-bold text-white">Chống xước xe Mitsubishi</h2>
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

        {/* Customer Testimonial Grid Section */}
        <section className="my-16">
          <div className="flex flex-col lg:flex-row gap-4 h-auto lg:h-[450px]">
            {/* Left Banner */}
            <div className="w-full lg:w-[25%] bg-[#0e2504] from-[#4c2a4f] to-[#2b1836] rounded-3xl p-8 relative overflow-hidden flex flex-col items-center justify-center text-center border border-[#5c3a5f] shrink-0">
              {/* Decorative floating images */}
              <div className="relative z-10 flex flex-col items-center">
                <h3 className="text-2xl md:text-3xl font-black text-[#ff3333] mb-2 uppercase tracking-wider drop-shadow-md">Cảm ơn</h3>
                <div className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-2 tracking-tighter drop-shadow-lg">
                  10.000+
                </div>
                <p className="text-sm md:text-base font-bold text-white uppercase tracking-widest mb-6 drop-shadow-md">
                  Khách hàng đã<br/>và đang ủng hộ
                </p>
                <div className="bg-[#121212] py-3 px-8 rounded-full shadow-xl border border-[#262626]">
                   <img src="/logo.png" alt="XTech" className="h-8 w-auto object-contain" />
                </div>
              </div>
            </div>

            {/* Right Images Gallery */}
            <div className="w-full lg:w-[75%] bg-[#0e2504] rounded-3xl p-3 overflow-hidden relative group">
              <div className="flex w-max gap-3 h-[300px] lg:h-full animate-loop-scroll group-hover:[animation-play-state:paused]">
                {[
                  "https://images.unsplash.com/photo-1617195737496-bc30194e3a19?w=500&q=80",
                  "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=500&q=80",
                  "https://images.unsplash.com/photo-1493238792000-8113da705763?w=500&q=80",
                  "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=500&q=80",
                  "https://images.unsplash.com/photo-1617195737496-bc30194e3a19?w=500&q=80",
                  "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=500&q=80",
                  "https://images.unsplash.com/photo-1493238792000-8113da705763?w=500&q=80",
                  "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=500&q=80"
                ].map((src, idx) => (
                  <div key={idx} className="flex-none aspect-[2/3] h-full rounded-2xl overflow-hidden relative bg-black">
                     <img src={src} alt={`Customer ${idx+1}`} className="w-full h-full object-cover transition-transform duration-500 hover:scale-105 opacity-90 hover:opacity-100" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>


        {/* 7. Banner khuyến mãi theo đợt */}
        <section className="my-12">
          <a href="#" className="block rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
            <ImageFallback src="https://images.unsplash.com/photo-1601362840469-51e4d8d58785?w=1200&q=80" alt="Siêu Sale Phụ Kiện - Giảm Tới 30%" className="w-full h-[200px] md:h-[300px] object-cover" />
          </a>
        </section>

        {/* 8. Giới thiệu XTech */}
        <section className="my-16 bg-[#121212] border border-[#262626] rounded-3xl p-8 md:p-12 shadow-sm flex flex-col md:flex-row items-center gap-10">
          <div className="md:w-1/2">
            <h2 className="text-xl md:text-2xl font-bold text-white mb-4">Về {companyInfo.name}</h2>
            <p className="text-gray-400 leading-relaxed mb-6">
              {companyInfo.description} Chuyên gia bảo vệ sơn và nội thất xe với công nghệ Da Carbon cắt khuôn CNC chính xác cho hàng nghìn dòng xe.
            </p>
            <div className="flex gap-4">
              <button className="px-6 py-2.5 bg-[#1f1f1f] text-white rounded-lg font-medium hover:bg-[#262626] transition-colors">
                Tìm hiểu thêm
              </button>
            </div>
          </div>
          <div className="md:w-1/2 w-full">
            <div className="aspect-video rounded-2xl overflow-hidden bg-[#121212]">
              <ImageFallback 
                src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&q=80" 
                alt="Về TechGear" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>

        

        {/* 9. Banner khuyến mãi theo đợt */}
        <section className="my-12">
          <a href="#" className="block rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
            <ImageFallback src="https://images.unsplash.com/photo-1601362840469-51e4d8d58785?w=1200&q=80" alt="Siêu Sale Phụ Kiện - Giảm Tới 30%" className="w-full h-[200px] md:h-[300px] object-cover" />
          </a>
        </section>

        {/* 10. Bảo hành giao hàng các kiểu */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 my-16">
          <div className="flex flex-col items-center text-center p-6 bg-[#121212] border border-[#262626] rounded-2xl hover:shadow-md transition-shadow">
            <ShieldCheck className="h-10 w-10 text-primary-500 mb-4" />
            <h3 className="font-semibold text-white mb-2">Bảo hành chính hãng</h3>
            <p className="text-sm text-gray-400">An tâm mua sắm với chính sách bảo hành rõ ràng, dài hạn lên tới 12 tháng.</p>
          </div>
          <div className="flex flex-col items-center text-center p-6 bg-[#121212] border border-[#262626] rounded-2xl hover:shadow-md transition-shadow">
            <Truck className="h-10 w-10 text-primary-500 mb-4" />
            <h3 className="font-semibold text-white mb-2">Giao hàng siêu tốc</h3>
            <p className="text-sm text-gray-400">Miễn phí vận chuyển toàn quốc cho đơn hàng từ 300.000đ.</p>
          </div>
          <div className="flex flex-col items-center text-center p-6 bg-[#121212] border border-[#262626] rounded-2xl hover:shadow-md transition-shadow">
            <CreditCard className="h-10 w-10 text-primary-500 mb-4" />
            <h3 className="font-semibold text-white mb-2">Thanh toán linh hoạt</h3>
            <p className="text-sm text-gray-400">Hỗ trợ thanh toán khi nhận hàng (COD) và nhiều phương thức an toàn khác.</p>
          </div>
        </section>

        {/* 11. Các bài viết của trang */}
        <section className="my-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl md:text-2xl font-bold text-white">Tin Tức & Kinh Nghiệm</h2>
            <a href="#" className="text-primary-500 hover:text-primary-400 font-medium text-sm">Xem tất cả bài viết &rarr;</a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {articles.map((article) => (
              <a key={article.id} href="#" className="group flex flex-col bg-[#121212] border border-[#262626] rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300">
                <div className="aspect-[4/3] overflow-hidden bg-[#121212]">
                  <ImageFallback src={article.image} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <span className="text-xs text-primary-500 font-semibold mb-2">{new Date(article.date).toLocaleDateString('vi-VN')}</span>
                  <h3 className="text-lg font-bold text-white mb-3 group-hover:text-primary-500 transition-colors line-clamp-2">{article.title}</h3>
                  <p className="text-gray-400 text-sm line-clamp-3 mb-4">{article.summary}</p>
                  <span className="mt-auto inline-flex font-medium text-sm text-primary-500">Đọc tiếp &rarr;</span>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* 12. Địa chỉ cửa hàng */}
        <section className="my-16 bg-[#1f1f1f] rounded-3xl p-8 md:p-12 overflow-hidden relative">
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
          
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="text-white space-y-6">
              <h2 className="text-xl md:text-2xl font-bold mb-4">Đến Trải Nghiệm Trực Tiếp Tại Cửa Hàng</h2>
              <p className="text-gray-300 text-lg">Đội ngũ kỹ thuật viên của XTech luôn sẵn sàng tư vấn và hỗ trợ lắp đặt, dán Da Carbon trực tiếp cho xế yêu của bạn.</p>
              
              <div className="space-y-4 pt-4">
                <div className="flex items-start gap-4">
                  <div className="bg-white/10 p-3 rounded-full shrink-0">
                    <MapPin className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">Địa chỉ</h4>
                    <p className="text-gray-300 mt-1">{companyInfo.address}</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="bg-white/10 p-3 rounded-full shrink-0">
                    <Phone className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">Hotline hỗ trợ 24/7</h4>
                    <p className="text-gray-300 mt-1">{companyInfo.phone}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-white/10 p-3 rounded-full shrink-0">
                    <Mail className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">Email</h4>
                    <p className="text-gray-300 mt-1">{companyInfo.email}</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="aspect-square md:aspect-video rounded-2xl overflow-hidden bg-[#121212] border border-[#262626]">
              {/* Mock Map / Store image */}
              <ImageFallback src="https://images.unsplash.com/photo-1520108920112-70b784a92618?w=800&q=80" alt="XTech Store" className="w-full h-full object-cover" />
            </div>
          </div>
        </section>
        
      </div>
    </div>
  );
}

