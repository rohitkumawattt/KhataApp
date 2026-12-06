import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, Plus, Receipt, Settings } from 'lucide-react';

export const BottomNav = ({ onOpenEntryModal }) => {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-white dark:bg-[#1E293B] border-t border-[#E2E8F0] dark:border-[#334155] px-3 py-2 flex items-center justify-around">
      <NavLink
        to="/app/dashboard"
        className={({ isActive }) =>
          `flex flex-col items-center gap-1 p-1 text-[11px] font-medium transition-colors ${
            isActive
              ? 'text-[#0EA5E9] dark:text-[#38BDF8] font-bold'
              : 'text-[#94A3B8] hover:text-[#475569] dark:hover:text-[#F8FAFC]'
          }`
        }
      >
        <LayoutDashboard className="w-5 h-5" />
        <span>Home</span>
      </NavLink>

      <NavLink
        to="/app/persons"
        className={({ isActive }) =>
          `flex flex-col items-center gap-1 p-1 text-[11px] font-medium transition-colors ${
            isActive
              ? 'text-[#0EA5E9] dark:text-[#38BDF8] font-bold'
              : 'text-[#94A3B8] hover:text-[#475569] dark:hover:text-[#F8FAFC]'
          }`
        }
      >
        <Users className="w-5 h-5" />
        <span>Customers</span>
      </NavLink>

      {/* Center Quick Add Button */}
      <button
        onClick={onOpenEntryModal}
        className="-mt-5 w-11 h-11 rounded-full bg-[#0EA5E9] dark:bg-[#38BDF8] hover:bg-[#0284C7] dark:hover:bg-[#0EA5E9] text-white dark:text-[#0F172A] shadow-md flex items-center justify-center transition-transform active:scale-95"
        title="Quick Add Entry"
      >
        <Plus className="w-5 h-5" />
      </button>

      <NavLink
        to="/app/transactions"
        className={({ isActive }) =>
          `flex flex-col items-center gap-1 p-1 text-[11px] font-medium transition-colors ${
            isActive
              ? 'text-[#0EA5E9] dark:text-[#38BDF8] font-bold'
              : 'text-[#94A3B8] hover:text-[#475569] dark:hover:text-[#F8FAFC]'
          }`
        }
      >
        <Receipt className="w-5 h-5" />
        <span>Ledger</span>
      </NavLink>

      <NavLink
        to="/app/settings"
        className={({ isActive }) =>
          `flex flex-col items-center gap-1 p-1 text-[11px] font-medium transition-colors ${
            isActive
              ? 'text-[#0EA5E9] dark:text-[#38BDF8] font-bold'
              : 'text-[#94A3B8] hover:text-[#475569] dark:hover:text-[#F8FAFC]'
          }`
        }
      >
        <Settings className="w-5 h-5" />
        <span>Settings</span>
      </NavLink>
    </div>
  );
};

export default BottomNav;
