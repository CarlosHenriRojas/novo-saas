'use client'

import { Plus } from 'lucide-react'
import { PageHeader } from '@/components/PageHeader'
import { DataTable } from '@/components/DataTable'

interface Therapist {
    id: number
    name: string
    specialty: string
    contact: string
    weeklyHours: string
    activePatients: number
    status: 'ativo' | 'inativo'
}

const sampleTherapists: Therapist[] = [
    { id: 1, name: 'João Costa', specialty: 'ABA', contact: '(11) 99999-1111', weeklyHours: '40h', activePatients: 5, status: 'ativo' },
    { id: 2, name: 'Ana Lima', specialty: 'ABA', contact: '(11) 99999-2222', weeklyHours: '32h', activePatients: 4, status: 'ativo' },
    { id: 3, name: 'Carla Dias', specialty: 'ABA', contact: '(11) 99999-3333', weeklyHours: '24h', activePatients: 3, status: 'ativo' },
    { id: 4, name: 'Paulo Santos', specialty: 'ABA', contact: '(11) 99999-4444', weeklyHours: '40h', activePatients: 4, status: 'ativo' },
    { id: 5, name: 'Roberto Oliveira', specialty: 'ABA', contact: '(11) 99999-5555', weeklyHours: '20h', activePatients: 2, status: 'inativo' },
]

const columns = [
    { key: 'name', label: 'Nome', render: (t: Therapist) => <span className="font-medium text-gray-900">{t.name}</span> },
    { key: 'specialty', label: 'Especialidade' },
    { key: 'contact', label: 'Contato', render: (t: Therapist) => <span className="text-blue-600">{t.contact}</span> },
    { key: 'weeklyHours', label: 'Carga Horária' },
    { key: 'activePatients', label: 'Pacientes Ativos', render: (t: Therapist) => <span className="text-blue-600">{t.activePatients}</span> },
    {
        key: 'status',
        label: 'Status',
        render: (t: Therapist) => (
            <span className={`inline-flex px-2 py-1 text-xs font-medium rounded ${t.status === 'ativo' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                }`}>
                {t.status === 'ativo' ? 'Ativo' : 'Inativo'}
            </span>
        )
    },
    {
        key: 'actions',
        label: 'Ações',
        render: () => (
            <button className="px-3 py-1 text-xs border border-blue-500 text-blue-500 rounded hover:bg-blue-50 transition-colors">
                Ver Detalhes
            </button>
        )
    }
]

const filterOptions = [
    { value: 'ativo', label: 'Ativo' },
    { value: 'inativo', label: 'Inativo' }
]

export default function TerapeutasPage() {
    const handleNewTherapist = () => {
        // TODO: Implementar modal de novo terapeuta
        alert('Abrir modal de novo terapeuta')
    }

    return (
        <div className="space-y-6">
            <PageHeader
                title="Terapeutas"
                actionLabel="Novo Terapeuta"
                actionIcon={<Plus className="w-4 h-4" />}
                onAction={handleNewTherapist}
            />

            <DataTable
                data={sampleTherapists}
                columns={columns}
                searchPlaceholder="Buscar por nome ou especialidade..."
                filterOptions={filterOptions}
                filterLabel="Todos os status"
                totalLabel="terapeutas"
            />
        </div>
    )
}
