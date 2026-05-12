//types/index.ts
//defines the core data shapes used across entire application. 
//All components and hooks import from here. do not define types inline

export interface Load {

    id : string
    driverId :string
    driverName :string
    origin: string
    destination : string
    //union type- resticts status to exactly these four values.
    status: 'in-transit' | 'delivered' | 'delayed' | 'pending'
      // Percentage 0–100. Capped at 100 in mockData — API can return higher due to weight rounding.
    utilization : number
    miles : number
    pickupDate : string
    deliveryDate: string
    cargo: string
};


export interface Driver{

    id:string
    name: string
// Three possible states — active means currently driving,
  // resting means on mandatory HOS break, offline means end of shift.
    status: 'active' | 'resting' | 'offline'
    utilization : number
    totalLoads : number
      // Stored as a decimal — 0.94 = 94%. Converted to percentage in the UI layer.
    onTimeRate : number
    truckId : string
};


// Top-level metrics displayed in the KPI cards.
export interface KPIData{

    activeLoads :number
    driversOnRoad : number
    onTimeRate: number
    delayedLoads : number
};

