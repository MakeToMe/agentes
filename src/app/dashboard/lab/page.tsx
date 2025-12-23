export default function LabPage() {
    return (
        <div className="space-y-4">
            <h1 className="text-3xl font-black text-navy">Laboratório</h1>
            <p className="text-gray-500">Teste e refine seus agentes em tempo real.</p>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center">
                <span className="material-symbols-outlined text-4xl text-primary mb-4 block">science</span>
                <h3 className="text-xl font-bold text-navy">Ambiente de Teste</h3>
                <p className="text-gray-400 mt-2">
                    Selecione um agente e inicie uma conversa simulada aqui.
                </p>
            </div>
        </div>
    );
}
