import { AlertTriangle } from 'lucide-react'

interface Alert {
    id: number
    message: string
    highlight?: string
}

interface AlertsSectionProps {
    alerts: Alert[]
}

export function AlertsSection({ alerts }: AlertsSectionProps) {
    return (
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-6">
            <div className="flex items-center gap-2 mb-4">
                <AlertTriangle className="w-5 h-5 text-amber-600" />
                <h2 className="text-lg font-semibold text-gray-900">Alertas e Pendências</h2>
            </div>

            <ul className="space-y-2">
                {alerts.map((alert) => (
                    <li key={alert.id} className="text-sm text-gray-700">
                        • {alert.highlight ? (
                            <>
                                {alert.message.split(alert.highlight)[0]}
                                <span className="font-semibold text-amber-700">{alert.highlight}</span>
                                {alert.message.split(alert.highlight)[1]}
                            </>
                        ) : alert.message}
                    </li>
                ))}
            </ul>
        </div>
    )
}
