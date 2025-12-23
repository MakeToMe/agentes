export default function WhatsAppPage() {
    return (
        <div className="space-y-4">
            <h1 className="text-3xl font-black text-navy">WhatsApp</h1>
            <p className="text-gray-500">Conecte seus números e gerencie conversas.</p>

            <div className="bg-white p-12 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center justify-center text-center">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-6">
                    <span className="material-symbols-outlined text-4xl">chat</span>
                </div>
                <h3 className="text-xl font-bold text-navy">Nenhum número conectado</h3>
                <p className="text-gray-400 max-w-md mt-2 mb-8">
                    Escaneie o QR Code para conectar seu WhatsApp e permitir que seus agentes respondam automaticamente.
                </p>
                <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-bold transition-all">
                    Conectar Novo Número
                </button>
            </div>
        </div>
    );
}
