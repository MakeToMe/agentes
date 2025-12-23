
import React from 'react';

const propositions = [
  {
    icon: 'code_off',
    title: 'Facilidade No-Code',
    desc: 'Configure tudo visualmente. Sem necessidade de desenvolvedores ou código complexo.'
  },
  {
    icon: 'lock',
    title: 'Segurança de Dados',
    desc: 'Seus dados e de seus clientes protegidos com criptografia de ponta a ponta.'
  },
  {
    icon: 'rocket_launch',
    title: 'Escalabilidade Infinita',
    desc: 'Atenda 10 ou 10.000 clientes simultaneamente com a mesma qualidade.'
  },
  {
    icon: 'calendar_today',
    title: 'Agenda Própria',
    desc: 'Integração nativa de calendário para agendamentos automáticos sem conflitos.'
  }
];

export const ValuePropositions: React.FC = () => {
  return (
    <section className="py-24 px-4 sm:px-10 bg-white">
      <div className="max-w-[1280px] mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-navy tracking-tight">
            Por que escolher a GST Agentes Inteligentes?
          </h2>
          <p className="text-navy/50 text-lg font-medium max-w-2xl mx-auto">
            Tecnologia avançada simplificada para o seu negócio crescer sem barreiras.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {propositions.map((item, i) => (
            <div key={i} className="flex flex-col items-center text-center gap-6 p-8 rounded-[2rem] bg-background-alt border border-[#cee4e8]/50 hover:shadow-soft hover:bg-white hover:-translate-y-1 transition-all duration-300 group">
              <div className="w-16 h-16 rounded-2xl bg-white border border-[#e7f1f4] flex items-center justify-center text-primary group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300 shadow-sm">
                <span className="material-symbols-outlined !text-3xl">{item.icon}</span>
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-navy">{item.title}</h3>
                <p className="text-sm leading-relaxed text-navy/60 font-medium">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
