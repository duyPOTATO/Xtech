import React from 'react';
import { companyInfo } from '../data';
import { MapPin, Phone, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#1f1f1f] text-gray-300 py-12">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <img src="/logo.png" alt="XTech Logo" className="h-10 w-auto object-contain" />
          </div>
          <p className="text-sm text-gray-400 mb-6 leading-relaxed">
            {companyInfo.description}
          </p>
        </div>
        
        <div>
          <h3 className="text-white text-lg font-semibold mb-4">Thông tin liên hệ</h3>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <MapPin className="h-5 w-5 text-primary-400 shrink-0 mt-0.5" />
              <span className="text-sm">{companyInfo.address}</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="h-5 w-5 text-primary-400 shrink-0" />
              <span className="text-sm">{companyInfo.phone}</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-primary-400 shrink-0" />
              <span className="text-sm">{companyInfo.email}</span>
            </li>
          </ul>
        </div>
        
        <div>
          <h3 className="text-white text-lg font-semibold mb-4">Chính sách hỗ trợ</h3>
          <ul className="space-y-2">
            <li><a href="#" className="text-sm hover:text-white transition-colors">Hướng dẫn mua hàng</a></li>
            <li><a href="#" className="text-sm hover:text-white transition-colors">Chính sách bảo hành</a></li>
            <li><a href="#" className="text-sm hover:text-white transition-colors">Chính sách vận chuyển</a></li>
            <li><a href="#" className="text-sm hover:text-white transition-colors">Hướng dẫn sử dụng</a></li>
          </ul>
        </div>
      </div>
      
      <div className="container mx-auto px-4 mt-12 pt-8 border-t border-gray-800 text-center text-sm text-gray-400">
        &copy; {new Date().getFullYear()} {companyInfo.name}. All rights reserved.
      </div>
    </footer>
  );
}
