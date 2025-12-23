export default function ProfilePage() {
    return (
        <div className="max-w-2xl">
            <h1 className="text-3xl font-black text-navy mb-2">Editar Perfil</h1>
            <p className="text-gray-500 mb-8">Gerencie suas informações pessoais.</p>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 space-y-6">
                <div className="flex items-center gap-6">
                    <div className="w-20 h-20 rounded-full bg-navy flex items-center justify-center text-white font-bold text-2xl">
                        US
                    </div>
                    <button className="text-sm font-bold text-primary hover:underline">
                        Alterar Foto
                    </button>
                </div>

                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-bold text-navy mb-1">Nome Completo</label>
                        <input
                            type="text"
                            defaultValue="Usuário Teste"
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 text-navy font-medium"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-navy mb-1">Email</label>
                        <input
                            type="email"
                            defaultValue="usuario@teste.com"
                            disabled
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl text-gray-400 cursor-not-allowed font-medium"
                        />
                    </div>
                </div>

                <div className="pt-4 flex justify-end">
                    <button className="bg-primary hover:bg-primary-dark text-white px-8 py-3 rounded-xl font-bold transition-all shadow-lg shadow-primary/20">
                        Salvar Alterações
                    </button>
                </div>
            </div>
        </div>
    );
}
