'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const menuItems = [
    { name: 'Dashboard', icon: 'home', href: '/dashboard' },
    { name: 'WhatsApp', icon: 'chat', href: '/dashboard/whatsapp' },
    { name: 'Treinamentos', icon: 'school', href: '/dashboard/trainings' },
    { name: 'Gerenciador de Mídias', icon: 'folder_open', href: '/dashboard/media' },
    { name: 'Laboratório', icon: 'science', href: '/dashboard/lab' },
];

export default function Sidebar() {
    const [isCollapsed, setIsCollapsed] = useState(false);
    const pathname = usePathname();

    return (
        <aside
            className={`${isCollapsed ? 'w-20' : 'w-72'} bg-navy text-white transition-all duration-300 ease-in-out flex flex-col h-screen fixed left-0 top-0 border-r border-white/5 z-50`}
        >
            {/* Header / Toggle */}
            <div className="h-20 flex items-center justify-between px-6 border-b border-white/10">
                <div className={`font-black text-xl tracking-tighter ${isCollapsed ? 'hidden' : 'block'}`}>
                    <span className="text-primary">GST</span> Agentes
                </div>
                <button
                    onClick={() => setIsCollapsed(!isCollapsed)}
                    className="p-2 rounded-lg hover:bg-white/5 transition-colors text-gray-400 hover:text-white"
                >
                    <span className="material-symbols-outlined text-[20px]">
                        {isCollapsed ? 'menu' : 'menu_open'}
                    </span>
                </button>
            </div>

            {/* Navigation */}
            <nav className="flex-1 py-6 px-3 space-y-2 overflow-y-auto">
                {menuItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-all group relative
                                ${isActive
                                    ? 'bg-primary text-white shadow-lg shadow-primary/20'
                                    : 'text-gray-400 hover:bg-white/5 hover:text-white'
                                }`}
                        >
                            <span className={`material-symbols-outlined text-[24px] ${isActive ? 'text-white' : 'text-gray-400 group-hover:text-white'} transition-colors`}>
                                {item.icon}
                            </span>

                            {!isCollapsed && (
                                <span className="font-medium whitespace-nowrap">{item.name}</span>
                            )}

                            {/* Tooltip for collapsed state */}
                            {isCollapsed && (
                                <div className="absolute left-16 bg-navy-light text-white text-xs px-2 py-1 rounded shadow-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap border border-white/10 z-50">
                                    {item.name}
                                </div>
                            )}
                        </Link>
                    )
                })}
            </nav>

            {/* Profile Section */}
            <div className="p-4 border-t border-white/10">
                <div className={`bg-white/5 rounded-xl p-3 flex items-center gap-3 ${isCollapsed ? 'justify-center' : ''} mb-3`}>
                    <div className="relative w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-purple-500 p-[2px] shrink-0">
                        <div className="w-full h-full rounded-full bg-navy overflow-hidden flex items-center justify-center">
                            <span className="font-bold text-xs">US</span>
                        </div>
                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-navy"></div>
                    </div>

                    {!isCollapsed && (
                        <div className="flex-1 min-w-0">
                            <h4 className="font-bold text-sm truncate">Usuário Teste</h4>
                            <div className="flex items-center gap-2">
                                <Link
                                    href="/dashboard/profile"
                                    className="text-xs text-gray-400 hover:text-primary transition-colors flex items-center gap-1"
                                >
                                    Editar Perfil
                                    <span className="material-symbols-outlined text-[10px]">edit</span>
                                </Link>
                            </div>
                        </div>
                    )}
                </div>

                <div className="grid grid-cols-1">
                    <button
                        onClick={async () => {
                            try {
                                await fetch('/api/auth/logout', { method: 'POST' });
                                window.location.href = '/';
                            } catch (e) {
                                console.error('Logout error:', e);
                            }
                        }}
                        className={`flex items-center justify-center gap-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-xs font-bold py-2 transition-colors text-red-500 w-full ${isCollapsed ? 'p-2' : ''}`}
                        title="Sair do Sistema"
                    >
                        <span className="material-symbols-outlined text-[16px]">logout</span>
                        {!isCollapsed && <span>Sair</span>}
                    </button>
                </div>
            </div>
        </aside>
    );
}
