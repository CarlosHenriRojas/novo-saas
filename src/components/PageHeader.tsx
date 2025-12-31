import { ReactNode } from 'react'

interface PageHeaderProps {
    title: string
    actionLabel?: string
    actionIcon?: ReactNode
    onAction?: () => void
}

export function PageHeader({ title, actionLabel, actionIcon, onAction }: PageHeaderProps) {
    return (
        <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-bold text-gray-900">{title}</h1>

            {actionLabel && (
                <button
                    onClick={onAction}
                    className="flex items-center gap-2 px-4 py-2 bg-green-500 hover:bg-green-600 text-white font-medium rounded-lg transition-colors"
                >
                    {actionIcon}
                    {actionLabel}
                </button>
            )}
        </div>
    )
}
