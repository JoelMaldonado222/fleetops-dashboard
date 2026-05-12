// App.tsx
// Root component — wires all components and the useLoads hook together.
// This is the only file that knows about both the data layer and the UI layer.

import { Header } from './components/Header'
import { Sidebar } from './components/Sidebar'
import { KPICard } from './components/KPICard'
import { FilterBar } from './components/FilterBar'
import { LoadsTable } from './components/LoadsTable'
import { useLoads } from './hooks/useLoads'
import { kpiData } from './data/mockData'
import { Truck, Users, TrendingUp, AlertTriangle } from 'lucide-react'

function App() {

  // Pull everything we need from the custom hook
  const {
    loads,
    isLoading,
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    sortField,
    sortDirection,
    handleSort,
  } = useLoads()

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">

      {/* Top navigation bar */}
      <Header />

      {/* Main content area — sidebar + page content side by side */}
      <div className="flex flex-1 overflow-hidden">

       <div className="hidden md:flex">
      <Sidebar />
      </div>
        {/* Page content */}
        <main className="flex-1 p-6 overflow-auto">

          {/* KPI cards row */}
<div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
  <KPICard
    title="Active"
    value={kpiData.activeLoads}
    change="↑ 8 from yesterday"
    changeType="positive"
    icon={Truck}
  />
  <KPICard
    title="Drivers"
    value={kpiData.driversOnRoad}
    change="of 8 total drivers"
    changeType="neutral"
    icon={Users}
  />
  <KPICard
    title="On-Time"
    value={`${kpiData.onTimeRate}%`}
    change="↑ 1.3% this week"
    changeType="positive"
    icon={TrendingUp}
  />
  <KPICard
    title="Delayed"
    value={kpiData.delayedLoads}
    change="↑ 2 new alerts"
    changeType="negative"
    icon={AlertTriangle}
  />
</div>

          {/* Search and filter bar */}
          <FilterBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            statusFilter={statusFilter}
            onStatusChange={setStatusFilter}
          />

          {/* Main loads table */}
          <LoadsTable
            loads={loads}
            isLoading={isLoading}
            sortField={sortField}
            sortDirection={sortDirection}
            onSort={handleSort}
          />

        </main>
      </div>
    </div>
  )
}

export default App