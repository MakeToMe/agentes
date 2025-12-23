
import React from 'react';

interface HeroProps {
  onOpenAuth: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenAuth }) => {
  return (
    <section id="home" className="relative pt-16 pb-24 px-4 sm:px-10 bg-background-alt overflow-hidden scroll-mt-20">
      {/* Decorative Blobs */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 pointer-events-none opacity-60"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-500/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>

      <div className="max-w-[1280px] mx-auto z-10 relative">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          <div className="flex flex-col gap-8 flex-1 text-center lg:text-left">
            <div className="space-y-6">
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary-dark text-xs font-extrabold tracking-widest uppercase border border-primary/20">
                Nova Geração de Atendimento
              </span>
              <h1 className="text-navy text-4xl sm:text-5xl lg:text-7xl font-black leading-[1.1] tracking-tight">
                Transforme sua base de conhecimento em <span className="text-gradient">Agentes de IA</span> que vendem e agendam.
              </h1>
              <p className="text-navy/60 text-lg sm:text-xl font-medium leading-relaxed max-w-[580px] mx-auto lg:mx-0">
                Treine sua IA em minutos com PDFs, refine no Laboratório e automatize seu WhatsApp. O controle total do atendimento humano com a escala da inteligência artificial.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button
                onClick={onOpenAuth}
                className="h-14 px-10 bg-primary hover:bg-primary-dark transition-all duration-300 text-navy text-lg font-bold rounded-2xl shadow-xl shadow-primary/30 hover:shadow-primary/40 hover:-translate-y-0.5"
              >
                Começar Agora
              </button>
              <button className="h-14 px-10 bg-white border border-[#cee4e8] hover:bg-gray-50 transition-all text-navy text-lg font-semibold rounded-2xl">
                Ver Demonstração
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-8 gap-y-3 mt-4">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[22px] text-green-500 font-bold">check_circle</span>
                <span className="text-sm font-semibold text-navy/70">Setup Rápido</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[22px] text-green-500 font-bold">check_circle</span>
                <span className="text-sm font-semibold text-navy/70">Sem Código</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[22px] text-green-500 font-bold">check_circle</span>
                <span className="text-sm font-semibold text-navy/70">Suporte 24/7</span>
              </div>
            </div>
          </div>

          <div className="flex-1 w-full group">
            <div className="relative w-full aspect-[16/11] rounded-[2rem] overflow-hidden shadow-2xl bg-white border border-[#e7f1f4] transition-transform duration-700 hover:scale-[1.02]">
              <img
                src="https://picsum.photos/seed/gst-ai/1200/800"
                alt="Dashboard Mockup"
                className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent flex items-end p-6 sm:p-10">
                <div className="bg-white/95 backdrop-blur-md p-6 rounded-2xl shadow-2xl border border-white/40 max-w-[340px] animate-in fade-in slide-in-from-bottom-4 duration-1000">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></div>
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-navy/50">Ao Vivo Agora</span>
                  </div>
                  <div className="space-y-3">
                    <div className="bg-gray-100 p-3 rounded-2xl rounded-tl-none text-xs font-medium text-navy/80 w-fit max-w-[85%]">
                      Olá! Gostaria de agendar uma demonstração.
                    </div>
                    <div className="bg-primary/20 p-3 rounded-2xl rounded-tr-none text-xs font-bold text-navy ml-auto w-fit max-w-[85%] border border-primary/20">
                      Claro! Tenho horários disponíveis amanhã às 14h ou 16h. Qual prefere?
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
