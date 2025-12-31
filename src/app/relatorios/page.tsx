'use client'

import { FileText, Eye, Download } from 'lucide-react'
import { PageHeader } from '@/components/PageHeader'
import { DataTable } from '@/components/DataTable'

interface Report {
    id: number
    dateTime: string
    patient: string
    therapist: string
    room: string
    status: 'pendente' | 'preenchido'
}

const sampleReports: Report[] = [
    { id: 1, dateTime: '17/12/2024 10:00', patient: 'Maria Silva', therapist: 'João Costa', room: 'Sala 1', status: 'preenchido' },
    { id: 2, dateTime: '17/12/2024 09:00', patient: 'Carlos Souza', therapist: 'Ana Lima', room: 'Sala 2', status: 'preenchido' },
    { id: 3, dateTime: '17/12/2024 08:00', patient: 'Pedro Alves', therapist: 'João Costa', room: 'Sala 1', status: 'pendente' },
    { id: 4, dateTime: '16/12/2024 16:00', patient: 'Amanda Rocha', therapist: 'Paulo Santos', room: 'Sala 4', status: 'preenchido' },
    { id: 5, dateTime: '16/12/2024 14:00', patient: 'Julia Mendes', therapist: 'Ana Lima', room: 'Sala 2', status: 'preenchido' },
    { id: 6, dateTime: '16/12/2024 12:00', patient: 'Roberto Lima', therapist: 'Carla Dias', room: 'Sala 3', status: 'pendente' },
    { id: 7, dateTime: '16/12/2024 10:00', patient: 'Maria Silva', therapist: 'João Costa', room: 'Sala 1', status: 'preenchido' },
    { id: 8, dateTime: '15/12/2024 14:00', patient: 'Pedro Alves', therapist: 'João Costa', room: 'Sala 1', status: 'preenchido' },
    { id: 9, dateTime: '15/12/2024 10:00', patient: 'Carlos Souza', therapist: 'Ana Lima', room: 'Sala 2', status: 'preenchido' },
    { id: 10, dateTime: '14/12/2024 16:00', patient: 'Amanda Rocha', therapist: 'Paulo Santos', room: 'Sala 4', status: 'preenchido' },
]

const columns = [
    {
        key: 'dateTime',
        label: 'Data/Hora',
        render: (r: Report) => <span className="text-blue-600 font-medium">{r.dateTime}</span>
    },
    { key: 'patient', label: 'Paciente', render: (r: Report) => <span className="font-medium text-gray-900">{r.patient}</span> },
    { key: 'therapist', label: 'Terapeuta' },
    { key: 'room', label: 'Sala', render: (r: Report) => <span className="text-blue-600">{r.room}</span> },
    {
        key: 'status',
        label: 'Status',
        render: (r: Report) => (
            <span className={`inline-flex px-2 py-1 text-xs font-medium rounded ${r.status === 'preenchido' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                }`}>
                {r.status === 'preenchido' ? 'Preenchido' : 'Pendente'}
            </span>
        )
    },
    {
        key: 'actions',
        label: 'Ações',
        render: (r: Report) => (
            <div className="flex gap-2">
                <button className="p-2 text-blue-500 hover:bg-blue-50 rounded transition-colors" title="Visualizar">
                    <Eye className="w-4 h-4" />
                </button>
                {r.status === 'preenchido' && (
                    <button className="p-2 text-green-500 hover:bg-green-50 rounded transition-colors" title="Download PDF">
                        <Download className="w-4 h-4" />
                    </button>
                )}
            </div>
        )
    }
]

const filterOptions = [
    { value: 'preenchido', label: 'Preenchido' },
    { value: 'pendente', label: 'Pendente' }
]

export default function RelatoriosPage() {
    return (
        <div className="space-y-6">
            <PageHeader
                title="Relatórios"
                actionLabel=""
                actionIcon={<FileText className="w-4 h-4" />}
            />

            <DataTable
                data={sampleReports}
                columns={columns}
                searchPlaceholder="Buscar por paciente, terapeuta ou data..."
                filterOptions={filterOptions}
                filterLabel="Todos os status"
                totalLabel="relatórios"
            />
        </div>
    )
}
