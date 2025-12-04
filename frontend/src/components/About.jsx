import React from 'react';
import { aboutInfo } from '../data/mockData';
import { Check } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-24 bg-gradient-to-b from-slate-50 to-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <div className="relative group">
            <div className="absolute -inset-4 bg-gradient-to-r from-amber-400 to-amber-600 rounded-3xl opacity-20 group-hover:opacity-30 blur-xl transition-opacity"></div>
            <div className="relative overflow-hidden rounded-3xl shadow-2xl">
              <img
                src={aboutInfo.image}
                alt="برج السفينة السياحي"
                className="w-full h-[600px] object-cover transform group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent"></div>
            </div>
          </div>

          {/* Content Side */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center px-4 py-2 bg-amber-100 rounded-full">
              <span className="text-amber-600 text-sm font-semibold">من نحن</span>
            </div>

            {/* Title */}
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4 leading-tight">
                {aboutInfo.subtitle}
              </h2>
            </div>

            {/* Description */}
            <div className="space-y-4 text-lg text-gray-600 leading-relaxed">
              <p>{aboutInfo.description}</p>
              <p>{aboutInfo.text}</p>
            </div>

            {/* Highlights */}
            <div className="grid sm:grid-cols-2 gap-4 pt-6">
              {aboutInfo.highlights.map((highlight, index) => (
                <div
                  key={index}
                  className="flex items-start space-x-3 space-x-reverse group"
                >
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center group-hover:bg-amber-400 transition-colors">
                    <Check className="w-4 h-4 text-amber-600 group-hover:text-white" />
                  </div>
                  <span className="text-gray-700 group-hover:text-amber-600 transition-colors">
                    {highlight}
                  </span>
                </div>
              ))}
            </div>

            {/* Additional Info Card */}
            <div className="bg-gradient-to-br from-amber-50 to-amber-100/50 rounded-2xl p-6 border border-amber-200">
              <p className="text-amber-900 font-medium leading-relaxed">
                افتتاحنا الأخير أضاف ثمانية خيارات سكنية جديدة تشمل الطيرمانة والأجنحة الخاصة لتجربة ملكية كاملة.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;