import { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import { initialPersons, initialTransactions } from '../data/mockData';
import { personService } from '../services/personService';
import { transactionService } from '../services/transactionService';
import { notify } from '../utils/toast';
import { formatCurrency } from '../utils/formatCurrency';
import { useAuth } from './AuthContext';

const DataContext = createContext();

export const DataProvider = ({ children }) => {
  const { isAuthenticated, token } = useAuth();

  const [persons, setPersons] = useState(() => {
    const saved = localStorage.getItem('khata_persons');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return initialPersons;
      }
    }
    return initialPersons;
  });

  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('khata_transactions');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return initialTransactions;
      }
    }
    return initialTransactions;
  });

  const [backendSummary, setBackendSummary] = useState(null);
  const [loading, setLoading] = useState(false);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('khata_persons', JSON.stringify(persons));
  }, [persons]);

  useEffect(() => {
    localStorage.setItem('khata_transactions', JSON.stringify(transactions));
  }, [transactions]);

  // Fetch from backend when authenticated
  const fetchDataFromBackend = useCallback(async () => {
    if (!isAuthenticated || !token) return;
    setLoading(true);

    try {
      // 1. Fetch persons
      const personRes = await personService.getAll().catch(() => null);
      if (personRes && personRes.success && Array.isArray(personRes.persons)) {
        if (personRes.persons.length > 0) {
          setPersons(personRes.persons);
        }
      }

      // 2. Fetch active transactions
      const txRes = await transactionService.getAll().catch(() => null);
      const settledRes = await transactionService.getSettled().catch(() => null);

      let allTx = [];
      if (txRes && txRes.success && Array.isArray(txRes.entries)) {
        allTx = [...txRes.entries];
      }
      if (settledRes && settledRes.success && Array.isArray(settledRes.settledTransaction)) {
        allTx = [...allTx, ...settledRes.settledTransaction];
      }

      if (allTx.length > 0) {
        setTransactions(allTx);
      }

      // 3. Fetch summary
      const summaryRes = await transactionService.getSummary().catch(() => null);
      if (summaryRes && summaryRes.success && summaryRes.summary) {
        setBackendSummary(summaryRes.summary);
      }
    } catch {
      // Backend request error - fallback quietly to state
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated, token]);

  useEffect(() => {
    if (!isAuthenticated || !token) return;

    let isMounted = true;
    const load = async () => {
      try {
        const personRes = await personService.getAll().catch(() => null);
        if (isMounted && personRes && personRes.success && Array.isArray(personRes.persons) && personRes.persons.length > 0) {
          setPersons(personRes.persons);
        }

        const txRes = await transactionService.getAll().catch(() => null);
        const settledRes = await transactionService.getSettled().catch(() => null);

        let allTx = [];
        if (txRes && txRes.success && Array.isArray(txRes.entries)) {
          allTx = [...txRes.entries];
        }
        if (settledRes && settledRes.success && Array.isArray(settledRes.settledTransaction)) {
          allTx = [...allTx, ...settledRes.settledTransaction];
        }

        if (isMounted && allTx.length > 0) {
          setTransactions(allTx);
        }

        const summaryRes = await transactionService.getSummary().catch(() => null);
        if (isMounted && summaryRes && summaryRes.success && summaryRes.summary) {
          setBackendSummary(summaryRes.summary);
        }
      } catch {
        // Fallback
      }
    };

    load();

    return () => {
      isMounted = false;
    };
  }, [isAuthenticated, token]);

  // Recalculate a person's balance from active transactions
  const recalculatePersonBalance = (personId, currentTransactions = transactions) => {
    const personTxList = currentTransactions.filter(
      (t) => (t.personId === personId || t.personId?._id === personId) && !t.isSettled
    );

    let totalGet = 0;
    let totalGive = 0;

    personTxList.forEach((t) => {
      const amt = Number(t.amount) || 0;
      if (t.type === 'get') {
        totalGet += amt;
      } else if (t.type === 'give') {
        totalGive += amt;
      }
    });

    const netBalance = totalGet - totalGive;
    return { totalGet, totalGive, netBalance };
  };

  // KPI Summary calculation
  const summary = useMemo(() => {
    if (backendSummary) {
      return {
        youWillGet: backendSummary.youWillGet || 0,
        youWillGive: backendSummary.youWillGive || 0,
        netTotal: (backendSummary.youWillGet || 0) - (backendSummary.youWillGive || 0),
        totalCustomers: backendSummary.totalCustomers ?? persons.length,
        unsettledCount: transactions.filter((t) => !t.isSettled).length,
      };
    }

    const activeTx = transactions.filter((t) => !t.isSettled);
    let youWillGet = 0;
    let youWillGive = 0;

    activeTx.forEach((t) => {
      const amt = Number(t.amount) || 0;
      if (t.type === 'get') {
        youWillGet += amt;
      } else if (t.type === 'give') {
        youWillGive += amt;
      }
    });

    return {
      youWillGet,
      youWillGive,
      netTotal: youWillGet - youWillGive,
      totalCustomers: persons.length,
      unsettledCount: activeTx.length,
    };
  }, [transactions, persons, backendSummary]);

  // Active (unsettled) transactions list
  const unsettledTransactions = useMemo(() => {
    return transactions
      .filter((t) => !t.isSettled)
      .sort((a, b) => new Date(b.date || b.createdAt) - new Date(a.date || a.createdAt));
  }, [transactions]);

  // Top 5 unsettled transactions
  const topUnsettledTransactions = useMemo(() => {
    return unsettledTransactions.slice(0, 5);
  }, [unsettledTransactions]);

  // Settled transactions list
  const settledTransactions = useMemo(() => {
    return transactions
      .filter((t) => t.isSettled)
      .sort((a, b) => new Date(b.settledDate || b.updatedAt) - new Date(a.settledDate || a.updatedAt));
  }, [transactions]);

  // Helper: Get person by ID
  const getPersonById = (id) => {
    return persons.find((p) => p._id === id || p.id === id);
  };

  // Helper: Get transactions for a single person
  const getTransactionsForPerson = (personId) => {
    const personTx = transactions.filter(
      (t) => t.personId === personId || t.personId?._id === personId
    );
    return {
      active: personTx
        .filter((t) => !t.isSettled)
        .sort((a, b) => new Date(b.date || b.createdAt) - new Date(a.date || a.createdAt)),
      settled: personTx
        .filter((t) => t.isSettled)
        .sort((a, b) => new Date(b.settledDate || b.date) - new Date(a.settledDate || a.date)),
    };
  };

  // CRUD: Add Person
  const addPerson = async ({ name, phone, address, profileImage }) => {
    let createdPerson = null;

    try {
      const res = await personService.create({ name, phone, address });
      if (res && res.success && res.person) {
        createdPerson = res.person;
      }
    } catch {
      // Fallback local
    }

    if (!createdPerson) {
      createdPerson = {
        _id: 'per_' + Date.now(),
        name: name.trim(),
        phone: phone ? phone.trim() : '',
        address: address ? address.trim() : '',
        profileImage: { url: profileImage || '' },
        totalGet: 0,
        totalGive: 0,
        netBalance: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
    }

    setPersons((prev) => [createdPerson, ...prev]);

    notify.success(
      'Customer Added',
      `${createdPerson.name} was added to your ledger directory.`
    );

    return createdPerson;
  };

  // CRUD: Update Person
  const updatePerson = async (personId, updatedFields) => {
    try {
      await personService.update(personId, updatedFields);
    } catch {
      // Fallback local
    }

    setPersons((prev) =>
      prev.map((p) => {
        if (p._id === personId) {
          return {
            ...p,
            ...updatedFields,
            updatedAt: new Date().toISOString(),
          };
        }
        return p;
      })
    );

    notify.success(
      'Customer Updated',
      `Changes saved for ${updatedFields.name || 'customer'}.`
    );
  };

  // CRUD: Delete Person
  const deletePerson = async (personId) => {
    const targetPerson = persons.find((p) => p._id === personId);
    const targetName = targetPerson ? targetPerson.name : 'Customer';

    try {
      await personService.delete(personId);
    } catch {
      // Fallback local
    }

    setPersons((prev) => prev.filter((p) => p._id !== personId));
    setTransactions((prev) => prev.filter((t) => t.personId !== personId && t.personId?._id !== personId));

    notify.error(
      'Person Deleted',
      `${targetName} and all associated entries were deleted.`
    );
  };

  // CRUD: Add Transaction
  const addTransaction = async ({ personId, type, amount, note, date }) => {
    const numericAmount = Math.abs(Number(amount));
    let newTx = null;

    try {
      const res = await transactionService.create({
        personId,
        type,
        amount: numericAmount,
        note,
        date,
      });
      if (res && res.success && res.transaction) {
        newTx = res.transaction;
      }
    } catch {
      // Fallback local
    }

    if (!newTx) {
      newTx = {
        _id: 'tx_' + Date.now(),
        personId,
        type,
        amount: numericAmount,
        note: note || (type === 'get' ? 'Credit entry' : 'Debit entry'),
        date: date ? new Date(date).toISOString() : new Date().toISOString(),
        isSettled: false,
        createdAt: new Date().toISOString(),
      };
    }

    const nextTransactions = [newTx, ...transactions];
    setTransactions(nextTransactions);

    // Sync updated person balance
    const updatedBalance = recalculatePersonBalance(personId, nextTransactions);
    setPersons((prev) =>
      prev.map((p) =>
        p._id === personId
          ? {
              ...p,
              ...updatedBalance,
              updatedAt: new Date().toISOString(),
            }
          : p
      )
    );

    const person = persons.find((p) => p._id === personId);
    const personName = person ? person.name : 'Customer';

    notify.success(
      'Entry Recorded',
      `${type === 'get' ? 'You will get' : 'You will give'} ${formatCurrency(numericAmount)} for ${personName}.`
    );

    return newTx;
  };

  // CRUD: Settle Transaction
  const settleTransaction = async (transactionId) => {
    const targetTx = transactions.find((t) => t._id === transactionId);
    if (!targetTx) return;

    try {
      await transactionService.settle(transactionId);
    } catch {
      // Fallback local
    }

    const settledDate = new Date().toISOString();
    const nextTransactions = transactions.map((t) =>
      t._id === transactionId
        ? {
            ...t,
            isSettled: true,
            settledDate,
            updatedAt: settledDate,
          }
        : t
    );

    setTransactions(nextTransactions);

    const pid = targetTx.personId?._id || targetTx.personId;
    const updatedBalance = recalculatePersonBalance(pid, nextTransactions);
    setPersons((prev) =>
      prev.map((p) =>
        p._id === pid
          ? {
              ...p,
              ...updatedBalance,
              updatedAt: new Date().toISOString(),
            }
          : p
      )
    );

    const person = persons.find((p) => p._id === pid);
    const personName = person ? person.name : 'Customer';

    notify.success(
      'Transaction Settled',
      `Payment of ${formatCurrency(targetTx.amount)} for ${personName} was marked as settled.`
    );
  };

  // CRUD: Update Transaction
  const updateTransaction = async (transactionId, { type, amount, note, date }) => {
    const targetTx = transactions.find((t) => t._id === transactionId);
    if (!targetTx) return;

    const numericAmount = Math.abs(Number(amount));

    try {
      await transactionService.update(transactionId, {
        type,
        amount: numericAmount,
        note,
        date,
      });
    } catch {
      // Fallback local
    }

    const nextTransactions = transactions.map((t) =>
      t._id === transactionId
        ? {
            ...t,
            type,
            amount: numericAmount,
            note: note || t.note,
            date: date ? new Date(date).toISOString() : t.date,
            updatedAt: new Date().toISOString(),
          }
        : t
    );

    setTransactions(nextTransactions);

    const pid = targetTx.personId?._id || targetTx.personId;
    const updatedBalance = recalculatePersonBalance(pid, nextTransactions);
    setPersons((prev) =>
      prev.map((p) =>
        p._id === pid
          ? {
              ...p,
              ...updatedBalance,
              updatedAt: new Date().toISOString(),
            }
          : p
      )
    );

    notify.success(
      'Transaction Updated',
      `Entry updated to ${type === 'get' ? 'You Will Get' : 'You Will Give'} ${formatCurrency(numericAmount)}.`
    );
  };

  // Reset to initial demo data
  const resetDemoData = () => {
    setPersons(initialPersons);
    setTransactions(initialTransactions);
    setBackendSummary(null);
    localStorage.setItem('khata_persons', JSON.stringify(initialPersons));
    localStorage.setItem('khata_transactions', JSON.stringify(initialTransactions));

    notify.info(
      'Demo Data Restored',
      'All customer ledgers reset to initial demo state.'
    );
  };

  return (
    <DataContext.Provider
      value={{
        persons,
        transactions,
        unsettledTransactions,
        topUnsettledTransactions,
        settledTransactions,
        summary,
        loading,
        getPersonById,
        getTransactionsForPerson,
        addPerson,
        updatePerson,
        deletePerson,
        addTransaction,
        settleTransaction,
        updateTransaction,
        resetDemoData,
        refreshData: fetchDataFromBackend,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

export default DataContext;
