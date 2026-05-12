//components/FilterBar.tsx
//search input and status filter buttons.
//Receives state and handlers from useLooads via app.tsx

import{Search} from 'lucide-react'

type StatusFilter = '' | 'in-transit' | 'delayed' | 'pending' | 'delivered'


interface Props {

    searchQuery:string
    onSearchChange :(value: string) => void
    statusFilter: string
    onStatusChange: (status: StatusFilter) => void }

const filterButtons: { label: string; value: StatusFilter }[] = [
  { label: 'All',        value: ''           },
  { label: 'In Transit', value: 'in-transit' },
  { label: 'Delivered',  value: 'delivered'  },
  { label: 'Delayed',    value: 'delayed'    },
  { label: 'Pending',    value: 'pending'    },
]

export function FilterBar({
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusChange
}: Props) {
  return (
    <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3 mb-6">

      {/* Search input */}
      <div className="
       flex items-center gap-2
       bg-slate-900 border border-slate-800
    rounded-lg px-3 py-2 flex-1 min-w-0
        focus-within:border-green-500/50
        transition-colors duration-200
      ">
        <Search size={14} className="text-slate-500 shrink-0" />
        <input
          type="text"
          placeholder="Search loads, drivers, cities..."
          value={searchQuery}
          onChange={e => onSearchChange(e.target.value)}
          className="
            bg-transparent text-slate-200 text-sm
            placeholder:text-slate-600
            outline-none w-full
          "
        />
      </div>

      {/* Status filter buttons */}
      <div className="flex items-center gap-2">
        {filterButtons.map(btn => (
          <button
            key={btn.value}
            onClick={() => onStatusChange(btn.value)}
            className={`
              px-3 py-2 rounded-lg text-xs font-medium
              border transition-all duration-150
              ${statusFilter === btn.value
                ? 'bg-green-500/10 text-green-400 border-green-500/50'
                : 'bg-slate-900 text-slate-400 border-slate-800 hover:border-slate-600 hover:text-slate-200'
              }
            `}
          >
            {btn.label}
          </button>
        ))}
      </div>

    </div>
  )
}

