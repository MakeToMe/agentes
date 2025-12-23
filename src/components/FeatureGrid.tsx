
import React from 'react';

const features = [
  { icon: 'description', title: 'Treinamento via PDF', desc: 'Faça upload dos seus manuais e documentos. A IA aprende sobre sua empresa em segundos.' },
  { icon: 'auto_fix_high', title: 'Editor Assistido por IA', desc: 'Crie e edite as instruções do seu agente com sugestões inteligentes para melhorar a conversão.' },
  { icon: 'tune', title: 'Fine-Tuning (Refino)', desc: 'Ajuste o tom de voz, a criatividade e a precisão das respostas para alinhar à sua marca.' },
  { icon: 'science', title: 'Laboratório de Testes', desc: 'Simule conversas em um ambiente seguro antes de publicar seu agente para os clientes.' },
  { icon: 'chat', title: 'Integração WhatsApp', desc: 'Conecte seu número via QR Code nativo e comece a responder automaticamente.' },
  { icon: 'calendar_month', title: 'Agendamento Inteligente', desc: 'O módulo que verifica disponibilidade e agenda reuniões diretamente na conversa.', dark: true },
  { icon: 'monitoring', title: 'Painel de Acompanhamento', desc: 'Métricas em tempo real sobre conversas, agendamentos realizados e taxa de resolução.' },
  { icon: 'support_agent', title: 'Intervenção Humana', desc: 'Assuma o controle da conversa a qualquer momento quando a IA precisar de ajuda (Human-in-the-loop).' },
  { icon: 'history', title: 'Recuperação de Histórico', desc: 'Acesso completo ao histórico de conversas passadas para auditoria e aprendizado.' },
];

export const FeatureGrid: React.FC = () => {
  return (
    <section id="funcionalidades" className="py-24 px-4 sm:px-10 bg-background-alt scroll-mt-20">
      <div className="max-w-[1280px] mx-auto">
        <div className="flex flex-col md:flex-row gap-8 items-end justify-between mb-16">
          <div className="space-y-4 max-w-2xl">
            <h2 className="text-3xl sm:text-5xl font-extrabold text-navy leading-tight tracking-tight">
              Poder da IA para seu negócio
            </h2>
            <p className="text-navy/50 text-xl font-medium">Explore as ferramentas que transformam seu atendimento de ponta a ponta.</p>
          </div>
          <button className="group flex items-center gap-3 text-primary font-black text-lg hover:text-primary-dark transition-all">
            Ver todas as features 
            <span className="material-symbols-outlined !text-2xl transition-transform group-hover:translate-x-2">arrow_forward</span>
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feat, i) => (
            <div key={i} className={`p-8 rounded-[2rem] border transition-all duration-300 shadow-sm flex flex-col gap-6 relative overflow-hidden group ${feat.dark ? 'bg-navy text-white border-navy shadow-xl shadow-navy/20' : 'bg-white border-[#cee4e8] hover:border-primary/40'}`}>
              {feat.dark && (
                <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none translate-x-4 -translate-y-4">
                  <span className="material-symbols-outlined !text-[120px]">{feat.icon}</span>
                </div>
              )}
              <div className={`w-14 h-14 flex items-center justify-center rounded-2xl transition-all duration-300 ${feat.dark ? 'bg-primary text-navy' : 'bg-background-alt text-navy group-hover:bg-primary group-hover:text-white'}`}>
                <span className="material-symbols-outlined !text-2xl">{feat.icon}</span>
              </div>
              <div className="space-y-3 z-10">
                <h3 className="text-xl font-bold">{feat.title}</h3>
                <p className={`text-sm leading-relaxed font-medium ${feat.dark ? 'text-gray-400' : 'text-navy/60'}`}>{feat.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
