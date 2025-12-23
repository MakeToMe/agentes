export default function DashboardPage() {
    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div>
                <h1 className="text-3xl font-black text-navy">Dashboard</h1>
                <p className="text-gray-500">Bem-vindo ao seu painel de controle.</p>
            </div>

            {/* Stats Grid Placeholders */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-4">
                        <span className="material-symbols-outlined">smart_toy</span>
                    </div>
                    <h3 className="font-bold text-navy text-lg">Agentes Ativos</h3>
                    <p className="text-3xl font-black text-navy mt-2">0</p>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <div className="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center text-purple-500 mb-4">
                        <span className="material-symbols-outlined">chat</span>
                    </div>
                    <h3 className="font-bold text-navy text-lg">Conversas Hoje</h3>
                    <p className="text-3xl font-black text-navy mt-2">0</p>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <div className="w-12 h-12 bg-green-500/10 rounded-xl flex items-center justify-center text-green-500 mb-4">
                        <span className="material-symbols-outlined">schedule</span>
                    </div>
                    <h3 className="font-bold text-navy text-lg">Agendamentos</h3>
                    <p className="text-3xl font-black text-navy mt-2">0</p>
                </div>
            </div>

            {/* Empty State / CTA */}
            <div className="bg-navy rounded-3xl p-8 text-white relative overflow-hidden">
                <div className="relative z-10 max-w-xl">
                    <h2 className="text-2xl font-bold mb-4">Comece criando seu primeiro Agente</h2>
                    <p className="text-white/70 mb-8">
                        Seus agentes trabalharão 24/7 para vender e agendar. Treine sua IA agora mesmo no laboratório.
                    </p>
                    <button className="bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-xl font-bold transition-colors shadow-lg shadow-primary/25">
                        Ir para o Laboratório
                    </button>
                </div>
                {/* Decorative Pattern */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl -mr-16 -mt-16"></div>
            </div>
        </div>
    );
}
