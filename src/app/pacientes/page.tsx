'use client'

import { Plus } from 'lucide-react'
import { PageHeader } from '@/components/PageHeader'
import { DataTable } from '@/components/DataTable'

interface Patient {
    id: number
    name: string
    age: string
    responsible: string
    contact: string
    currentAT: string
    lastAppointment: string
    status: 'ativo' | 'inativo'
}

const samplePatients: Patient[] = [
    { id: 1, name: 'Maria Silva', age: '6 anos', responsible: 'Ana Silva', contact: '(11) 98765-4321', currentAT: 'João Costa', lastAppointment: 'Hoje, 08:00', status: 'ativo' },
    { id: 2, name: 'Carlos Souza', age: '8 anos', responsible: 'Roberto Souza', contact: '(11) 91234-5678', currentAT: 'Ana Lima', lastAppointment: 'Hoje, 10:00', status: 'ativo' },
    { id: 3, name: 'Pedro Alves', age: '5 anos', responsible: 'Marina Alves', contact: '(11) 98876-5432', currentAT: 'João Costa', lastAppointment: 'Ontem, 14:00', status: 'ativo' },
    { id: 4, name: 'Julia Mendes', age: '7 anos', responsible: 'Carlos Mendes', contact: '(11) 98888-7777', currentAT: 'Ana Lima', lastAppointment: '15/12/2024', status: 'ativo' },
    { id: 5, name: 'Roberto Lima', age: '9 anos', responsible: 'Fernanda Lima', contact: '(11) 97777-6666', currentAT: 'Carla Dias', lastAppointment: '14/12/2024', status: 'ativo' },
    { id: 6, name: 'Amanda Rocha', age: '6 anos', responsible: 'Patrícia Rocha', contact: '(11) 96666-5555', currentAT: 'Paulo Santos', lastAppointment: '10/12/2024', status: 'inativo' },
]

const columns = [
    { key: 'name', label: 'Nome', render: (p: Patient) => <span className="font-medium text-gray-900">{p.name}</span> },
    { key: 'age', label: 'Idade' },
    { key: 'responsible', label: 'Responsável', render: (p: Patient) => <span className="text-blue-600">{p.responsible}</span> },
    { key: 'contact', label: 'Contato', render: (p: Patient) => <span className="text-blue-600">{p.contact}</span> },
    { key: 'currentAT', label: 'AT Atual', render: (p: Patient) => <span className="text-blue-600">{p.currentAT}</span> },
    { key: 'lastAppointment', label: 'Último Atendimento' },
    {
        key: 'status',
        label: 'Status',
        render: (p: Patient) => (
            <span className={`inline-flex px-2 py-1 text-xs font-medium rounded ${p.status === 'ativo' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                }`}>
                {p.status === 'ativo' ? 'Ativo' : 'Inativo'}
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

export default function PacientesPage() {
    const handleNewPatient = () => {
        // TODO: Implementar modal de novo paciente
        alert('Abrir modal de nova criança')
    }

    return (
        <div className="space-y-6">
            <PageHeader
                title="Pacientes"
                actionLabel="Nova Criança"
                actionIcon={<Plus className="w-4 h-4" />}
                onAction={handleNewPatient}
            />

            <DataTable
                data={samplePatients}
                columns={columns}
                searchPlaceholder="Buscar por nome, CPF ou responsável..."
                filterOptions={filterOptions}
                filterLabel="Todos os status"
                totalLabel="pacientes"
            />
        </div>
    )
}
