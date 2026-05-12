// hooks/useLoads.ts
// Custom hook that manages all load data, filtering, and sorting logic.
// Keeps the LoadsTable component clean.

import { useState, useMemo } from 'react'
import { loads as allLoads } from '../data/mockData'

// Defines which columns are sortable and in which direction
export type SortField = 'id' | 'driverName' | 'utilization' | 'miles'
export type SortDirection = 'asc' | 'desc'

export function useLoads() {
  // What the user typed in the search box
  const [searchQuery, setSearchQuery] = useState('')

  // Which status filter button is active — empty string means 'All'
  const [statusFilter, setStatusFilter] = useState('')

  // Which column we're sorting by and in which direction
  const [sortField, setSortField] = useState<SortField>('id')
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc')

  // Simulates an API loading state — shows skeleton on first render
  const [isLoading, setIsLoading] = useState(true)

  // Runs once on mount — simulates an async API fetch with a 1.5s delay
  useState(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500)
    return () => clearTimeout(timer)
  });

  // useMemo recomputes filtered + sorted loads only when dependencies change.
  // Without this, the filter runs on every single render — wasteful.
  const filteredLoads = useMemo(() => {
    let result = [...allLoads]

    // Apply status filter if one is selected
    if (statusFilter) {
      result = result.filter(load => load.status === statusFilter)
    }

    // Apply search filter across load ID, driver name, origin, and destination
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      result = result.filter(load =>
        load.id.toLowerCase().includes(query) ||
        load.driverName.toLowerCase().includes(query) ||
        load.origin.toLowerCase().includes(query) ||
        load.destination.toLowerCase().includes(query)
      )
    };

    // Sort the results by the selected field and direction
    result.sort((a, b) => {
      const aVal = a[sortField]
      const bVal = b[sortField]

      if (typeof aVal === 'string' && typeof bVal === 'string') {
        return sortDirection === 'asc'
          ? aVal.localeCompare(bVal)
          : bVal.localeCompare(aVal)
      }

      if (typeof aVal === 'number' && typeof bVal === 'number') {
        return sortDirection === 'asc' ? aVal - bVal : bVal - aVal
      }

      return 0
    })

    return result
  }, [searchQuery, statusFilter, sortField, sortDirection]) ;

  // Toggles sort — if already sorting by this field, flip direction.
  // Otherwise switch to the new field and reset to ascending.
  const handleSort = (field: SortField) => {
    if (field === sortField) {
      setSortDirection(prev => prev === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortDirection('asc')
    }
  };

  return {
    loads: filteredLoads,
    isLoading,
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    sortField,
    sortDirection,
    handleSort,
  }
};