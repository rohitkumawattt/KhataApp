import { useState, useRef, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  Plus,
  LogOut,
  User,
  ChevronDown,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { ConfirmDialog } from './ConfirmDialog';

export const AppHeader = () => {
  const { user, logout } = useAuth();
  const { persons } = useData();
  const navigate = useNavigate();

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const dropdownRef = useRef(null);
  const searchRef = useRef(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsDropdownOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setIsFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Compute live search results
  const searchResults = useMemo(() => {
    if (!searchQuery.trim() || searchQuery.trim().length < 2) return [];
    const q = searchQuery.toLowerCase();
    return persons.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        (p.phone && p.phone.includes(q))
    );
  }, [searchQuery, persons]);

  const showSearchResults = isFocused && searchQuery.trim().length >= 2;

  const handleSelectCustomer = (personId) => {
    setSearchQuery('');
    setIsFocused(false);
    navigate(`/app/persons/${personId}`);
  };

  return (
    <>
      <header className="h-14 sticky top-0 z-20 bg-white dark:bg-[#1E293B] border-b border-[#E2E8F0] dark:border-[#334155] px-4 md:px-6 flex items-center justify-between transition-colors">
        {/* logo and app name in mobile */}
        <div className="flex items-center gap-2 sm:hidden">
          <img src="/logo.png" alt="Logo" className="w-8 h-8 rounded-lg" />
          <span className="text-lg font-bold text-[#0EA5E9] dark:text-[#38BDF8]">Khata</span>
        </div>


        <div className='w-full flex items-center justify-end md:justify-between'>
          {/* welcome text for laptop */}
          <h1 className="hidden md:block text-xl sm:text-lg font-bold text-[#0F172A] dark:text-[#F8FAFC]">
            Welcome, <span className='orbitron-regular text-[#0EA5E9] dark:text-[#38BDF8]'>{user?.name}</span>
          </h1>
          {/* Global Search Bar */}
          <div ref={searchRef} className="hidden sm:block">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-2.5 text-[#94A3B8]" />
              <input
                type="text"
                placeholder="Search name or phone..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setIsFocused(true)}
                className="w-full pl-9 pr-4 py-1.5 rounded-lg bg-[#F8FAFC] dark:bg-[#334155] border border-[#E2E8F0] dark:border-[#334155] text-[#0F172A] dark:text-[#F8FAFC] placeholder-[#94A3B8] text-xs sm:text-sm focus:outline-none focus:border-[#0EA5E9] dark:focus:border-[#38BDF8] transition-colors"
              />
            </div>

            {/* Quick Search Dropdown Results */}
            {showSearchResults && (
              <div className="absolute left-0 right-0 mt-1.5 bg-white dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] rounded-lg shadow-lg overflow-hidden z-30 max-h-72 overflow-y-auto">
                <div className="p-2 text-xs font-semibold uppercase text-[#94A3B8] border-b border-[#E2E8F0] dark:border-[#334155]">
                  Customers Matching "{searchQuery}"
                </div>
                {searchResults.length > 0 ? (
                  <div className="divide-y divide-[#E2E8F0] dark:divide-[#334155]">
                    {searchResults.map((p) => (
                      <button
                        key={p._id}
                        onClick={() => handleSelectCustomer(p._id)}
                        className="w-full text-left px-3 py-2 hover:bg-[#F1F5F9] dark:hover:bg-[#334155] flex items-center justify-between transition-colors"
                      >
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-md bg-[#E0F2FE] dark:bg-[#075985] text-[#0EA5E9] dark:text-[#38BDF8] font-bold text-xs flex items-center justify-center">
                            {p.name.charAt(0)}
                          </div>
                          <div>
                            <p className="text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                              {p.name}
                            </p>
                            <p className="text-[11px] text-[#94A3B8]">{p.phone || 'No phone'}</p>
                          </div>
                        </div>
                        <span
                          className={`text-xs font-bold font-mono px-1.5 py-0.5 rounded ${p.netBalance > 0
                            ? 'text-[#059669] dark:text-[#34D399] bg-[#D1FAE5] dark:bg-[#064E3B]'
                            : p.netBalance < 0
                              ? 'text-[#E11D48] dark:text-[#FB7185] bg-[#FFE4E6] dark:bg-[#881337]'
                              : 'text-[#94A3B8] bg-[#F1F5F9] dark:bg-[#334155]'
                            }`}
                        >
                          {p.netBalance > 0
                            ? `+₹${p.netBalance}`
                            : p.netBalance < 0
                              ? `-₹${Math.abs(p.netBalance)}`
                              : 'Settled'}
                        </span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="p-3 text-center text-xs text-[#94A3B8]">
                    No customers found matching this search.
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right Nav Action Items */}
          <div className="flex items-center">
            {/* User Profile Dropdown Menu */}
            <div ref={dropdownRef} className="relative">
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center gap-2 p-1 rounded-lg hover:bg-[#F1F5F9] dark:hover:bg-[#334155] border border-[#334155] dark:hover:border-[#38BDF8] transition-colors"
              >
                <div className="w-7 h-7 rounded-md overflow-hidden bg-[#E0F2FE] dark:bg-[#075985] text-[#0EA5E9] dark:text-[#38BDF8] flex items-center justify-center font-bold text-xs">
                  {user?.profileImage?.url ? (
                    <img
                      src={user.profileImage.url}
                      alt={user.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    user?.name?.charAt(0) || 'U'
                  )}
                </div>
              </button>

              {/* Dropdown Menu Panel */}
              {isDropdownOpen && (
                <div className="absolute right-0 mt-1.5 w-52 bg-white dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] rounded-lg shadow-lg p-1.5 z-40">
                  <div className="p-2 border-b border-[#E2E8F0] dark:border-[#334155] mb-1">
                    <p className="text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC] truncate">
                      {user?.name || 'Khata Merchant'}
                    </p>
                    <p className="text-[11px] text-[#94A3B8] truncate">
                      {user?.email || ''}
                    </p>
                  </div>

                  <div className="space-y-0.5">
                    <button
                      onClick={() => {
                        setIsDropdownOpen(false);
                        navigate('/app/settings');
                      }}
                      className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-xs font-semibold text-[#475569] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-[#F8FAFC] hover:bg-[#F1F5F9] dark:hover:bg-[#334155] transition-colors"
                    >
                      <User className="w-3.5 h-3.5 text-[#94A3B8]" />
                      <span>Settings & Profile</span>
                    </button>

                    <button
                      onClick={() => {
                        setIsDropdownOpen(false);
                        setIsLogoutModalOpen(true);
                      }}
                      className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-xs font-semibold text-[#E11D48] dark:text-[#FB7185] hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Logout Confirmation Dialog */}
      <ConfirmDialog
        isOpen={isLogoutModalOpen}
        onClose={() => setIsLogoutModalOpen(false)}
        onConfirm={() => {
          logout();
          navigate('/login');
        }}
        title="Sign Out from KhataBook?"
        message="You will need to sign in again to access your account."
        confirmText="Sign Out"
        type="danger"
      />
    </>
  );
};

export default AppHeader;
