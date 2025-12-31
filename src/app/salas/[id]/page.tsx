'use client'

import { useState, use } from 'react'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { WeekCalendar } from '@/components/WeekCalendar'

const roomNames: Record<string, string> = {
    '1': 'Sala 1',
    '2': 'Sala 2',
    '3': 'Sala 3',
    '4': 'Sala 4',
}

const roomAppointments: Record<string, Array<{
    id: number
    room: string
    patient: string
    therapist: string
    status: 'agendado' | 'concluido' | 'cancelado'
    time: string
    dayOfWeek: number
}>> = {
    '1': [
        { id: 1, room: 'Sala 1', patient: 'Maria Silva', therapist: 'João Costa', status: 'agendado', time: '08:00', dayOfWeek: 1 },
        { id: 2, room: 'Sala 1', patient: 'Maria Silva', therapist: 'João Costa', status: 'agendado', time: '08:00', dayOfWeek: 2 },
        { id: 3, room: 'Sala 1', patient: 'Maria Silva', therapist: 'João Costa', status: 'agendado', time: '08:00', dayOfWeek: 3 },
        { id: 4, room: 'Sala 1', patient: 'Pedro Alves', therapist: 'João Costa', status: 'agendado', time: '14:00', dayOfWeek: 1 },
        { id: 5, room: 'Sala 1', patient: 'Pedro Alves', therapist: 'João Costa', status: 'agendado', time: '14:00', dayOfWeek: 2 },
        { id: 6, room: 'Sala 1', patient: 'Maria Silva', therapist: 'João Costa', status: 'concluido', time: '08:00', dayOfWeek: 5 },
    ],
    '2': [
        { id: 7, room: 'Sala 2', patient: 'Carlos Souza', therapist: 'Ana Lima', status: 'agendado', time: '09:00', dayOfWeek: 1 },
        { id: 8, room: 'Sala 2', patient: 'Carlos Souza', therapist: 'Ana Lima', status: 'agendado', time: '09:00', dayOfWeek: 2 },
        { id: 9, room: 'Sala 2', patient: 'Carlos Souza', therapist: 'Ana Lima', status: 'agendado', time: '09:00', dayOfWeek: 4 },
    ],
    '3': [
        { id: 10, room: 'Sala 3', patient: 'Roberto Lima', therapist: 'Carla Dias', status: 'concluido', time: '12:00', dayOfWeek: 3 },
    ],
    '4': [
        { id: 11, room: 'Sala 4', patient: 'Amanda Rocha', therapist: 'Paulo Santos', status: 'agendado', time: '16:00', dayOfWeek: 2 },
        { id: 12, room: 'Sala 4', patient: 'Amanda Rocha', therapist: 'Paulo Santos', status: 'agendado', time: '16:00', dayOfWeek: 4 },
    ],
}

function getMonday(date: Date): Date {
    const d = new Date(date)
    const day = d.getDay()
    const diff = d.getDate() - day + (day === 0 ? -6 : 1)
    d.setDate(diff)
    d.setHours(0, 0, 0, 0)
    return d
}

export default function SalaAgendaPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params)
    const [weekStart, setWeekStart] = useState(() => getMonday(new Date()))

    const roomName = roomNames[id] || `Sala ${id}`
    const appointments = roomAppointments[id] || []

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-4">
                <Link
                    href="/salas"
                    className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
                >
                    <ArrowLeft className="w-5 h-5" />
                    Voltar
                </Link>
                <h1 className="text-3xl font-bold text-gray-900">Agenda - {roomName}</h1>
            </div>

            <WeekCalendar
                appointments={appointments}
                weekStart={weekStart}
                onWeekChange={setWeekStart}
            />
        </div>
    )
}
