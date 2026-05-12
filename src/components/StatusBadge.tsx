// components/StatusBadge.tsx
// Displays a color-coded pill based on load status.
// Used in every row of the LoadsTable.

import type { Load } from '../types';

// This component only needs the status field from Load — not the whole object
interface Props {
  status: Load['status']
};

export function StatusBadge({ status }: Props) {

  // Each status maps to a Tailwind color combination
  const styles = {
    'in-transit': 'bg-blue-950 text-blue-400 border border-blue-800',
    'delivered':  'bg-green-950 text-green-400 border border-green-800',
    'delayed':    'bg-red-950 text-red-400 border border-red-800',
    'pending':    'bg-yellow-950 text-yellow-400 border border-yellow-800',
  };

  // Human readable labels for each status value
  const labels = {
    'in-transit': 'In Transit',
    'delivered':  'Delivered',
    'delayed':    'Delayed',
    'pending':    'Pending',
  };

  return (
    <span className={`
      ${styles[status]}
      text-xs font-medium px-2.5 py-1 rounded-full
    `}>
      {labels[status]}
    </span>
  );
}