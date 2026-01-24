import React, { useState, useEffect } from 'react';
import { slides } from './Hero';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const HeroSection = () => {
  const [current, setCurrent] = useState(0);

  // Functionality: Auto-change slide every 3 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrent(current === slides.length - 1 ? 0 : current + 1);
  const prevSlide = () => setCurrent(current === 0 ? slides.length - 1 : current - 1);

  return (
    <section className="relative w-full h-[500px] md:h-[650px] overflow-hidden bg-gray-900">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === current ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          {/* Background Image with Overlay */}
          <div 
            className="absolute inset-0 bg-cover bg-center transition-transform duration-[3000ms] scale-110"
            style={{ 
                backgroundImage: `url(${slide.image})`,
                transform: index === current ? 'scale(1)' : 'scale(1.1)' 
            }}
          >
            <div className="absolute inset-0 bg-black/50" />
          </div>

          {/* Text Content */}
          <div className="relative h-full flex flex-col justify-center items-center text-center px-6 z-20">
            <h2 className="text-3xl md:text-6xl font-bold text-white max-w-4xl mb-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
              {slide.title}
            </h2>
            <p className="text-gray-200 text-lg md:text-xl max-w-2xl mb-8 animate-in fade-in slide-in-from-bottom-12 duration-1000">
              {slide.description}
            </p>
            <button className={`${slide.btnColor} text-white px-8 py-3 rounded-full font-bold text-lg hover:scale-105 transition-transform duration-300 shadow-lg`}>
              {slide.buttonText}
            </button>
          </div>
        </div>
      ))}

      {/* Slide Indicators (Dots) */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3 z-30">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-3 rounded-full transition-all duration-300 ${
              current === i ? 'w-8 bg-cyan-400' : 'w-3 bg-white/50'
            }`}
          />
        ))}
      </div>

      {/* Navigation Arrows (Optional Extra) */}
      <button onClick={prevSlide} className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-2 text-white/50 hover:text-white transition-colors hidden md:block">
        <ChevronLeft size={48} />
      </button>
      <button onClick={nextSlide} className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-2 text-white/50 hover:text-white transition-colors hidden md:block">
        <ChevronRight size={48} />
      </button>
    </section>
  );
};

export default HeroSection;