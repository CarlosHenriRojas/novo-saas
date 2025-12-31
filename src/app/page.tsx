import { StatCard } from '@/components/StatCard'
import { RoomTable } from '@/components/RoomTable'
import { AlertsSection } from '@/components/AlertsSection'
import { NextAppointmentsTable } from '@/components/NextAppointmentsTable'

// Dados de exemplo para o dashboard
const rooms = [
  {
    id: 1,
    name: 'Sala 1',
    status: 'ocupada' as const,
    currentAppointment: 'Maria Silva (João Costa - AT)',
    currentTime: '08:00 - 12:00',
    nextAppointment: '13:00 - Pedro'
  },
  {
    id: 2,
    name: 'Sala 2',
    status: 'ocupada' as const,
    currentAppointment: 'Carlos Souza (Ana Lima - AT)',
    currentTime: '09:00 - 11:00',
    nextAppointment: '11:00 - Julia'
  },
  {
    id: 3,
    name: 'Sala 3',
    status: 'livre' as const,
    currentAppointment: undefined,
    currentTime: undefined,
    nextAppointment: '11:00 - Roberto'
  },
  {
    id: 4,
    name: 'Sala 4',
    status: 'ocupada' as const,
    currentAppointment: 'Beatriz Oliveira (Paulo Santos - AT)',
    currentTime: '08:00 - 10:00',
    nextAppointment: '14:00 - Amanda'
  }
]

const alerts = [
  { id: 1, message: '2 atendimentos sem relatório preenchido (ontem)' },
  { id: 2, message: 'AT João Costa com 40h esta semana (limite semanal)', highlight: 'João Costa' },
  { id: 3, message: '3 pacientes sem atendimento agendado para próxima semana' }
]

const nextAppointments = [
  { id: 1, time: '11:00 - 13:00', room: 'Sala 2', patient: 'Julia Mendes', therapist: 'Ana Lima', status: 'agendado' as const },
  { id: 2, time: '13:00 - 15:00', room: 'Sala 1', patient: 'Pedro Alves', therapist: 'João Costa', status: 'agendado' as const },
  { id: 3, time: '14:00 - 16:00', room: 'Sala 4', patient: 'Amanda Rocha', therapist: 'Paulo Santos', status: 'agendado' as const }
]

function getCurrentDate() {
  const options: Intl.DateTimeFormatOptions = {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }
  return new Date().toLocaleDateString('pt-BR', options)
}

export default function DashboardPage() {
  const currentDate = getCurrentDate()

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 capitalize">{currentDate}</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Atendimentos Hoje"
          value={12}
          subtitle="+3 em relação a ontem"
          subtitleColor="green"
        />
        <StatCard
          title="Em Andamento"
          value={3}
          subtitle="Agora às 10:30"
          subtitleColor="gray"
        />
        <StatCard
          title="Concluídos"
          value={5}
          subtitle="7 pendentes"
          subtitleColor="blue"
        />
        <StatCard
          title="Salas Disponíveis"
          value="1/4"
          subtitle="Sala 3 livre"
          subtitleColor="gray"
        />
      </div>

      {/* Rooms Table */}
      <RoomTable rooms={rooms} currentTime="10:30" />

      {/* Alerts Section */}
      <AlertsSection alerts={alerts} />

      {/* Next Appointments Table */}
      <NextAppointmentsTable appointments={nextAppointments} />
    </div>
  )
}
