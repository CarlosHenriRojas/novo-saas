'use client'

import { useState } from 'react'
import { Plus, List, Calendar, Home, Building2 } from 'lucide-react'
import { PageHeader } from '@/components/PageHeader'
import { DataTable } from '@/components/DataTable'
import { WeekCalendar } from '@/components/WeekCalendar'

type LocationType = 'casa' | 'clinica'
type ViewType = 'listagem' | 'calendario'

interface Appointment {
    id: number
    patient: string
    therapist: string
    time: string
    date: string
    address?: string
    room?: string
    status: 'agendado' | 'concluido' | 'cancelado'
    location: LocationType
    dayOfWeek?: number
}

// Dados de exemplo
const sampleAppointments: Appointment[] = [
    // Atendimentos em Casa
    { id: 1, patient: 'Maria Silva', therapist: 'João Costa', time: '08:00 - 10:00', date: '31/12/2024', address: 'Rua das Flores, 123 - Centro', status: 'agendado', location: 'casa' },
    { id: 2, patient: 'Pedro Alves', therapist: 'Ana Lima', time: '10:00 - 12:00', date: '31/12/2024', address: 'Av. Brasil, 456 - Jardim', status: 'agendado', location: 'casa' },
    { id: 3, patient: 'Julia Mendes', therapist: 'Carla Dias', time: '14:00 - 16:00', date: '31/12/2024', address: 'Rua São Paulo, 789 - Vila Nova', status: 'concluido', location: 'casa' },
    { id: 4, patient: 'Roberto Lima', therapist: 'Paulo Santos', time: '08:00 - 10:00', date: '30/12/2024', address: 'Rua Paraná, 321 - Centro', status: 'concluido', location: 'casa' },
    { id: 5, patient: 'Amanda Rocha', therapist: 'João Costa', time: '16:00 - 18:00', date: '30/12/2024', address: 'Av. Paulista, 1000 - Bela Vista', status: 'cancelado', location: 'casa' },

    // Atendimentos em Clínica
    { id: 6, patient: 'Carlos Souza', therapist: 'Ana Lima', time: '08:00 - 10:00', date: '31/12/2024', room: 'Sala 1', status: 'agendado', location: 'clinica', dayOfWeek: 2 },
    { id: 7, patient: 'Beatriz Oliveira', therapist: 'Paulo Santos', time: '10:00 - 12:00', date: '31/12/2024', room: 'Sala 2', status: 'agendado', location: 'clinica', dayOfWeek: 2 },
    { id: 8, patient: 'Lucas Ferreira', therapist: 'Carla Dias', time: '14:00 - 16:00', date: '31/12/2024', room: 'Sala 3', status: 'concluido', location: 'clinica', dayOfWeek: 2 },
    { id: 9, patient: 'Sofia Santos', therapist: 'João Costa', time: '09:00 - 11:00', date: '30/12/2024', room: 'Sala 1', status: 'concluido', location: 'clinica', dayOfWeek: 1 },
    { id: 10, patient: 'Gabriel Costa', therapist: 'Ana Lima', time: '11:00 - 13:00', date: '30/12/2024', room: 'Sala 2', status: 'concluido', location: 'clinica', dayOfWeek: 1 },
]

// Dados para o calendário (apenas clínica)
const calendarAppointments = sampleAppointments
    .filter(a => a.location === 'clinica')
    .map(a => ({
        id: a.id,
        room: a.room || '',
        patient: a.patient,
        therapist: a.therapist,
        status: a.status,
        time: a.time.split(' - ')[0],
        dayOfWeek: a.dayOfWeek || 1
    }))

function getMonday(date: Date): Date {
    const d = new Date(date)
    const day = d.getDay()
    const diff = d.getDate() - day + (day === 0 ? -6 : 1)
    d.setDate(diff)
    d.setHours(0, 0, 0, 0)
    return d
}

export default function AtendimentosPage() {
    const [locationType, setLocationType] = useState<LocationType>('clinica')
    const [viewType, setViewType] = useState<ViewType>('listagem')
    const [weekStart, setWeekStart] = useState(() => getMonday(new Date()))

    const handleNewAppointment = () => {
        alert('Abrir modal de novo atendimento')
    }

    const filteredAppointments = sampleAppointments.filter(a => a.location === locationType)

    const columns = locationType === 'casa'
        ? [
            { key: 'patient', label: 'Paciente', render: (a: Appointment) => <span className="font-medium text-gray-900">{a.patient}</span> },
            { key: 'therapist', label: 'Terapeuta' },
            { key: 'date', label: 'Data' },
            { key: 'time', label: 'Horário', render: (a: Appointment) => <span className="text-blue-600">{a.time}</span> },
            { key: 'address', label: 'Endereço', render: (a: Appointment) => <span className="text-gray-600 text-sm">{a.address}</span> },
            {
                key: 'status',
                label: 'Status',
                render: (a: Appointment) => (
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded ${a.status === 'agendado' ? 'bg-blue-100 text-blue-700' :
                            a.status === 'concluido' ? 'bg-green-100 text-green-700' :
                                'bg-red-100 text-red-700'
                        }`}>
                        {a.status === 'agendado' ? 'Agendado' : a.status === 'concluido' ? 'Concluído' : 'Cancelado'}
                    </span>
                )
            }
        ]
        : [
            { key: 'patient', label: 'Paciente', render: (a: Appointment) => <span className="font-medium text-gray-900">{a.patient}</span> },
            { key: 'therapist', label: 'Terapeuta' },
            { key: 'date', label: 'Data' },
            { key: 'time', label: 'Horário', render: (a: Appointment) => <span className="text-blue-600">{a.time}</span> },
            { key: 'room', label: 'Sala', render: (a: Appointment) => <span className="text-blue-600">{a.room}</span> },
            {
                key: 'status',
                label: 'Status',
                render: (a: Appointment) => (
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded ${a.status === 'agendado' ? 'bg-blue-100 text-blue-700' :
                            a.status === 'concluido' ? 'bg-green-100 text-green-700' :
                                'bg-red-100 text-red-700'
                        }`}>
                        {a.status === 'agendado' ? 'Agendado' : a.status === 'concluido' ? 'Concluído' : 'Cancelado'}
                    </span>
                )
            }
        ]

    const filterOptions = [
        { value: 'agendado', label: 'Agendado' },
        { value: 'concluido', label: 'Concluído' },
        { value: 'cancelado', label: 'Cancelado' }
    ]

    return (
        <div className="space-y-6">
            <PageHeader
                title="Atendimentos"
                actionLabel="Novo Atendimento"
                actionIcon={<Plus className="w-4 h-4" />}
                onAction={handleNewAppointment}
            />

            {/* Abas de Localização: Em Casa | Em Clínica */}
            <div className="flex gap-2 border-b border-gray-200">
                <button
                    onClick={() => { setLocationType('clinica'); setViewType('listagem') }}
                    className={`flex items-center gap-2 px-4 py-3 font-medium transition-colors border-b-2 -mb-px ${locationType === 'clinica'
                            ? 'border-blue-500 text-blue-600'
                            : 'border-transparent text-gray-500 hover:text-gray-700'
                        }`}
                >
                    <Building2 className="w-4 h-4" />
                    Em Clínica
                </button>
                <button
                    onClick={() => { setLocationType('casa'); setViewType('listagem') }}
                    className={`flex items-center gap-2 px-4 py-3 font-medium transition-colors border-b-2 -mb-px ${locationType === 'casa'
                            ? 'border-blue-500 text-blue-600'
                            : 'border-transparent text-gray-500 hover:text-gray-700'
                        }`}
                >
                    <Home className="w-4 h-4" />
                    Em Casa
                </button>
            </div>

            {/* Abas de Visualização: Listagem | Calendário (apenas para Clínica) */}
            {locationType === 'clinica' && (
                <div className="flex gap-2">
                    <button
                        onClick={() => setViewType('listagem')}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${viewType === 'listagem'
                                ? 'bg-blue-500 text-white'
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                            }`}
                    >
                        <List className="w-4 h-4" />
                        Listagem
                    </button>
                    <button
                        onClick={() => setViewType('calendario')}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${viewType === 'calendario'
                                ? 'bg-blue-500 text-white'
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                            }`}
                    >
                        <Calendar className="w-4 h-4" />
                        Calendário
                    </button>
                </div>
            )}

            {/* Conteúdo */}
            {viewType === 'listagem' ? (
                <DataTable
                    data={filteredAppointments}
                    columns={columns}
                    searchPlaceholder="Buscar por paciente ou terapeuta..."
                    filterOptions={filterOptions}
                    filterLabel="Todos os status"
                    totalLabel="atendimentos"
                />
            ) : (
                <WeekCalendar
                    appointments={calendarAppointments}
                    weekStart={weekStart}
                    onWeekChange={setWeekStart}
                />
            )}
        </div>
    )
}
