'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
    LayoutDashboard,
    Calendar,
    Users,
    UserCog,
    DoorOpen,
    FileBarChart,
    Settings,
    Star
} from 'lucide-react'

const menuItems = [
    { href: '/', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/atendimentos', label: 'Atendimentos', icon: Calendar },
    { href: '/pacientes', label: 'Pacientes', icon: Users },
    { href: '/terapeutas', label: 'Terapeutas', icon: UserCog },
    { href: '/salas', label: 'Salas', icon: DoorOpen },
    { href: '/relatorios', label: 'Relatórios', icon: FileBarChart },
    { href: '/configuracoes', label: 'Configurações', icon: Settings },
]

export function Sidebar() {
    const pathname = usePathname()

    return (
        <aside className="w-64 min-h-screen bg-[#1e3a5f] text-white flex flex-col">
            {/* Logo */}
            <div className="p-6 flex items-center gap-2">
                <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" />
                <span className="text-xl font-bold">ABA Clinic</span>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-4">
                <ul className="space-y-1">
                    {menuItems.map((item) => {
                        const isActive = pathname === item.href
                        const Icon = item.icon
                        return (
                            <li key={item.href}>
                                <Link
                                    href={item.href}
                                    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive
                                        ? 'bg-orange-500 text-white'
                                        : 'text-gray-300 hover:bg-white/10'
                                        }`}
                                >
                                    <Icon className="w-5 h-5" />
                                    <span>{item.label}</span>
                                </Link>
                            </li>
                        )
                    })}
                </ul>
            </nav>
        </aside>
    )
}
