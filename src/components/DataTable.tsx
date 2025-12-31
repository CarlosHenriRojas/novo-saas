'use client'

import { useState } from 'react'
import { Search, ChevronLeft, ChevronRight } from 'lucide-react'

interface Column<T> {
    key: keyof T | string
    label: string
    render?: (item: T) => React.ReactNode
}

interface DataTableProps<T> {
    data: T[]
    columns: Column<T>[]
    searchPlaceholder?: string
    filterOptions?: { value: string; label: string }[]
    filterLabel?: string
    itemsPerPage?: number
    totalLabel?: string
}

export function DataTable<T extends { id: number | string }>({
    data,
    columns,
    searchPlaceholder = 'Buscar...',
    filterOptions,
    filterLabel = 'Filtrar',
    itemsPerPage = 10,
    totalLabel = 'itens'
}: DataTableProps<T>) {
    const [search, setSearch] = useState('')
    const [filter, setFilter] = useState('all')
    const [currentPage, setCurrentPage] = useState(1)

    // Simple client-side filtering (in real app would be server-side)
    const filteredData = data.filter(item => {
        const matchesSearch = Object.values(item).some(value =>
            String(value).toLowerCase().includes(search.toLowerCase())
        )
        const matchesFilter = filter === 'all' || (item as Record<string, unknown>).status === filter
        return matchesSearch && matchesFilter
    })

    const totalPages = Math.ceil(filteredData.length / itemsPerPage)
    const startIndex = (currentPage - 1) * itemsPerPage
    const paginatedData = filteredData.slice(startIndex, startIndex + itemsPerPage)

    return (
        <div className="bg-white rounded-lg border border-gray-200">
            {/* Search and Filter */}
            <div className="p-4 border-b border-gray-200 flex flex-wrap gap-4 items-center justify-between">
                <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                        type="text"
                        placeholder={searchPlaceholder}
                        value={search}
                        onChange={(e) => { setSearch(e.target.value); setCurrentPage(1) }}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                </div>

                {filterOptions && (
                    <select
                        value={filter}
                        onChange={(e) => { setFilter(e.target.value); setCurrentPage(1) }}
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                        <option value="all">{filterLabel}</option>
                        {filterOptions.map(option => (
                            <option key={option.value} value={option.value}>{option.label}</option>
                        ))}
                    </select>
                )}
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead>
                        <tr className="border-b border-gray-200">
                            {columns.map(col => (
                                <th key={String(col.key)} className="text-left px-6 py-3 text-sm font-medium text-gray-500">
                                    {col.label}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {paginatedData.map((item) => (
                            <tr key={item.id} className="border-b border-gray-100 last:border-0 hover:bg-gray-50">
                                {columns.map(col => (
                                    <td key={String(col.key)} className="px-6 py-4 text-sm text-gray-600">
                                        {col.render
                                            ? col.render(item)
                                            : String((item as Record<string, unknown>)[col.key as string] || '-')
                                        }
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            <div className="p-4 border-t border-gray-200 flex items-center justify-between">
                <p className="text-sm text-gray-500">
                    Mostrando {startIndex + 1} de {filteredData.length} {totalLabel}
                </p>

                <div className="flex gap-2">
                    <button
                        onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                        disabled={currentPage === 1}
                        className="flex items-center gap-1 px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed rounded transition-colors"
                    >
                        <ChevronLeft className="w-4 h-4" />
                        Anterior
                    </button>
                    <button
                        onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                        disabled={currentPage === totalPages || totalPages === 0}
                        className="flex items-center gap-1 px-3 py-1 text-sm bg-blue-500 hover:bg-blue-600 text-white disabled:opacity-50 disabled:cursor-not-allowed rounded transition-colors"
                    >
                        Próxima
                        <ChevronRight className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </div>
    )
}
