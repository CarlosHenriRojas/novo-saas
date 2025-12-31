'use client'

import { useState } from 'react'
import { Save, Building2, Clock, Mail, Phone, MapPin } from 'lucide-react'
import { PageHeader } from '@/components/PageHeader'

interface ClinicConfig {
    name: string
    cnpj: string
    address: string
    city: string
    state: string
    zipCode: string
    phone: string
    email: string
    openingTime: string
    closingTime: string
    workDays: string[]
}

const initialConfig: ClinicConfig = {
    name: 'ABA Clinic',
    cnpj: '12.345.678/0001-90',
    address: 'Rua das Flores, 123',
    city: 'São Paulo',
    state: 'SP',
    zipCode: '01234-567',
    phone: '(11) 3456-7890',
    email: 'contato@abaclinic.com.br',
    openingTime: '08:00',
    closingTime: '18:00',
    workDays: ['segunda', 'terça', 'quarta', 'quinta', 'sexta']
}

const allDays = [
    { value: 'segunda', label: 'Segunda' },
    { value: 'terça', label: 'Terça' },
    { value: 'quarta', label: 'Quarta' },
    { value: 'quinta', label: 'Quinta' },
    { value: 'sexta', label: 'Sexta' },
    { value: 'sábado', label: 'Sábado' },
    { value: 'domingo', label: 'Domingo' },
]

export default function ConfiguracoesPage() {
    const [config, setConfig] = useState<ClinicConfig>(initialConfig)
    const [saved, setSaved] = useState(false)

    const handleChange = (field: keyof ClinicConfig, value: string | string[]) => {
        setConfig(prev => ({ ...prev, [field]: value }))
        setSaved(false)
    }

    const handleDayToggle = (day: string) => {
        setConfig(prev => ({
            ...prev,
            workDays: prev.workDays.includes(day)
                ? prev.workDays.filter(d => d !== day)
                : [...prev.workDays, day]
        }))
        setSaved(false)
    }

    const handleSave = () => {
        // TODO: Salvar no backend
        setSaved(true)
        setTimeout(() => setSaved(false), 3000)
    }

    return (
        <div className="space-y-6">
            <PageHeader title="Configurações" />

            <div className="bg-white rounded-lg border border-gray-200 p-6">
                <div className="flex items-center gap-2 mb-6">
                    <Building2 className="w-5 h-5 text-gray-600" />
                    <h2 className="text-lg font-semibold text-gray-900">Dados da Clínica</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Nome da Clínica</label>
                        <input
                            type="text"
                            value={config.name}
                            onChange={(e) => handleChange('name', e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">CNPJ</label>
                        <input
                            type="text"
                            value={config.cnpj}
                            onChange={(e) => handleChange('cnpj', e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                    </div>

                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            <MapPin className="w-4 h-4 inline mr-1" />
                            Endereço
                        </label>
                        <input
                            type="text"
                            value={config.address}
                            onChange={(e) => handleChange('address', e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Cidade</label>
                        <input
                            type="text"
                            value={config.city}
                            onChange={(e) => handleChange('city', e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Estado</label>
                            <input
                                type="text"
                                value={config.state}
                                onChange={(e) => handleChange('state', e.target.value)}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">CEP</label>
                            <input
                                type="text"
                                value={config.zipCode}
                                onChange={(e) => handleChange('zipCode', e.target.value)}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            <Phone className="w-4 h-4 inline mr-1" />
                            Telefone
                        </label>
                        <input
                            type="text"
                            value={config.phone}
                            onChange={(e) => handleChange('phone', e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            <Mail className="w-4 h-4 inline mr-1" />
                            Email
                        </label>
                        <input
                            type="email"
                            value={config.email}
                            onChange={(e) => handleChange('email', e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 p-6">
                <div className="flex items-center gap-2 mb-6">
                    <Clock className="w-5 h-5 text-gray-600" />
                    <h2 className="text-lg font-semibold text-gray-900">Horário de Funcionamento</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Abertura</label>
                        <input
                            type="time"
                            value={config.openingTime}
                            onChange={(e) => handleChange('openingTime', e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Fechamento</label>
                        <input
                            type="time"
                            value={config.closingTime}
                            onChange={(e) => handleChange('closingTime', e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">Dias de Funcionamento</label>
                    <div className="flex flex-wrap gap-2">
                        {allDays.map(day => (
                            <button
                                key={day.value}
                                type="button"
                                onClick={() => handleDayToggle(day.value)}
                                className={`px-4 py-2 rounded-lg border transition-colors ${config.workDays.includes(day.value)
                                        ? 'bg-blue-500 text-white border-blue-500'
                                        : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                                    }`}
                            >
                                {day.label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="flex justify-end gap-4">
                {saved && (
                    <span className="flex items-center text-green-600">
                        ✓ Configurações salvas com sucesso!
                    </span>
                )}
                <button
                    onClick={handleSave}
                    className="flex items-center gap-2 px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-lg transition-colors"
                >
                    <Save className="w-4 h-4" />
                    Salvar Configurações
                </button>
            </div>
        </div>
    )
}
