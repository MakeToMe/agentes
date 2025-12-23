
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer id="contato" className="bg-background-alt pt-20 pb-10 px-4 sm:px-10 border-t border-[#e7f1f4] scroll-mt-20">
      <div className="max-w-[1280px] mx-auto">
        <div className="flex flex-col lg:flex-row justify-between gap-16 mb-16">
          <div className="flex-1 max-w-sm space-y-6">
            <div className="flex items-center gap-3 text-navy">
              <div className="w-8 h-8 text-primary">
                <svg className="w-full h-full" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M13.8261 17.4264C16.7203 18.1174 20.2244 18.5217 24 18.5217C27.7756 18.5217 31.2797 18.1174 34.1739 17.4264C36.9144 16.7722 39.9967 15.2331 41.3563 14.1648L24.8486 40.6391C24.4571 41.267 23.5429 41.267 23.1514 40.6391L6.64374 14.1648C8.00331 15.2331 11.0856 16.7722 13.8261 17.4264Z" fill="currentColor"/>
                </svg>
              </div>
              <h2 className="font-black text-xl tracking-tight">GST - Guardia Soluções em Tecnologia</h2>
            </div>
            <p className="text-navy/50 text-sm font-semibold leading-relaxed">
              Transformando empresas através da inteligência artificial e automação de ponta. Simplifique processos, escale vendas e organize sua agenda com tecnologia de ponta.
            </p>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-12 sm:gap-20">
            <div>
              <h4 className="font-black text-navy mb-6 text-sm uppercase tracking-widest">Produto</h4>
              <ul className="space-y-4 text-sm font-bold text-navy/50">
                <li><a className="hover:text-primary transition-colors" href="#funcionalidades">Funcionalidades</a></li>
                <li><a className="hover:text-primary transition-colors" href="#contato">Preços</a></li>
                <li><a className="hover:text-primary transition-colors" href="#agendamento">Agendamento</a></li>
                <li><a className="hover:text-primary transition-colors" href="#depoimentos">Depoimentos</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-black text-navy mb-6 text-sm uppercase tracking-widest">Empresa</h4>
              <ul className="space-y-4 text-sm font-bold text-navy/50">
                <li><a className="hover:text-primary transition-colors" href="#home">Sobre Nós</a></li>
                <li><a className="hover:text-primary transition-colors" href="#home">Blog</a></li>
                <li><a className="hover:text-primary transition-colors" href="#home">Carreiras</a></li>
                <li><a className="hover:text-primary transition-colors" href="#contato">Contato</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-black text-navy mb-6 text-sm uppercase tracking-widest">Legal</h4>
              <ul className="space-y-4 text-sm font-bold text-navy/50">
                <li><a className="hover:text-primary transition-colors" href="#">Privacidade</a></li>
                <li><a className="hover:text-primary transition-colors" href="#">Termos de Uso</a></li>
                <li><a className="hover:text-primary transition-colors" href="#">Segurança</a></li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="border-t border-[#e7f1f4] pt-10 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-navy/30 text-[10px] font-black uppercase tracking-widest">
            © 2024 GST - Guardia Soluções em Tecnologia. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-8">
            <div className="flex gap-4">
              <span className="material-symbols-outlined text-gray-300 hover:text-navy cursor-pointer transition-colors !text-2xl">rocket</span>
              <span className="material-symbols-outlined text-gray-300 hover:text-navy cursor-pointer transition-colors !text-2xl">mail</span>
            </div>
            <div className="h-6 w-px bg-gray-200"></div>
            <div className="flex items-center gap-3 text-xs text-green-600 font-black bg-green-50 px-4 py-2 rounded-xl border border-green-100">
              <span className="material-symbols-outlined !text-base">lock</span>
              SITE SEGURO
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
