
import React from 'react';

export const SchedulingFeature: React.FC = () => {
  return (
    <section id="agendamento" className="py-24 px-4 sm:px-10 bg-navy text-white overflow-hidden scroll-mt-20">
      <div className="max-w-[1280px] mx-auto flex flex-col lg:flex-row items-center gap-20">
        <div className="flex-1 space-y-8">
          <div className="space-y-4">
            <span className="text-primary font-black tracking-[0.2em] uppercase text-sm border-b-2 border-primary/30 pb-1">Destaque</span>
            <h2 className="text-3xl sm:text-6xl font-black leading-[1.1] tracking-tight">Agendamento Automático Integrado</h2>
            <p className="text-gray-400 text-xl leading-relaxed font-medium">
              Esqueça o vai-e-vem de mensagens para marcar uma reunião. Nossa IA verifica sua disponibilidade em tempo real e oferece os melhores horários para o cliente, agendando diretamente no seu calendário.
            </p>
          </div>
          <button className="h-14 px-10 bg-primary hover:bg-primary-dark transition-all duration-300 text-navy text-lg font-bold rounded-2xl shadow-xl shadow-primary/20 hover:scale-105 active:scale-95">
            Ver Agendamento
          </button>
        </div>
        
        <div className="flex-1 w-full relative">
          {/* Glow Effect */}
          <div className="absolute -top-20 -right-20 w-80 h-80 bg-primary/20 rounded-full blur-[100px] pointer-events-none"></div>
          
          <div className="bg-white/5 p-4 rounded-[2.5rem] border border-white/10 backdrop-blur-sm shadow-2xl transform rotate-2 hover:rotate-0 transition-all duration-700">
            <div className="bg-white rounded-[1.8rem] overflow-hidden shadow-inner relative group">
              <img 
                src="https://picsum.photos/seed/calendar/1000/600" 
                alt="Calendar UI" 
                className="w-full aspect-[16/10] object-cover opacity-30 grayscale blur-[2px]"
              />
              <div className="absolute inset-0 flex items-center justify-center p-6">
                <div className="bg-white rounded-3xl shadow-[0_32px_64px_-12px_rgba(0,0,0,0.15)] p-8 max-w-sm w-full border border-gray-100 animate-in zoom-in duration-700">
                  <div className="flex justify-between items-center mb-8">
                    <h4 className="font-black text-navy text-2xl">Agendar Demo</h4>
                    <button className="text-gray-300 hover:text-navy transition-colors">
                      <span className="material-symbols-outlined">close</span>
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3 mb-8">
                    {['14:00', '15:00', '16:00', '17:00'].map((time, idx) => (
                      <div 
                        key={idx} 
                        className={`py-3 rounded-2xl text-center font-bold text-sm cursor-pointer transition-all border ${idx === 0 ? 'bg-primary/10 text-primary-dark border-primary/20 ring-2 ring-primary/10' : 'border-gray-100 text-gray-400 hover:border-primary/50 hover:text-navy'}`}
                      >
                        {time}
                      </div>
                    ))}
                  </div>
                  
                  <button className="w-full bg-navy text-white py-4 rounded-2xl font-bold text-lg hover:bg-navy-light transition-all shadow-xl shadow-navy/20 active:translate-y-0.5">
                    Confirmar
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
