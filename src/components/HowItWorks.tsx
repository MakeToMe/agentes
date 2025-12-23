
import React from 'react';

const steps = [
  { id: 1, title: 'Alimente', desc: 'Carregue seus PDFs, manuais e links de site para criar a base de conhecimento.', active: false },
  { id: 2, title: 'Ajuste', desc: 'Defina a personalidade e regras de negócio no nosso editor intuitivo.', active: false },
  { id: 3, title: 'Conecte', desc: 'Escaneie o QR Code do WhatsApp e integre sua agenda em um clique.', active: false },
  { id: 4, title: 'Gerencie', desc: 'Acompanhe os atendimentos e agendamentos pelo nosso Dashboard.', active: true },
];

export const HowItWorks: React.FC = () => {
  return (
    <section className="py-24 px-4 sm:px-10 bg-white border-t border-[#e7f1f4]">
      <div className="max-w-[1280px] mx-auto">
        <div className="text-center mb-20 space-y-2">
          <span className="text-primary font-black tracking-widest uppercase text-sm">Passo a Passo</span>
          <h2 className="text-3xl sm:text-5xl font-black text-navy mt-2">Como funciona</h2>
        </div>
        
        <div className="relative grid grid-cols-1 md:grid-cols-4 gap-12 sm:gap-8">
          {/* Progress Line */}
          <div className="hidden md:block absolute top-7 left-0 w-full h-[3px] bg-gray-100 z-0 overflow-hidden">
            <div className="h-full bg-gradient-to-r from-navy via-primary to-primary w-[75%]" />
          </div>

          {steps.map((step) => (
            <div key={step.id} className="relative z-10 flex flex-col items-center text-center group">
              <div className={`w-14 h-14 rounded-full flex items-center justify-center font-black text-2xl shadow-xl border-[6px] border-white transition-all duration-500 ${step.active ? 'bg-primary text-navy scale-110 shadow-primary/20' : step.id === 1 ? 'bg-navy text-white' : 'bg-white text-navy border-gray-100 border-[3px]'}`}>
                {step.id}
              </div>
              <h3 className="text-2xl font-black text-navy mt-6 mb-3 group-hover:text-primary transition-colors">{step.title}</h3>
              <p className="text-navy/50 text-sm font-semibold leading-relaxed px-4">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
