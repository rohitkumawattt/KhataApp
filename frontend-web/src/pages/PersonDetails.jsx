import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Phone,
  MapPin,
  Edit2,
  Trash2,
  Plus,
  CheckCircle2,
  ArrowDownLeft,
  ArrowUpRight,
  Clock,
  AlertCircle,
  Receipt,
} from 'lucide-react';
import { useData } from '../context/DataContext';
import { formatCurrency, formatDate } from '../utils/formatCurrency';
import { PersonModal } from '../components/PersonModal';
import { EntryModal } from '../components/EntryModal';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { TransactionItem } from '../components/TransactionItem';

export const PersonDetails = () => {
  const { personId } = useParams();
  const navigate = useNavigate();
  const { getPersonById, getTransactionsForPerson, deletePerson, settleTransaction } = useData();

  const person = getPersonById(personId);
  const { active, settled } = getTransactionsForPerson(personId);

  const [activeTab, setActiveTab] = useState('active'); // 'active' | 'settled'
  const [isEditPersonOpen, setIsEditPersonOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isAddEntryOpen, setIsAddEntryOpen] = useState(false);
  const [entryToEdit, setEntryToEdit] = useState(null);
  const [settleCandidate, setSettleCandidate] = useState(null);

  if (!person) {
    return (
      <div className="p-8 text-center space-y-3">
        <div className="w-12 h-12 rounded-xl bg-red-50 dark:bg-red-950/40 text-red-500 mx-auto flex items-center justify-center">
          <AlertCircle className="w-6 h-6" />
        </div>
        <h2 className="text-lg font-bold text-[#0F172A] dark:text-[#F8FAFC]">
          Customer Not Found
        </h2>
        <p className="text-xs text-[#94A3B8]">
          This customer profile may have been deleted or does not exist.
        </p>
        <button
          onClick={() => navigate('/app/persons')}
          className="px-4 py-2 rounded-xl bg-[#0EA5E9] text-white font-semibold text-xs inline-flex items-center gap-1.5"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Customers</span>
        </button>
      </div>
    );
  }

  const handleDeleteConfirm = async () => {
    await deletePerson(person._id);
    navigate('/app/persons');
  };

  const handleSettleConfirm = async () => {
    if (settleCandidate) {
      await settleTransaction(settleCandidate._id);
      setSettleCandidate(null);
    }
  };

  const isNetPositive = person.netBalance > 0;
  const isNetNegative = person.netBalance < 0;
  const isSettled = person.netBalance === 0;

  return (
    <div className="space-y-5">
      {/* Back Button */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => navigate('/app/persons')}
          className="p-1.5 rounded-lg text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-[#F8FAFC] hover:bg-[#F1F5F9] dark:hover:bg-[#334155] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <span className="text-xs text-[#94A3B8]">
          Customers / <span className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">{person.name}</span>
        </span>
      </div>

      {/* Profile Header Card */}
      <div className="p-5 rounded-2xl bg-white dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-14 h-14 rounded-xl overflow-hidden bg-[#E0F2FE] dark:bg-[#075985] text-[#0EA5E9] dark:text-[#38BDF8] flex items-center justify-center font-bold text-lg flex-shrink-0">
            {person.profileImage?.url ? (
              <img
                src={person.profileImage.url}
                alt={person.name}
                className="w-full h-full object-cover"
              />
            ) : (
              person.name.charAt(0)
            )}
          </div>

          <div className="space-y-0.5">
            <h1 className="text-xl font-bold text-[#0F172A] dark:text-[#F8FAFC]">
              {person.name}
            </h1>

            {person.phone && (
              <a
                href={`tel:${person.phone}`}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#0EA5E9] dark:text-[#38BDF8] hover:underline"
              >
                <Phone className="w-3 h-3" />
                <span>{person.phone}</span>
              </a>
            )}

            {person.address && (
              <p className="text-xs text-[#94A3B8] flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                <span>{person.address}</span>
              </p>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 pt-3 md:pt-0 border-t md:border-t-0 border-[#E2E8F0] dark:border-[#334155]">
          <button
            onClick={() => setIsEditPersonOpen(true)}
            className="px-3 py-1.5 rounded-xl bg-[#F1F5F9] dark:bg-[#334155] hover:bg-[#E2E8F0] text-[#0F172A] dark:text-[#F8FAFC] text-xs font-semibold flex items-center gap-1.5 transition-colors"
          >
            <Edit2 className="w-3.5 h-3.5" />
            <span>Edit</span>
          </button>

          <button
            onClick={() => setIsDeleteModalOpen(true)}
            className="p-1.5 rounded-xl bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400 hover:bg-red-100 transition-colors"
            title="Delete customer"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={() => setIsAddEntryOpen(true)}
            className="px-3.5 py-1.5 rounded-xl bg-[#0EA5E9] hover:bg-[#0284C7] dark:bg-[#38BDF8] dark:hover:bg-[#0EA5E9] text-white dark:text-[#0F172A] font-semibold text-xs flex items-center gap-1.5 transition-colors shadow-xs ml-auto md:ml-0"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Entry</span>
          </button>
        </div>
      </div>

      {/* Balance Breakdown Section */}
      <div className="space-y-3">
        {/* Full-width Net Balance Banner */}
        <div
          className={`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
            isNetPositive
              ? 'bg-[#D1FAE5] dark:bg-[#064E3B] border-[#A7F3D0] dark:border-[#065F46] text-[#065F46] dark:text-[#D1FAE5]'
              : isNetNegative
              ? 'bg-[#FFE4E6] dark:bg-[#881337] border-[#FECDD3] dark:border-[#9F1239] text-[#9F1239] dark:text-[#FFE4E6]'
              : 'bg-[#F1F5F9] dark:bg-[#334155] border-[#E2E8F0] dark:border-[#475569] text-[#475569] dark:text-[#F8FAFC]'
          }`}
        >
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider block">
              Net Balance
            </span>
            <div className="flex items-baseline gap-2 mt-0.5">
              <span className="text-2xl sm:text-3xl font-bold tabular-nums">
                {isNetPositive && '+'}
                {isNetNegative && '-'}
                {formatCurrency(Math.abs(person.netBalance))}
              </span>
              <span className="text-xs font-medium">
                {isNetPositive
                  ? '(Lena Hai - You Will Receive)'
                  : isNetNegative
                  ? '(Dena Hai - You Will Give)'
                  : '(Settled - ₹0)'}
              </span>
            </div>
          </div>

          <div>
            {isSettled ? (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white/50 dark:bg-black/20 text-xs font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#059669] dark:text-[#34D399]" />
                Account Settled
              </span>
            ) : (
              <button
                onClick={() => setIsAddEntryOpen(true)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold text-white ${
                  isNetPositive ? 'bg-[#059669]' : 'bg-[#E11D48]'
                }`}
              >
                Record Payment
              </button>
            )}
          </div>
        </div>

        {/* Dual Side-by-Side Cards: You Will Get vs You Will Give */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="p-4 rounded-xl bg-white dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] shadow-xs flex items-center justify-between">
            <div>
              <span className="text-xs font-semibold uppercase text-[#059669] dark:text-[#34D399]">
                Total You Will Get (Lena)
              </span>
              <p className="text-xl font-bold tabular-nums text-[#059669] dark:text-[#34D399] mt-0.5">
                {formatCurrency(person.totalGet)}
              </p>
            </div>
            <div className="w-8 h-8 rounded-lg bg-[#D1FAE5] dark:bg-[#064E3B] text-[#059669] dark:text-[#34D399] flex items-center justify-center">
              <ArrowDownLeft className="w-4 h-4" />
            </div>
          </div>

          <div className="p-4 rounded-xl bg-white dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] shadow-xs flex items-center justify-between">
            <div>
              <span className="text-xs font-semibold uppercase text-[#E11D48] dark:text-[#FB7185]">
                Total You Will Give (Dena)
              </span>
              <p className="text-xl font-bold tabular-nums text-[#E11D48] dark:text-[#FB7185] mt-0.5">
                {formatCurrency(person.totalGive)}
              </p>
            </div>
            <div className="w-8 h-8 rounded-lg bg-[#FFE4E6] dark:bg-[#881337] text-[#E11D48] dark:text-[#FB7185] flex items-center justify-center">
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>

      {/* Ledger History Tabs */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 border-b border-[#E2E8F0] dark:border-[#334155] pb-2">
          <button
            onClick={() => setActiveTab('active')}
            className={`pb-2 text-xs font-bold flex items-center gap-1.5 border-b-2 transition-colors ${
              activeTab === 'active'
                ? 'border-[#0EA5E9] dark:border-[#38BDF8] text-[#0EA5E9] dark:text-[#38BDF8]'
                : 'border-transparent text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-[#F8FAFC]'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>Active Entries ({active.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('settled')}
            className={`pb-2 text-xs font-bold flex items-center gap-1.5 border-b-2 transition-colors ${
              activeTab === 'settled'
                ? 'border-[#0EA5E9] dark:border-[#38BDF8] text-[#0EA5E9] dark:text-[#38BDF8]'
                : 'border-transparent text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-[#F8FAFC]'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Settled History ({settled.length})</span>
          </button>
        </div>

        {/* Tab 1: Active Entries */}
        {activeTab === 'active' && (
          <div className="space-y-2">
            {active.length > 0 ? (
              active.map((tx) => (
                <TransactionItem
                  key={tx._id}
                  transaction={tx}
                  showPersonInfo={false}
                  onSettle={(item) => setSettleCandidate(item)}
                  onEdit={(item) => setEntryToEdit(item)}
                />
              ))
            ) : (
              <div className="p-8 rounded-xl bg-white dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] text-center space-y-2 shadow-xs">
                <CheckCircle2 className="w-6 h-6 text-[#059669] dark:text-[#34D399] mx-auto" />
                <h4 className="text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                  No Pending Unsettled Entries
                </h4>
                <p className="text-xs text-[#94A3B8]">
                  All entries for {person.name} are settled.
                </p>
                <button
                  onClick={() => setIsAddEntryOpen(true)}
                  className="px-3.5 py-1.5 rounded-lg bg-[#0EA5E9] text-white text-xs font-semibold inline-flex items-center gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Entry</span>
                </button>
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Settled History */}
        {activeTab === 'settled' && (
          <div className="space-y-2">
            {settled.length > 0 ? (
              settled.map((tx) => (
                <div
                  key={tx._id}
                  className="p-3.5 rounded-xl bg-white dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] flex flex-col sm:flex-row sm:items-center justify-between gap-2 shadow-xs opacity-85"
                >
                  <div className="flex items-start gap-2.5">
                    <div className="w-7 h-7 rounded-full bg-[#D1FAE5] dark:bg-[#064E3B] text-[#059669] dark:text-[#34D399] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                        {tx.note || 'Settled transaction'}
                      </h4>
                      <p className="text-[11px] text-[#94A3B8]">
                        Settled on {formatDate(tx.settledDate || tx.updatedAt)}
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-sm font-bold tabular-nums text-[#94A3B8] line-through">
                      {formatCurrency(tx.amount)}
                    </span>
                    <span className="text-[10px] text-[#059669] dark:text-[#34D399] font-semibold uppercase block">
                      Settled ({tx.type === 'get' ? 'Received' : 'Paid'})
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-8 rounded-xl bg-white dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] text-center space-y-1 shadow-xs">
                <Receipt className="w-6 h-6 text-[#94A3B8] mx-auto" />
                <h4 className="text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                  No Past Settled Transactions
                </h4>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Edit Person Modal */}
      <PersonModal
        isOpen={isEditPersonOpen}
        onClose={() => setIsEditPersonOpen(false)}
        personToEdit={person}
      />

      {/* Add / Edit Entry Modal */}
      <EntryModal
        isOpen={isAddEntryOpen || Boolean(entryToEdit)}
        onClose={() => {
          setIsAddEntryOpen(false);
          setEntryToEdit(null);
        }}
        initialPersonId={person._id}
        entryToEdit={entryToEdit}
      />

      {/* Settle Dialog */}
      <ConfirmDialog
        isOpen={Boolean(settleCandidate)}
        onClose={() => setSettleCandidate(null)}
        onConfirm={handleSettleConfirm}
        title="Mark Entry as Settled?"
        message={`Mark this entry of ₹${settleCandidate?.amount?.toLocaleString('en-IN')} as settled?`}
        confirmText="Mark Settled"
        type="info"
      />

      {/* Delete Dialog */}
      <ConfirmDialog
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleDeleteConfirm}
        title={`Delete "${person.name}"?`}
        message={`Delete this customer and all linked ledger transactions?`}
        confirmText="Delete Customer"
        type="danger"
      />
    </div>
  );
};

export default PersonDetails;
