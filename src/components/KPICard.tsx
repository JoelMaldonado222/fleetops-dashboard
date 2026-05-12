//componets/KPICard.tsx
//displays a single kpi metric at the top of the dashboard
//receives all data as props ..no logic lives here

import type {LucideIcon} from 'lucide-react';


interface Props{
    title: string
    value: string | number
    change: string
    changeType: 'positive' | 'negative'|'neutral'
    icon :LucideIcon

};





export function KPICard({title,value,change,changeType, icon:Icon}: Props){

    //text color changer whether trend is good or bad

    const changeColors ={

        positive: 'text-green-400',
        negative: 'text-red-400',
        neutral: 'text-slate-400'
    }



    return(
        <div className="
        bg-slate-900 border border-slate-800 rounded-xl p-3 md:p-5
        hover:border-green-500/30 hover:translate-y-[-2px]
        tranistion-all duration-200 cursor-default
         ">
            {/* Card header — icon and title */}

            <div className="flex items-center justify-between mb-3">

            <span className="text-slate-400 text-[10px] md:text-xs font-medium uppercase tracking-tight line-clamp-1">
          {title}
        </span>
        <div className="bg-slate-800 p-2 rounded-lg hidden md:block">
        <Icon size={16} className="text-green-400" />
         </div>



{/* Main metric number */}
      <div className="text-xl md:text-2xl font-semibold text-white mb-1">
        {value}
      </div>

      {/* Trend line below the number */}
      <div className={`text-xs ${changeColors[changeType]}`}>
        {change}
      </div>

    </div>


            </div>









    
)
}

