import { useState, useEffect, useCallback } from "react";
import * as api from "../api/client.js";

export function useFinanceData(yearMonth) {
  const [accounts, setAccounts] = useState([]);
  const [fixedPayments, setFixedPayments] = useState([]);
  const [creditCards, setCreditCards] = useState([]);
  const [monthlyRecords, setMonthlyRecords] = useState({
    accountBalances: {},
    cardPayments: {},
  });
  const [loading, setLoading] = useState(true);

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [acc, fp, cc, mr] = await Promise.all([
        api.getAccounts(),
        api.getFixedPayments(),
        api.getCreditCards(),
        api.getMonthlyRecords(yearMonth),
      ]);
      setAccounts(acc || []);
      setFixedPayments(fp || []);
      setCreditCards(cc || []);
      setMonthlyRecords(mr || { accountBalances: {}, cardPayments: {} });
    } catch (e) {
      console.error("Failed to load data", e);
    } finally {
      setLoading(false);
    }
  }, [yearMonth]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const reloadAccounts = async () => {
    const acc = await api.getAccounts();
    setAccounts(acc || []);
  };

  const reloadFixedPayments = async () => {
    const fp = await api.getFixedPayments();
    setFixedPayments(fp || []);
  };

  const reloadCreditCards = async () => {
    const cc = await api.getCreditCards();
    setCreditCards(cc || []);
  };

  const reloadMonthly = async () => {
    const mr = await api.getMonthlyRecords(yearMonth);
    setMonthlyRecords(mr || { accountBalances: {}, cardPayments: {} });
  };

  return {
    accounts,
    fixedPayments,
    creditCards,
    monthlyRecords,
    loading,
    reloadAccounts,
    reloadFixedPayments,
    reloadCreditCards,
    reloadMonthly,
    reloadAll: loadAll,
  };
}
