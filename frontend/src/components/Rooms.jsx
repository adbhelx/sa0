import React, { useState } from 'react';
import { rooms } from '../data/mockData';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from './ui/button';

const Rooms = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextRoom = () => {
    setCurrentIndex((prev) => (prev + 1) % rooms.length);
  };

  const prevRoom = () => {
    setCurrentIndex((prev) => (prev - 1 + rooms.length) % rooms.length);
  };

  const currentRoom = rooms[currentIndex];

  return (
    <section id="rooms" className="py-24 bg-gradient-to-b from-white to-slate-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-amber-100 rounded-full mb-6">
            <span className="text-amber-600 text-sm font-semibold">أجنحة فاخرة</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            الغرف والأجنحة
          </h2>
          <p className="text-xl text-gray-600">
            مساحات مصممة لكل مناسبة
          </p>
        </div>

        {/* Main Room Showcase */}
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Image Side */}
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-amber-400 to-amber-600 rounded-3xl opacity-20 group-hover:opacity-30 blur-xl transition-opacity"></div>
              <div className="relative overflow-hidden rounded-3xl shadow-2xl">
                <img
                  src={currentRoom.image}
                  alt={currentRoom.title}
                  className="w-full h-[500px] object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 right-4 bg-amber-500 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                  {currentRoom.subtitle}
                </div>
              </div>

              {/* Navigation Buttons */}
              <div className="absolute top-1/2 -translate-y-1/2 left-4 right-4 flex justify-between">
                <button
                  onClick={prevRoom}
                  className="w-12 h-12 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-xl hover:shadow-2xl transition-all transform hover:scale-110"
                >
                  <ChevronRight className="w-6 h-6 text-slate-900" />
                </button>
                <button
                  onClick={nextRoom}
                  className="w-12 h-12 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-xl hover:shadow-2xl transition-all transform hover:scale-110"
                >
                  <ChevronLeft className="w-6 h-6 text-slate-900" />
                </button>
              </div>
            </div>

            {/* Content Side */}
            <div className="space-y-6">
              <div>
                <h3 className="text-4xl font-bold text-slate-900 mb-3">
                  {currentRoom.title}
                </h3>
                <p className="text-xl text-gray-600 leading-relaxed">
                  {currentRoom.description}
                </p>
              </div>

              {/* Amenities */}
              <div className="grid grid-cols-2 gap-4">
                {currentRoom.amenities.map((amenity, index) => (
                  <div
                    key={index}
                    className="flex items-center space-x-3 space-x-reverse bg-slate-50 rounded-xl p-4 hover:bg-amber-50 hover:border-amber-200 border border-transparent transition-all"
                  >
                    <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                    <span className="text-slate-700 font-medium">{amenity}</span>
                  </div>
                ))}
              </div>

              {/* CTA Button */}
              <Button
                onClick={() => {
                  const element = document.querySelector('#contact');
                  if (element) element.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white px-8 py-6 rounded-xl text-lg shadow-xl hover:shadow-2xl transition-all transform hover:scale-105 w-full sm:w-auto"
              >
                احجز هذا الجناح
              </Button>

              {/* Pagination Dots */}
              <div className="flex items-center justify-center space-x-2 space-x-reverse pt-4">
                {rooms.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`transition-all ${
                      index === currentIndex
                        ? 'w-12 h-3 bg-amber-500'
                        : 'w-3 h-3 bg-slate-300 hover:bg-slate-400'
                    } rounded-full`}
                  ></button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Room Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          {rooms.map((room, index) => (
            <div
              key={room.id}
              onClick={() => setCurrentIndex(index)}
              className={`group cursor-pointer rounded-2xl overflow-hidden border-2 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 ${
                index === currentIndex
                  ? 'border-amber-500 shadow-xl'
                  : 'border-transparent hover:border-amber-300'
              }`}
            >
              <div className="relative overflow-hidden">
                <img
                  src={room.image}
                  alt={room.title}
                  className="w-full h-48 object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 to-transparent"></div>
                <div className="absolute bottom-4 right-4 left-4">
                  <h4 className="text-white font-bold text-lg mb-1">{room.title}</h4>
                  <p className="text-amber-400 text-sm">{room.subtitle}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Rooms;