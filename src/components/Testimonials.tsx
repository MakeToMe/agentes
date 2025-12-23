'use client';

import React, { useState } from 'react';

interface Testimonial {
  id: number;
  icon: string;
  title: string;
  description: string;
  author: string;
  company: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    icon: 'settings_voice',
    title: 'Create conversational voice apps',
    description: 'Conversational voice apps with Gemini Live. Transformamos nosso atendimento com agentes que entendem nuances.',
    author: 'Ricardo Mendes',
    company: 'Clinica Saúde+',
  },
  {
    id: 2,
    icon: 'auto_awesome',
    title: 'Escala sem precedentes',
    description: 'Conseguimos atender centenas de leads simultâneos mantendo a personalização que nossos clientes amam.',
    author: 'Beatriz Silva',
    company: 'E-commerce Trends',
  },
  {
    id: 3,
    icon: 'monitoring',
    title: 'Visibilidade total do funil',
    description: 'O dashboard nos deu insights reais sobre as dores dos nossos clientes e como converter melhor.',
    author: 'Marcos Oliveira',
    company: 'SaaS Startups',
  },
];

export const Testimonials: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const next = () => setActiveIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="depoimentos" className="py-24 px-4 sm:px-10 bg-white overflow-hidden scroll-mt-20">
      <div className="max-w-[1280px] mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl sm:text-5xl font-black text-navy tracking-tight uppercase">Depoimentos</h2>
          <p className="text-navy/50 text-lg font-medium max-w-2xl mx-auto">Resultados reais de quem já transformou o atendimento com a GST.</p>
        </div>

        <div className="relative flex flex-col items-center justify-center min-h-[550px]">
          {/* Navigation Controls */}
          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between z-40 pointer-events-none px-4 sm:px-20 lg:px-60">
            <button
              onClick={prev}
              className="w-12 h-12 rounded-2xl bg-white border border-gray-100 shadow-xl flex items-center justify-center text-navy hover:text-primary transition-all pointer-events-auto hover:scale-110 active:scale-95 group"
            >
              <span className="material-symbols-outlined transition-transform group-hover:-translate-x-0.5">arrow_back</span>
            </button>
            <button
              onClick={next}
              className="w-12 h-12 rounded-2xl bg-white border border-gray-100 shadow-xl flex items-center justify-center text-navy hover:text-primary transition-all pointer-events-auto hover:scale-110 active:scale-95 group"
            >
              <span className="material-symbols-outlined transition-transform group-hover:translate-x-0.5">arrow_forward</span>
            </button>
          </div>

          {/* Cards Stack Container */}
          <div className="relative w-full max-w-[380px] h-[440px] flex items-center justify-center">
            {testimonials.map((item, index) => {
              // Calculate relative position for stacking effect
              const total = testimonials.length;
              const diff = (index - activeIndex + total) % total;

              let style = "";
              let zIndex = 0;
              let opacity = 0;
              let transform = "";

              if (diff === 0) {
                // Active Card (Front)
                zIndex = 30;
                opacity = 1;
                transform = "translateY(0px) scale(1) rotate(0deg)";
              } else if (diff === 1) {
                // First card behind (Right-leaning)
                zIndex = 20;
                opacity = 1;
                transform = "translateY(-10px) translateX(10px) scale(0.98) rotate(3deg)";
              } else if (diff === 2 || diff === total - 1) {
                // Second card behind (Left-leaning)
                zIndex = 10;
                opacity = 1;
                transform = "translateY(-20px) translateX(-10px) scale(0.96) rotate(-3deg)";
              } else {
                opacity = 0;
                transform = "scale(0.9) translateY(20px)";
              }

              const isActive = diff === 0;

              return (
                <div
                  key={item.id}
                  style={{
                    zIndex,
                    opacity,
                    transform,
                    transition: 'all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)'
                  }}
                  className="absolute inset-0 bg-white border border-gray-200 rounded-[2.5rem] p-10 flex flex-col items-center text-center justify-center shadow-[0_20px_50px_rgba(0,0,0,0.05)] select-none group"
                >
                  {/* Icon Block with internal settle animation */}
                  <div className={`mb-10 relative transition-all duration-700 ${isActive ? 'scale-100 opacity-100' : 'scale-75 opacity-0'}`}
                    style={{ transitionDelay: isActive ? '200ms' : '0ms' }}>
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-10 bg-primary rounded-full"></div>
                      <div className="w-2.5 h-16 bg-primary rounded-full"></div>
                      <div className="w-2.5 h-12 bg-primary rounded-full"></div>
                    </div>
                    {/* The Sparkle Icon */}
                    <div className="absolute -top-6 -right-10 text-primary">
                      <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2L14.4 9.6H22L15.8 14.2L18.2 21.8L12 17.2L5.8 21.8L8.2 14.2L2 9.6H9.6L12 2Z" />
                      </svg>
                    </div>
                  </div>

                  {/* Text content with staggered transition */}
                  <div className="space-y-4 max-w-[280px]">
                    <h3 className={`text-xl font-bold text-navy leading-tight transition-all duration-700 ${isActive ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
                      style={{ transitionDelay: isActive ? '300ms' : '0ms' }}>
                      {item.title}
                    </h3>
                    <p className={`text-navy/50 text-sm font-medium leading-relaxed transition-all duration-700 ${isActive ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
                      style={{ transitionDelay: isActive ? '400ms' : '0ms' }}>
                      {item.description}
                    </p>
                  </div>

                  {/* Optional author info with subtle delay */}
                  <div className={`mt-8 pt-6 border-t border-gray-50 w-full transition-all duration-700 ${isActive ? 'opacity-100' : 'opacity-0'}`}
                    style={{ transitionDelay: isActive ? '500ms' : '0ms' }}>
                    <p className="text-xs font-black text-navy uppercase tracking-tighter">{item.author}</p>
                    <p className="text-[10px] text-primary-dark font-bold">{item.company}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Dots Indicator */}
          <div className="flex gap-3 mt-12 z-40">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className={`w-2 h-2 rounded-full transition-all duration-500 ${i === activeIndex ? 'w-10 bg-primary' : 'bg-gray-200 hover:bg-gray-300'}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
