'use client'

import { Plus, Calendar, Users } from 'lucide-react'
import Link from 'next/link'
import { PageHeader } from '@/components/PageHeader'

interface Room {
    id: number
    name: string
    capacity: number
    currentStatus: 'ocupada' | 'livre'
    currentPatient?: string
    currentTherapist?: string
}

const sampleRooms: Room[] = [
    { id: 1, name: 'Sala 1', capacity: 4, currentStatus: 'ocupada', currentPatient: 'Maria Silva', currentTherapist: 'João Costa' },
    { id: 2, name: 'Sala 2', capacity: 4, currentStatus: 'ocupada', currentPatient: 'Carlos Souza', currentTherapist: 'Ana Lima' },
    { id: 3, name: 'Sala 3', capacity: 3, currentStatus: 'livre' },
    { id: 4, name: 'Sala 4', capacity: 4, currentStatus: 'ocupada', currentPatient: 'Beatriz Oliveira', currentTherapist: 'Paulo Santos' },
]

export default function SalasPage() {
    const handleNewRoom = () => {
        alert('Abrir modal de nova sala')
    }

    return (
        <div className="space-y-6">
            <PageHeader
                title="Salas"
                actionLabel="Nova Sala"
                actionIcon={<Plus className="w-4 h-4" />}
                onAction={handleNewRoom}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {sampleRooms.map(room => (
                    <div key={room.id} className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                        <div className={`p-4 ${room.currentStatus === 'ocupada' ? 'bg-orange-500' : 'bg-green-500'} text-white`}>
                            <h3 className="text-xl font-bold">{room.name}</h3>
                            <p className="text-sm opacity-90">Capacidade: {room.capacity} pessoas</p>
                        </div>

                        <div className="p-4 space-y-3">
                            <div className="flex items-center gap-2">
                                <span className={`inline-flex px-2 py-1 text-xs font-medium rounded ${room.currentStatus === 'ocupada' ? 'bg-orange-100 text-orange-700' : 'bg-green-100 text-green-700'
                                    }`}>
                                    {room.currentStatus === 'ocupada' ? 'Ocupada' : 'Livre'}
                                </span>
                            </div>

                            {room.currentStatus === 'ocupada' && (
                                <div className="text-sm text-gray-600 space-y-1">
                                    <div className="flex items-center gap-2">
                                        <Users className="w-4 h-4 text-gray-400" />
                                        <span>{room.currentPatient}</span>
                                    </div>
                                    <div className="text-gray-500">
                                        AT: {room.currentTherapist}
                                    </div>
                                </div>
                            )}

                            <Link
                                href={`/salas/${room.id}`}
                                className="flex items-center justify-center gap-2 w-full px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
                            >
                                <Calendar className="w-4 h-4" />
                                Ver Agenda
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
