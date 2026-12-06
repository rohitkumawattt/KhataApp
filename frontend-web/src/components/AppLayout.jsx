import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { AppHeader } from './AppHeader';
import { BottomNav } from './BottomNav';
import { PersonModal } from './PersonModal';
import { EntryModal } from './EntryModal';

export const AppLayout = () => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isPersonModalOpen, setIsPersonModalOpen] = useState(false);
  const [isEntryModalOpen, setIsEntryModalOpen] = useState(false);
  const [entryModalPersonId, setEntryModalPersonId] = useState(null);

  const handleOpenEntryModal = (personId = null) => {
    setEntryModalPersonId(personId);
    setIsEntryModalOpen(true);
  };

  const handleOpenPersonModal = () => {
    setIsPersonModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0F172A] text-[#0F172A] dark:text-[#F8FAFC] flex transition-colors">
      {/* Desktop Left Sidebar */}
      <Sidebar
        isCollapsed={isSidebarCollapsed}
        setIsCollapsed={setIsSidebarCollapsed}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 pb-20 md:pb-6">
        {/* Top Header */}
        <AppHeader />

        {/* Page Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto">
          <Outlet
            context={{
              onOpenEntryModal: handleOpenEntryModal,
              onOpenPersonModal: handleOpenPersonModal,
            }}
          />
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <BottomNav onOpenEntryModal={() => handleOpenEntryModal()} />

      {/* Modals */}
      <PersonModal
        isOpen={isPersonModalOpen}
        onClose={() => setIsPersonModalOpen(false)}
      />

      <EntryModal
        isOpen={isEntryModalOpen}
        onClose={() => {
          setIsEntryModalOpen(false);
          setEntryModalPersonId(null);
        }}
        initialPersonId={entryModalPersonId}
      />
    </div>
  );
};

export default AppLayout;
