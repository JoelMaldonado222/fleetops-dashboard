//data.mockData.ts
//simulates the data returned from a fleet management API.
//mock

import type{ Load, Driver, KPIData } from '../types'

export const loads: Load[] = [
  {
    id: 'LD-00412',
    driverId: 'DRV-001',
    driverName: 'Marcus Webb',
    origin: 'Chicago, IL',
    destination: 'New York, NY',
    status: 'in-transit',
    utilization: 87,
    miles: 790,
    pickupDate: '2026-05-09',
    deliveryDate: '2026-05-11',
    cargo: 'Auto Parts'
  },
  {
    id: 'LD-00398',
    driverId: 'DRV-002',
    driverName: 'Sandra Reyes',
    origin: 'Dallas, TX',
    destination: 'Los Angeles, CA',
    status: 'delayed',
    utilization: 62,
    miles: 1435,
    pickupDate: '2026-05-07',
    deliveryDate: '2026-05-10',
    cargo: 'Electronics'
  },
  {
    id: 'LD-00401',
    driverId: 'DRV-003',
    driverName: 'James Okafor',
    origin: 'Atlanta, GA',
    destination: 'Miami, FL',
    status: 'delivered',
    utilization: 100,
    miles: 662,
    pickupDate: '2026-05-08',
    deliveryDate: '2026-05-09',
    cargo: 'Perishables'
  },
  {
    id: 'LD-00415',
    driverId: 'DRV-004',
    driverName: 'Priya Nair',
    origin: 'Denver, CO',
    destination: 'Seattle, WA',
    status: 'pending',
    utilization: 0,
    miles: 1321,
    pickupDate: '2026-05-10',
    deliveryDate: '2026-05-13',
    cargo: 'Industrial Equipment'
  },
  {
    id: 'LD-00388',
    driverId: 'DRV-005',
    driverName: 'Tony Vasquez',
    origin: 'Phoenix, AZ',
    destination: 'Houston, TX',
    status: 'in-transit',
    utilization: 91,
    miles: 1178,
    pickupDate: '2026-05-08',
    deliveryDate: '2026-05-10',
    cargo: 'Construction Materials'
  },
  {
    id: 'LD-00422',
    driverId: 'DRV-006',
    driverName: 'Keisha Brown',
    origin: 'Minneapolis, MN',
    destination: 'Kansas City, MO',
    status: 'in-transit',
    utilization: 78,
    miles: 444,
    pickupDate: '2026-05-09',
    deliveryDate: '2026-05-10',
    cargo: 'Food & Beverage'
  },
  {
    id: 'LD-00409',
    driverId: 'DRV-007',
    driverName: 'Derek Huang',
    origin: 'Boston, MA',
    destination: 'Philadelphia, PA',
    status: 'delivered',
    utilization: 95,
    miles: 305,
    pickupDate: '2026-05-09',
    deliveryDate: '2026-05-09',
    cargo: 'Medical Supplies'
  },
  {
    id: 'LD-00431',
    driverId: 'DRV-008',
    driverName: 'Aaliya Johnson',
    origin: 'Nashville, TN',
    destination: 'Charlotte, NC',
    status: 'delayed',
    utilization: 54,
    miles: 409,
    pickupDate: '2026-05-08',
    deliveryDate: '2026-05-09',
    cargo: 'Furniture'
  }
];

export const drivers: Driver[]= [
  { id: 'DRV-001', name: 'Marcus Webb',   status: 'active',   utilization: 87, totalLoads: 142, onTimeRate: 0.96, truckId: 'TRK-201' },
  { id: 'DRV-002', name: 'Sandra Reyes',  status: 'active',   utilization: 62, totalLoads: 98,  onTimeRate: 0.88, truckId: 'TRK-202' },
  { id: 'DRV-003', name: 'James Okafor',  status: 'resting',  utilization: 100,totalLoads: 201, onTimeRate: 0.99, truckId: 'TRK-203' },
  { id: 'DRV-004', name: 'Priya Nair',    status: 'active',   utilization: 0,  totalLoads: 77,  onTimeRate: 0.94, truckId: 'TRK-204' },
  { id: 'DRV-005', name: 'Tony Vasquez',  status: 'active',   utilization: 91, totalLoads: 183, onTimeRate: 0.97, truckId: 'TRK-205' },
  { id: 'DRV-006', name: 'Keisha Brown',  status: 'active',   utilization: 78, totalLoads: 134, onTimeRate: 0.93, truckId: 'TRK-206' },
  { id: 'DRV-007', name: 'Derek Huang',   status: 'resting',  utilization: 95, totalLoads: 167, onTimeRate: 0.98, truckId: 'TRK-207' },
  { id: 'DRV-008', name: 'Aaliya Johnson',status: 'offline',  utilization: 54, totalLoads: 89,  onTimeRate: 0.91, truckId: 'TRK-208' },

] ;

//mocknumbers

export const kpiData: KPIData = {
  activeLoads: loads.filter(l => l.status === 'in-transit').length,
  driversOnRoad: drivers.filter(d => d.status === 'active').length,
  onTimeRate: 94.2,
  delayedLoads: loads.filter(l => l.status === 'delayed').length,
};

