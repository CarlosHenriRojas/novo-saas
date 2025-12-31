import { DoorOpen } from 'lucide-react'

interface Room {
    id: number
    name: string
    status: 'ocupada' | 'livre'
    currentAppointment?: string
    currentTime?: string
    nextAppointment?: string
}

interface RoomTableProps {
    rooms: Room[]
    currentTime: string
}

export function RoomTable({ rooms, currentTime }: RoomTableProps) {
    return (
        <div className="bg-white rounded-lg border border-gray-200">
            <div className="p-4 border-b border-gray-200">
                <div className="flex items-center gap-2">
                    <DoorOpen className="w-5 h-5 text-gray-600" />
                    <h2 className="text-lg font-semibold text-gray-900">Salas Agora ({currentTime})</h2>
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead>
                        <tr className="border-b border-gray-200">
                            <th className="text-left px-6 py-3 text-sm font-medium text-gray-500">Sala</th>
                            <th className="text-left px-6 py-3 text-sm font-medium text-gray-500">Status</th>
                            <th className="text-left px-6 py-3 text-sm font-medium text-gray-500">Atendimento Atual</th>
                            <th className="text-left px-6 py-3 text-sm font-medium text-gray-500">Horário</th>
                            <th className="text-left px-6 py-3 text-sm font-medium text-gray-500">Próximo</th>
                        </tr>
                    </thead>
                    <tbody>
                        {rooms.map((room) => (
                            <tr key={room.id} className="border-b border-gray-100 last:border-0">
                                <td className="px-6 py-4 text-sm font-medium text-gray-900">{room.name}</td>
                                <td className="px-6 py-4">
                                    <span className={`inline-flex px-3 py-1 text-xs font-medium rounded-full ${room.status === 'ocupada'
                                            ? 'bg-orange-100 text-orange-700'
                                            : 'bg-green-100 text-green-700'
                                        }`}>
                                        {room.status === 'ocupada' ? 'Ocupada' : 'Livre'}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-sm text-gray-600">
                                    {room.currentAppointment || '-'}
                                </td>
                                <td className="px-6 py-4 text-sm text-blue-600">
                                    {room.currentTime || '-'}
                                </td>
                                <td className="px-6 py-4 text-sm text-gray-600">
                                    {room.nextAppointment || '-'}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
