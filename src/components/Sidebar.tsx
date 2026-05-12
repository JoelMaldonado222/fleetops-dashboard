//componentsidebar.tsx
// Left navigation panel / sideways nav
//purely presnttational

import { LayoutDashboard,Truck, Users,Route,BarChart3 } from 'lucide-react';

//defines the shape of each nav item

interface NavItem{

    label: string
    icon: typeof LayoutDashboard
    id : string
};

const navItems: NavItem[]= [

{ id: 'overview',  label: 'Overview',  icon: LayoutDashboard },
  { id: 'loads',     label: 'Loads',     icon: Truck           },
  { id: 'drivers',   label: 'Drivers',   icon: Users           },
  { id: 'routes',    label: 'Routes',    icon: Route           },
  { id: 'analytics', label: 'Analytics', icon: BarChart3    }
]

interface Props{
    activeItem?: string
}

export function Sidebar({activeItem ='overview'}: Props){

    return (

        <aside className="
      w-52 min-h-screen
      bg-slate-900 border-r border-slate-800
      flex flex-col py-4
    ">

      {/* Navigation items */}
      <nav className="flex flex-col gap-1 px-3">
        {navItems.map(item => {
          const Icon = item.icon
          const isActive = item.id === activeItem

          return (
            <div
              key={item.id}
              className={`
                flex items-center gap-3 px-3 py-2.5 rounded-lg
                cursor-pointer transition-all duration-150
                ${isActive
                  ? 'bg-green-500/10 text-green-400 border-l-2 border-green-500'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                }
              `}
            >
              <Icon size={16} />
              <span className="text-sm font-medium">{item.label}</span>
            </div>
          )
        })}
      </nav>

    </aside>
    )



}



