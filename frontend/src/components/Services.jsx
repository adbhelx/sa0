import React from 'react';
import { services } from '../data/mockData';
import {
  UtensilsCrossed,
  Shirt,
  Car,
  Shield,
  Wifi,
  Snowflake,
  Sofa,
  Phone
} from 'lucide-react';

const iconMap = {
  UtensilsCrossed,
  Shirt,
  Car,
  Shield,
  Wifi,
  Snowflake,
  Sofa,
  Phone
};

const Services = () => {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-amber-100 rounded-full mb-6">
            <span className="text-amber-600 text-sm font-semibold">خدمات متميزة</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            الخدمات والمرافق
          </h2>
          <p className="text-xl text-gray-600">
            كل ما تحتاجونه لإقامة مثالية
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon];
            return (
              <div
                key={index}
                className="group relative bg-gradient-to-br from-slate-50 to-white rounded-2xl p-8 border border-slate-200 hover:border-amber-300 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2"
              >
                {/* Gradient Background on Hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-amber-50/50 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                
                <div className="relative z-10">
                  {/* Icon */}
                  <div className="w-16 h-16 bg-gradient-to-br from-amber-100 to-amber-200 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg">
                    <Icon className="w-8 h-8 text-amber-600" />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-amber-600 transition-colors">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Features Banner */}
        <div className="mt-16 bg-gradient-to-r from-slate-900 to-slate-800 rounded-3xl p-8 md:p-12 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-amber-500/10 to-transparent"></div>
          <div className="relative z-10 grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-white mb-2">• أجنحة ملكية وعائلية</div>
              <p className="text-gray-300">تصميمات فاخرة لجميع المناسبات</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-white mb-2">• إنترنت Starlink فائق السرعة</div>
              <p className="text-gray-300">اتصال لا ينقطع بسرعة استثنائية</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-white mb-2">• طيرمانات واستراحات خاصة</div>
              <p className="text-gray-300">مجالس خاصة مطلة على البحر</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;