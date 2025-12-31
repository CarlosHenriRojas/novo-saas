'use client'

import { useState } from 'react'
import { Plus } from 'lucide-react'
import { PageHeader } from '@/components/PageHeader'
import { WeekCalendar } from '@/components/WeekCalendar'

// Exemplo de dados de atendimentos
const sampleAppointments = [
    { id: 1, room: 'Sala 1', patient: 'Maria Silva', therapist: 'João Costa', status: 'agendado' as const, time: '08:00', dayOfWeek: 1 },
    { id: 2, room: 'Sala 2', patient: 'Carlos Souza', therapist: 'Ana Lima', status: 'agendado' as const, time: '09:00', dayOfWeek: 1 },
    { id: 3, room: 'Sala 1', patient: 'Maria Silva', therapist: 'João Costa', status: 'agendado' as const, time: '08:00', dayOfWeek: 2 },
    { id: 4, room: 'Sala 2', patient: 'Carlos Souza', therapist: 'Ana Lima', status: 'agendado' as const, time: '09:00', dayOfWeek: 2 },
    { id: 5, room: 'Sala 1', patient: 'Maria Silva', therapist: 'João Costa', status: 'agendado' as const, time: '08:00', dayOfWeek: 3 },
    { id: 6, room: 'Sala 3', patient: 'Roberto Lima', therapist: 'Carla Dias', status: 'concluido' as const, time: '12:00', dayOfWeek: 3 },
    { id: 7, room: 'Sala 1', patient: 'Pedro Alves', therapist: 'João Costa', status: 'agendado' as const, time: '14:00', dayOfWeek: 1 },
    { id: 8, room: 'Sala 1', patient: 'Pedro Alves', therapist: 'João Costa', status: 'agendado' as const, time: '14:00', dayOfWeek: 2 },
    { id: 9, room: 'Sala 1', patient: 'Pedro Alves', therapist: 'João Costa', status: 'agendado' as const, time: '14:00', dayOfWeek: 3 },
    { id: 10, room: 'Sala 1', patient: 'Pedro Alves', therapist: 'João Costa', status: 'agendado' as const, time: '14:00', dayOfWeek: 4 },
    { id: 11, room: 'Sala 1', patient: 'Pedro Alves', therapist: 'João Costa', status: 'agendado' as const, time: '14:00', dayOfWeek: 5 },
    { id: 12, room: 'Sala 4', patient: 'Amanda Rocha', therapist: 'Paulo Santos', status: 'agendado' as const, time: '16:00', dayOfWeek: 2 },
    { id: 13, room: 'Sala 4', patient: 'Amanda Rocha', therapist: 'Paulo Santos', status: 'agendado' as const, time: '16:00', dayOfWeek: 4 },
    { id: 14, room: 'Sala 2', patient: 'Carlos Souza', therapist: 'Ana Lima', status: 'agendado' as const, time: '09:00', dayOfWeek: 4 },
    { id: 15, room: 'Sala 2', patient: 'Carlos Souza', therapist: 'Ana Lima', status: 'agendado' as const, time: '09:00', dayOfWeek: 5 },
    { id: 16, room: 'Sala 1', patient: 'Maria Silva', therapist: 'João Costa', status: 'concluido' as const, time: '08:00', dayOfWeek: 5 },
]

function getMonday(date: Date): Date {
    const d = new Date(date)
    const day = d.getDay()
    const diff = d.getDate() - day + (day === 0 ? -6 : 1) // adjust when day is sunday
    d.setDate(diff)
    d.setHours(0, 0, 0, 0)
    return d
}

export default function AgendaPage() {
    const [weekStart, setWeekStart] = useState(() => getMonday(new Date()))

    const handleNewAppointment = () => {
        // TODO: Implementar modal de novo atendimento
        alert('Abrir modal de novo atendimento')
    }

    return (
        <div className="space-y-6">
            <PageHeader
                title="Agenda"
                actionLabel="Novo Atendimento"
                actionIcon={<Plus className="w-4 h-4" />}
                onAction={handleNewAppointment}
            />

            <WeekCalendar
                appointments={sampleAppointments}
                weekStart={weekStart}
                onWeekChange={setWeekStart}
            />
        </div>
    )
}
