interface StatCardProps {
    title: string
    value: string | number
    subtitle?: string
    subtitleColor?: 'green' | 'blue' | 'gray'
}

export function StatCard({ title, value, subtitle, subtitleColor = 'gray' }: StatCardProps) {
    const subtitleColors = {
        green: 'text-green-600',
        blue: 'text-blue-600',
        gray: 'text-gray-500'
    }

    return (
        <div className="bg-white rounded-lg border border-gray-200 p-6">
            <p className="text-sm text-gray-500 mb-2">{title}</p>
            <p className="text-4xl font-bold text-gray-900">{value}</p>
            {subtitle && (
                <p className={`text-sm mt-2 ${subtitleColors[subtitleColor]}`}>
                    {subtitle}
                </p>
            )}
        </div>
    )
}
