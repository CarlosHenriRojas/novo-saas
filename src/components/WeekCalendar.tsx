'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface Appointment {
    id: number
    room: string
    patient: string
    therapist: string
    status: 'agendado' | 'concluido' | 'cancelado'
    time: string // "08:00"
    dayOfWeek: number // 0-6 (domingo-sábado)
}

interface WeekCalendarProps {
    appointments: Appointment[]
    weekStart: Date
    onWeekChange: (newWeekStart: Date) => void
    onAppointmentClick?: (appointment: Appointment) => void
}

const HOURS = ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00']
const DAYS = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta']

function formatWeekTitle(weekStart: Date): string {
    const weekEnd = new Date(weekStart)
    weekEnd.setDate(weekEnd.getDate() + 4) // Segunda a Sexta

    const startDay = weekStart.getDate()
    const endDay = weekEnd.getDate()
    const month = weekEnd.toLocaleDateString('pt-BR', { month: 'long' })
    const year = weekEnd.getFullYear()

    return `Semana de ${startDay} a ${endDay} de ${month.charAt(0).toUpperCase() + month.slice(1)} de ${year}`
}

function formatDayHeader(weekStart: Date, dayIndex: number): string {
    const date = new Date(weekStart)
    date.setDate(date.getDate() + dayIndex)
    return `${date.getDate().toString().padStart(2, '0')}/${(date.getMonth() + 1).toString().padStart(2, '0')}`
}

export function WeekCalendar({ appointments, weekStart, onWeekChange, onAppointmentClick }: WeekCalendarProps) {
    const statusColors = {
        agendado: 'bg-blue-500 hover:bg-blue-600',
        concluido: 'bg-green-500 hover:bg-green-600',
        cancelado: 'bg-red-500 hover:bg-red-600'
    }

    const goToPreviousWeek = () => {
        const newWeek = new Date(weekStart)
        newWeek.setDate(newWeek.getDate() - 7)
        onWeekChange(newWeek)
    }

    const goToNextWeek = () => {
        const newWeek = new Date(weekStart)
        newWeek.setDate(newWeek.getDate() + 7)
        onWeekChange(newWeek)
    }

    const getAppointmentsForSlot = (hour: string, dayIndex: number) => {
        return appointments.filter(apt => apt.time === hour && apt.dayOfWeek === dayIndex + 1) // +1 porque Segunda = 1
    }

    return (
        <div className="space-y-4">
            {/* Week Navigation */}
            <div className="flex items-center justify-between">
                <button
                    onClick={goToPreviousWeek}
                    className="flex items-center gap-1 px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors"
                >
                    <ChevronLeft className="w-4 h-4" />
                    Semana Anterior
                </button>

                <h2 className="text-lg font-semibold text-gray-900">{formatWeekTitle(weekStart)}</h2>

                <button
                    onClick={goToNextWeek}
                    className="flex items-center gap-1 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
                >
                    Próxima Semana
                    <ChevronRight className="w-4 h-4" />
                </button>
            </div>

            {/* Calendar Grid */}
            <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                <table className="w-full">
                    <thead>
                        <tr className="bg-[#2d4a6f] text-white">
                            <th className="px-4 py-3 text-sm font-medium border-r border-blue-800">Horário</th>
                            {DAYS.map((day, index) => (
                                <th key={day} className="px-4 py-3 text-sm font-medium border-r border-blue-800 last:border-r-0">
                                    {day}<br />
                                    <span className="font-normal">{formatDayHeader(weekStart, index)}</span>
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {HOURS.map((hour) => (
                            <tr key={hour} className="border-b border-gray-200 last:border-b-0">
                                <td className="px-4 py-3 text-sm text-gray-600 font-medium border-r border-gray-200 bg-gray-50">
                                    {hour}
                                </td>
                                {DAYS.map((_, dayIndex) => {
                                    const slotAppointments = getAppointmentsForSlot(hour, dayIndex)
                                    return (
                                        <td key={dayIndex} className="px-2 py-2 border-r border-gray-200 last:border-r-0 align-top">
                                            {slotAppointments.map(apt => (
                                                <div
                                                    key={apt.id}
                                                    onClick={() => onAppointmentClick?.(apt)}
                                                    className={`${statusColors[apt.status]} text-white text-xs p-2 rounded cursor-pointer mb-1 last:mb-0`}
                                                >
                                                    <div className="font-medium">{apt.room}</div>
                                                    <div>{apt.patient}</div>
                                                    <div className="opacity-80">{apt.therapist}</div>
                                                </div>
                                            ))}
                                        </td>
                                    )
                                })}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Legend */}
            <div className="bg-white rounded-lg border border-gray-200 p-4">
                <p className="font-medium text-gray-900 mb-3">Legenda:</p>
                <div className="flex gap-6">
                    <div className="flex items-center gap-2">
                        <div className="w-4 h-4 bg-blue-500 rounded"></div>
                        <span className="text-sm text-gray-600">Agendado</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-4 h-4 bg-green-500 rounded"></div>
                        <span className="text-sm text-gray-600">Concluído</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-4 h-4 bg-red-500 rounded"></div>
                        <span className="text-sm text-gray-600">Cancelado</span>
                    </div>
                </div>
            </div>
        </div>
    )
}
