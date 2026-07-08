import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ImageFallback } from '../components/ImageFallback';

export function Banner() {
  return (
    <div className="relative bg-primary-900 text-white overflow-hidden rounded-2xl my-6">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-primary-500 blur-3xl"></div>
        <div className="absolute top-1/2 right-0 w-64 h-64 rounded-full bg-primary-600 blur-3xl"></div>
      </div>
      
      <div className="relative z-10 p-8 md:p-12 lg:p-16 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="max-w-xl text-center md:text-left">
          <span className="inline-block py-1 px-3 rounded-full bg-primary-800 text-primary-400 text-xs font-semibold tracking-wider mb-4 uppercase">
            XTech Da Carbon & Phụ Kiện
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
            Bảo Vệ Toàn Diện - Nâng Tầm Xế Yêu
          </h2>
          <p className="text-primary-100 text-lg mb-8">
            Miếng dán Da Carbon chuẩn xác 14 vị trí nội thất cho mọi dòng xe. Chống xước dăm tuyệt đối, tự phục hồi vết xước. Tặng ngay bộ dụng cụ dán tại nhà!
          </p>
          <button className="inline-flex items-center gap-2 bg-primary-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-primary-700 transition-colors">
            Khám phá ngay
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
        
        <div className="hidden md:block flex-shrink-0">
          <ImageFallback 
            src="https://images.unsplash.com/photo-1550541740-41071295b778?w=500&q=80" 
            alt="Car Interior Banner" 
            className="w-64 h-64 object-cover rounded-xl shadow-2xl border-4 border-white/10 rotate-3"
          />
        </div>
      </div>
    </div>
  );
}
