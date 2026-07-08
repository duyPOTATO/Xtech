import React from 'react';
import { policies } from '../data';
import { Shield, Truck, CreditCard, BookOpen } from 'lucide-react';

export function PolicyView() {
  const policySections = [
    { id: 'warranty', icon: Shield, data: policies.warranty },
    { id: 'shipping', icon: Truck, data: policies.shipping },
    { id: 'purchasing', icon: CreditCard, data: policies.purchasing },
  ];

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">Chính sách mua hàng</h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Tại XTech, chúng tôi cam kết bảo vệ quyền lợi của khách hàng bằng những chính sách minh bạch, rõ ràng và hướng dẫn dán PPF chi tiết tận tâm nhất.
        </p>
      </div>

      <div className="space-y-12">
        {policySections.map((section) => {
          const Icon = section.icon;
          return (
            <div key={section.id} className="bg-[#121212] border border-[#262626] rounded-2xl p-6 md:p-8 shadow-sm flex flex-col md:flex-row gap-6">
              <div className="flex-shrink-0">
                <div className="w-14 h-14 bg-primary-950 rounded-2xl flex items-center justify-center">
                  <Icon className="h-7 w-7 text-primary-500" />
                </div>
              </div>
              <div>
                <h2 className="text-xl font-bold text-white mb-4">{section.data.title}</h2>
                <ul className="space-y-3">
                  {section.data.content.map((item, index) => (
                    <li key={index} className="flex items-start gap-3 text-gray-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary-400 mt-2 shrink-0"></span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
