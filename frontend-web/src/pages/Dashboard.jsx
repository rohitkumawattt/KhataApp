import { useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import {
  UserPlus,
  Plus,
  ArrowRight,
  ShieldCheck,
  AlertCircle,
} from 'lucide-react';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { StatCard } from '../components/StatCard';
import { TransactionItem } from '../components/TransactionItem';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { EntryModal } from '../components/EntryModal';
import { VerifyEmailModal } from '../components/VerifyEmailModal';
import PositiveAndNegativeBarChart from '../components/PositiveAndNegativeBarChart';

export const Dashboard = () => {
  const { summary, topUnsettledTransactions, settleTransaction } = useData();
  const { user } = useAuth();
  const { onOpenEntryModal, onOpenPersonModal } = useOutletContext();

  const [settleCandidate, setSettleCandidate] = useState(null);
  const [entryToEdit, setEntryToEdit] = useState(null);
  const [isVerifyOpen, setIsVerifyOpen] = useState(false);

  // Quick action items matching React Native Khata mobile app
  const quickActions = [
    {
      id: 1,
      name: 'Add Entry',
      icon: Plus,
      onClick: () => onOpenEntryModal(),
    },
    {
      id: 2,
      name: 'Add Person',
      icon: UserPlus,
      onClick: onOpenPersonModal,
    },
  ];

  const handleConfirmSettle = async () => {
    if (settleCandidate) {
      await settleTransaction(settleCandidate._id);
      setSettleCandidate(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Unverified Email Warning Banner */}
      {user && !user.isEmailVerified && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200 text-xs">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
            <span>
              Your email <strong>{user.email}</strong> is not verified yet. Verify your email with OTP for account security.
            </span>
          </div>
          <button
            type="button"
            onClick={() => setIsVerifyOpen(true)}
            className="px-3 py-1 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-semibold text-xs shrink-0 self-start sm:self-auto transition-colors"
          >
            Verify Now
          </button>
        </div>
      )}

      {/* Header Banner */}
      <div className="md:hidden flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#0F172A] dark:text-[#F8FAFC]">
            Welcome, <span className='orbitron-regular text-[#0EA5E9] dark:text-[#38BDF8]'>{user?.name}</span>
          </h1>
          <p className="text-xs text-[#475569] dark:text-[#94A3B8] mt-0.5">
            Overview of your current ledger standing and unsettled transactions.
          </p>
        </div>
      </div>

      {/* 3 Top KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {/* Card 1: Total You Will Get */}
        <StatCard
          title="Total You Will Get"
          amount={summary.youWillGet}
          type="get"
        />

        {/* Card 2: Total You Will Give */}
        <StatCard
          title="Total You Will Give"
          amount={summary.youWillGive}
          type="give"
        />

        {/* Card 3: Net Balance Status */}
        <StatCard
          title="Net Balance"
          amount={summary.netTotal}
          type="net"
        />

        {/* Card 4: Persons Status */}
        <StatCard
          title="Total Persons"
          amount={summary.totalCustomers}
          type="count"
        />
      </div>

      {/* graph  */}
      <PositiveAndNegativeBarChart />

      {/* Quick Actions (Styled like mobile app) */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC]">
          Quick Actions
        </h3>

        <div className="flex items-center gap-7">
          {quickActions.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.id} className="flex flex-col items-center group">
                <button
                  type="button"
                  onClick={item.onClick}
                  className="w-14 h-14 rounded-full flex items-center justify-center bg-[#F1F5F9] dark:bg-[#334155] border border-[#E2E8F0] dark:border-[#475569] text-[#0EA5E9] dark:text-[#38BDF8] group-hover:border-[#0EA5E9] dark:group-hover:border-[#38BDF8] group-hover:bg-[#E0F2FE] dark:group-hover:bg-[#075985]/35 group-hover:scale-105 active:scale-95 transition-all shadow-xs cursor-pointer"
                  title={item.name}
                >
                  <Icon className="w-6 h-6 stroke-[2.2]" />
                </button>
                <span className="text-xs font-medium text-[#475569] dark:text-[#94A3B8] group-hover:text-[#0EA5E9] dark:group-hover:text-[#38BDF8] mt-2 text-center transition-colors">
                  {item.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Top Unsettled Transactions Section */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC]">
              Recent Unsettled Entries
            </h3>
            <p className="text-xs text-[#94A3B8]">
              High priority credit and debit entries waiting to be settled
            </p>
          </div>

          <Link
            to="/app/entries"
            className="text-xs font-semibold text-[#0EA5E9] dark:text-[#38BDF8] hover:underline flex items-center gap-1"
          >
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Unsettled List */}
        {topUnsettledTransactions.length > 0 ? (
          <div className="space-y-2">
            {topUnsettledTransactions.map((tx) => (
              <TransactionItem
                key={tx._id}
                transaction={tx}
                onSettle={(item) => setSettleCandidate(item)}
                onEdit={(item) => setEntryToEdit(item)}
              />
            ))}
          </div>
        ) : (
          <div className="p-8 rounded-xl bg-white dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] text-center space-y-2 shadow-xs">
            <div className="w-10 h-10 rounded-lg bg-[#D1FAE5] dark:bg-[#064E3B] text-[#059669] dark:text-[#34D399] mx-auto flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC]">
              No Pending Unsettled Entries
            </h3>
            <p className="text-xs text-[#94A3B8] max-w-sm mx-auto">
              All transactions have been settled. Click Add Entry to log new credit.
            </p>
            <button
              onClick={() => onOpenEntryModal()}
              className="px-3.5 py-1.5 rounded-lg bg-[#0EA5E9] text-white text-xs font-semibold inline-flex items-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Entry</span>
            </button>
          </div>
        )}
      </div>

      {/* Settle Confirmation Modal */}
      <ConfirmDialog
        isOpen={Boolean(settleCandidate)}
        onClose={() => setSettleCandidate(null)}
        onConfirm={handleConfirmSettle}
        title="Mark as Settled?"
        message={`Mark this entry of ₹${settleCandidate?.amount?.toLocaleString('en-IN')} as settled?`}
        confirmText="Mark Settled"
        type="info"
      />

      {/* Edit Entry Modal */}
      <EntryModal
        isOpen={Boolean(entryToEdit)}
        onClose={() => setEntryToEdit(null)}
        entryToEdit={entryToEdit}
      />

      {/* Email Verification Modal */}
      <VerifyEmailModal
        isOpen={isVerifyOpen}
        onClose={() => setIsVerifyOpen(false)}
        defaultEmail={user?.email || ''}
      />
    </div>
  );
};

export default Dashboard;
