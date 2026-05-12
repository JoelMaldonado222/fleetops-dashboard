//compenents/Header.tsx
//Top navigation bar  isplays the app tile , live indicator and user avatar
//purely presentational

import {Truck} from 'lucide-react';

export function Header(){

    return(

        <header className="
        bg-slate-900 border-b border-slate-800
        px-6 py-4 flex items -center justify-between
        
        ">

{/* Left side — logo and app name */}
      <div className="flex items-center gap-3">
        <div className="bg-green-500 p-2 rounded-lg">
          <Truck size={18} className="text-white" />
        </div>
        <div>
          <h1 className="text-white font-semibold text-sm">FleetOps</h1>
          <p className="text-slate-500 text-xs">Operations Dashboard</p>
        </div>
      </div>

      {/* Right side — live badge and avatar */}
      <div className="flex items-center gap-4">

        {/* Pulsing green dot with LIVE text */}
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          <span className="text-green-400 text-xs font-medium">LIVE</span>
        </div>

        {/* User avatar — hardcoded initials for now */}
        <div className="
          w-8 h-8 rounded-full bg-slate-700
          flex items-center justify-center
          text-slate-300 text-xs font-medium
        ">
          JM
        </div>

      </div>

 </header>
    )



}
