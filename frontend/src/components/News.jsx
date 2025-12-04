import React from 'react';
import { news } from '../data/mockData';
import { Calendar, ArrowLeft } from 'lucide-react';
import { Button } from './ui/button';

const News = () => {
  return (
    <section id="news" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-amber-100 rounded-full mb-6">
            <span className="text-amber-600 text-sm font-semibold">الأخبار</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            أخبار وفعاليات
          </h2>
          <p className="text-xl text-gray-600">
            تابعوا آخر المستجدات من برج السفينة السياحي
          </p>
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {news.map((item) => (
            <article
              key={item.id}
              className="group bg-gradient-to-br from-slate-50 to-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-slate-100 hover:border-amber-200"
            >
              {/* Image */}
              <div className="relative overflow-hidden h-64">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 to-transparent"></div>
                
                {/* Date Badge */}
                <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm rounded-xl px-4 py-2 flex items-center space-x-2 space-x-reverse shadow-lg">
                  <Calendar className="w-4 h-4 text-amber-600" />
                  <span className="text-sm font-semibold text-slate-900">{item.date}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-amber-600 transition-colors leading-tight">
                  {item.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {item.description}
                </p>
                <Button
                  variant="ghost"
                  className="text-amber-600 hover:text-amber-700 hover:bg-amber-50 p-0 h-auto font-semibold group/btn"
                >
                  اقرأ المزيد
                  <ArrowLeft className="w-4 h-4 mr-2 group-hover/btn:-translate-x-1 transition-transform" />
                </Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default News;