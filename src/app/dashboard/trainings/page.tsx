export default function TrainingsPage() {
    return (
        <div className="space-y-4">
            <h1 className="text-3xl font-black text-navy">Treinamentos</h1>
            <p className="text-gray-500">Base de conhecimento dos seus agentes.</p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                {/* Add New Card */}
                <button className="h-64 border-2 border-dashed border-gray-200 rounded-2xl flex flex-col items-center justify-center text-gray-400 hover:border-primary hover:text-primary hover:bg-primary/5 transition-all group">
                    <span className="material-symbols-outlined text-4xl mb-2 group-hover:scale-110 transition-transform">add_circle</span>
                    <span className="font-bold">Novo Treinamento</span>
                </button>
            </div>
        </div>
    );
}
