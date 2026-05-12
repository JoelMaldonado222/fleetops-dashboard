// components/LoadsTable.tsx
// Main data table displaying all loads with sorting and loading skeleton.
// Receives sorted/filtered loads from useLoads hook via App.tsx.

import { ChevronUp, ChevronDown, ChevronsUpDown } from 'lucide-react'
import type { Load } from '../types'
import { StatusBadge } from './StatusBadge'
import type { SortField, SortDirection } from '../hooks/useLoads'

interface Props {
  loads: Load[]
  isLoading: boolean
  sortField: SortField
  sortDirection: SortDirection
  onSort: (field: SortField) => void
}

function SortIcon({ field, sortField, sortDirection }: {
  field: SortField
  sortField: SortField
  sortDirection: SortDirection
}) {
  if (field !== sortField) return <ChevronsUpDown size={12} className="text-slate-600" />
  if (sortDirection === 'asc') return <ChevronUp size={12} className="text-green-400" />
  return <ChevronDown size={12} className="text-green-400" />
}

function SkeletonRow() {
  return (
    <tr className="border-b border-slate-800">
      {[...Array(6)].map((_, i) => (
        <td key={i} className="px-4 py-3">
          <div className="h-4 bg-slate-800 rounded animate-pulse" />
        </td>
      ))}
    </tr>
  )
}

export function LoadsTable({ loads, isLoading, sortField, sortDirection, onSort }: Props) {

  const columns: { label: string; field: SortField | null; width: string }[] = [
    { label: 'Load ID',     field: 'id',          width: 'w-28'  },
    { label: 'Driver',      field: 'driverName',  width: 'w-36'  },
    { label: 'Route',       field: null,          width: 'w-48'  },
    { label: 'Status',      field: null,          width: 'w-28'  },
    { label: 'Utilization', field: 'utilization', width: 'w-32'  },
    { label: 'Miles',       field: 'miles',       width: 'w-20 hidden md:table-cell' },
  ]

  const getUtilColor = (util: number) => {
    if (util >= 90) return 'bg-green-500'
    if (util >= 60) return 'bg-yellow-500'
    return 'bg-red-500'
  }

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
      <div className="overflow-x-auto">

        {/* Table header */}
        <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between">
          <h2 className="text-white font-medium text-sm">Active Loads</h2>
          <span className="text-slate-500 text-xs">
            {isLoading ? '...' : `${loads.length} loads`}
          </span>
        </div>

        {/* Table */}
        <table className="w-full min-w-[600px]">

          <thead>
            <tr className="border-b border-slate-800">
              {columns.map(col => (
                <th
                  key={col.label}
                  className={`
                    px-4 py-3 text-left text-xs font-medium
                    text-slate-500 uppercase tracking-wider
                    ${col.field ? 'cursor-pointer hover:text-slate-300 select-none' : ''}
                    ${col.width}
                  `}
                  onClick={() => col.field && onSort(col.field)}
                >
                  <div className="flex items-center gap-1">
                    {col.label}
                    {col.field && (
                      <SortIcon
                        field={col.field}
                        sortField={sortField}
                        sortDirection={sortDirection}
                      />
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {isLoading ? (
              [...Array(5)].map((_, i) => <SkeletonRow key={i} />)
            ) : loads.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-12 text-center text-slate-500 text-sm">
                  No loads found matching your search.
                </td>
              </tr>
            ) : (
              loads.map(load => (
                <tr
                  key={load.id}
                  className="
                    border-b border-slate-800 last:border-0
                    hover:bg-slate-800/50 transition-colors duration-150
                  "
                >
                  <td className="px-4 py-3 font-mono text-xs text-slate-400">
                    {load.id}
                  </td>
                  <td className="px-4 py-3 text-sm text-slate-200">
                    {load.driverName}
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-400">
                    {load.origin} → {load.destination}
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={load.status} />
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-slate-800 rounded-full h-1.5">
                        <div
                          className={`h-1.5 rounded-full ${getUtilColor(load.utilization)}`}
                          style={{ width: `${load.utilization}%` }}
                        />
                      </div>
                      <span className="text-xs text-slate-400 w-8 text-right">
                        {load.utilization}%
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-slate-300 hidden md:table-cell">
                    {load.miles.toLocaleString()} mi
                  </td>
                </tr>
              ))
            )}
          </tbody>

        </table>
      </div>
    </div>
  )
}