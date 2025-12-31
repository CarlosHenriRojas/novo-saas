import { Calendar } from 'lucide-react'

interface Appointment {
    id: number
    time: string
    room: string
    patient: string
    therapist: string
    status: 'agendado' | 'confirmado' | 'concluido'
}

interface NextAppointmentsTableProps {
    appointments: Appointment[]
}

export function NextAppointmentsTable({ appointments }: NextAppointmentsTableProps) {
    const statusStyles = {
        agendado: 'bg-blue-100 text-blue-700',
        confirmado: 'bg-green-100 text-green-700',
        concluido: 'bg-gray-100 text-gray-700',
    }

    const statusLabels = {
        agendado: 'Agendado',
        confirmado: 'Confirmado',
        concluido: 'Concluído',
    }

    return (
        <div className="bg-white rounded-lg border border-gray-200">
            <div className="p-4 border-b border-gray-200">
                <div className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-gray-600" />
                    <h2 className="text-lg font-semibold text-gray-900">Próximos Atendimentos</h2>
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead>
                        <tr className="border-b border-gray-200">
                            <th className="text-left px-6 py-3 text-sm font-medium text-gray-500">Horário</th>
                            <th className="text-left px-6 py-3 text-sm font-medium text-gray-500">Sala</th>
                            <th className="text-left px-6 py-3 text-sm font-medium text-gray-500">Paciente</th>
                            <th className="text-left px-6 py-3 text-sm font-medium text-gray-500">Terapeuta</th>
                            <th className="text-left px-6 py-3 text-sm font-medium text-gray-500">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {appointments.map((appointment) => (
                            <tr key={appointment.id} className="border-b border-gray-100 last:border-0">
                                <td className="px-6 py-4 text-sm text-blue-600 font-medium">
                                    {appointment.time}
                                </td>
                                <td className="px-6 py-4 text-sm text-blue-600">
                                    {appointment.room}
                                </td>
                                <td className="px-6 py-4 text-sm text-gray-600">
                                    {appointment.patient}
                                </td>
                                <td className="px-6 py-4 text-sm text-gray-600">
                                    {appointment.therapist}
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`inline-flex px-3 py-1 text-xs font-medium rounded-full ${statusStyles[appointment.status]}`}>
                                        {statusLabels[appointment.status]}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
