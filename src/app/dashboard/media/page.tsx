export default function MediaPage() {
    return (
        <div className="space-y-4">
            <h1 className="text-3xl font-black text-navy">Gerenciador de Mídias</h1>
            <p className="text-gray-500">Arquivos de áudio, imagem e documentos dos agentes.</p>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 min-h-[400px] flex items-center justify-center">
                <p className="text-gray-400">Nenhum arquivo encontrado.</p>
            </div>
        </div>
    );
}
