import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Receipt,
  CheckCircle2,
  Settings,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { Logo } from '../assets';
export const Sidebar = ({ isCollapsed, setIsCollapsed }) => {
  const navItems = [
    {
      to: '/app/dashboard',
      icon: LayoutDashboard,
      label: 'Dashboard',
    },
    {
      to: '/app/persons',
      icon: Users,
      label: 'Persons',
    },
    {
      to: '/app/entries',
      icon: Receipt,
      label: 'Entries',
    },
    {
      to: '/app/settled-entries',
      icon: CheckCircle2,
      label: 'Settled Entries',
    },
    {
      to: '/app/settings',
      icon: Settings,
      label: 'Settings',
    },
  ];

  return (
    <aside
      className={`hidden md:flex flex-col border-r transition-all duration-200 ease-in-out bg-white dark:bg-[#1E293B] border-[#E2E8F0] dark:border-[#334155] ${isCollapsed ? 'w-16' : 'w-56'
        } h-screen sticky top-0 z-30 select-none`}
    >
      {/* Brand Header */}
      <div className={`h-14 flex items-center ${isCollapsed ? "justify-center" : "justify-between"} px-2 border-b border-[#E2E8F0] dark:border-[#334155]`}>
        <NavLink
          to="/app/dashboard"
          className="flex items-center gap-2.5 overflow-hidden"
        >
          {!isCollapsed && (
            <>
              <img className={`w-8 h-8 rounded-lg duration-200 transition-all`} src={Logo} alt="Logo image" />
              <span className="font-bold text-lg tracking-tight text-[#0EA5E9] dark:text-[#38BDF8]">
                Khata
              </span>
            </>
          )}
        </NavLink>

        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-1.5 rounded-lg text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-[#F8FAFC] hover:bg-[#F1F5F9] dark:hover:bg-[#334155] transition-colors"
          title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {isCollapsed ? (
            <ChevronRight className="w-4 h-4" />
          ) : (
            <ChevronLeft className="w-4 h-4" />
          )}
        </button>
      </div>

      {/* Nav List */}
      <nav className="flex-1 py-4 px-2 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center ${isCollapsed ? "justify-center" : ""} gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${isActive
                  ? ' text-[#0EA5E9] dark:text-[#38BDF8] font-semibold'
                  : 'text-[#475569] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-[#F8FAFC] hover:bg-[#F1F5F9] dark:hover:bg-[#334155]'
                }`
              }
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              {!isCollapsed && <span className="truncate">{item.label}</span>}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
};

export default Sidebar;
