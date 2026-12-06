import { useState, useMemo } from 'react';
import { useOutletContext } from 'react-router-dom';
import {
  Users,
  Search,
  Plus,
  ArrowDownLeft,
  ArrowUpRight,
  CheckCircle2,
  UserX,
} from 'lucide-react';
import { useData } from '../context/DataContext';
import { PersonCard } from '../components/PersonCard';

export const PersonsList = () => {
  const { persons } = useData();
  const { onOpenPersonModal } = useOutletContext();

  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all'); // 'all' | 'get' | 'give' | 'settled'

  // Tab counts
  const counts = useMemo(() => {
    return {
      all: persons.length,
      get: persons.filter((p) => p.netBalance > 0).length,
      give: persons.filter((p) => p.netBalance < 0).length,
      settled: persons.filter((p) => p.netBalance === 0).length,
    };
  }, [persons]);

  // Filter & Search logic
  const filteredPersons = useMemo(() => {
    return persons.filter((person) => {
      // 1. Search filter
      const matchesSearch =
        searchQuery.trim() === '' ||
        person.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (person.phone && person.phone.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (person.address && person.address.toLowerCase().includes(searchQuery.toLowerCase()));

      if (!matchesSearch) return false;

      // 2. Tab filter
      if (activeFilter === 'get') return person.netBalance > 0;
      if (activeFilter === 'give') return person.netBalance < 0;
      if (activeFilter === 'settled') return person.netBalance === 0;
      return true;
    });
  }, [persons, searchQuery, activeFilter]);

  const tabs = [
    { id: 'all', label: 'All Customers', count: counts.all, icon: Users },
    { id: 'get', label: 'You Will Get', count: counts.get, icon: ArrowDownLeft, color: 'text-[#059669] dark:text-[#34D399]' },
    { id: 'give', label: 'You Will Give', count: counts.give, icon: ArrowUpRight, color: 'text-[#E11D48] dark:text-[#FB7185]' },
    { id: 'settled', label: 'Settled (₹0)', count: counts.settled, icon: CheckCircle2, color: 'text-[#94A3B8]' },
  ];

  return (
    <div className="space-y-5">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#0F172A] dark:text-[#F8FAFC]">
            Customer Directory
          </h1>
          <p className="text-xs text-[#475569] dark:text-[#94A3B8] mt-0.5">
            Manage your customer contacts and inspect ledger balances.
          </p>
        </div>

        <button
          onClick={onOpenPersonModal}
          className="px-4 py-2 rounded-xl bg-[#0EA5E9] hover:bg-[#0284C7] dark:bg-[#38BDF8] dark:hover:bg-[#0EA5E9] text-white dark:text-[#0F172A] font-semibold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-colors shadow-xs"
        >
          <Plus className="w-4 h-4" />
          <span>Add Customer</span>
        </button>
      </div>

      {/* Search and Filters Bar */}
      <div className="p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] shadow-xs space-y-3">
        {/* Search input */}
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3.5 top-3 text-[#94A3B8]" />
          <input
            type="text"
            placeholder="Search by customer name, phone, or location..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#F8FAFC] dark:bg-[#334155] border border-[#E2E8F0] dark:border-[#334155] text-[#0F172A] dark:text-[#F8FAFC] text-xs sm:text-sm placeholder-[#94A3B8] focus:outline-none focus:border-[#0EA5E9] dark:focus:border-[#38BDF8] transition-colors"
          />
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-[#E2E8F0] dark:border-[#334155]">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  isActive
                    ? 'bg-[#0EA5E9] text-white'
                    : 'bg-[#F1F5F9] dark:bg-[#334155] text-[#475569] dark:text-[#94A3B8] hover:bg-[#E2E8F0]'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : tab.color || ''}`} />
                <span>{tab.label}</span>
                <span
                  className={`px-1.5 py-0.2 rounded-md text-[10px] font-mono font-bold ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-[#E2E8F0] dark:bg-[#475569] text-[#475569] dark:text-[#F8FAFC]'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Customers Grid */}
      {filteredPersons.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredPersons.map((person) => (
            <PersonCard key={person._id} person={person} />
          ))}
        </div>
      ) : (
        <div className="p-8 rounded-2xl bg-white dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] text-center space-y-2 shadow-xs">
          <div className="w-10 h-10 rounded-xl bg-[#F1F5F9] dark:bg-[#334155] text-[#94A3B8] mx-auto flex items-center justify-center">
            <UserX className="w-5 h-5" />
          </div>
          <h3 className="text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC]">
            No customers found
          </h3>
          <p className="text-xs text-[#94A3B8] max-w-sm mx-auto">
            {searchQuery
              ? `No customer profiles found for "${searchQuery}".`
              : 'No customers in this category.'}
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setActiveFilter('all');
            }}
            className="px-3 py-1.5 rounded-lg bg-[#F1F5F9] dark:bg-[#334155] text-xs font-semibold text-[#475569] dark:text-[#F8FAFC] transition-colors"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
};

export default PersonsList;
