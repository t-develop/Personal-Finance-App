import React, { useState, useRef, useCallback, useEffect } from "react";
import * as api from "../api/client.js";
import EmptyState from "./ui/EmptyState.jsx";

const fmt = (n) =>
  "¥" + (n || 0).toLocaleString("ja-JP", { maximumFractionDigits: 0 });

const card = {
  background: "#161b24",
  border: "1px solid #1e2530",
  borderRadius: "12px",
  padding: "20px",
  marginBottom: "16px",
};

const sectionTitle = {
  fontSize: "15px",
  fontWeight: 700,
  marginBottom: "12px",
  color: "#e4e8ef",
};

const inputRow = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "10px 0",
  borderBottom: "1px solid #1e2530",
};

const inputStyle = {
  width: "160px",
  padding: "8px 12px",
  background: "#0f1218",
  border: "1px solid #1e2530",
  borderRadius: "8px",
  color: "#e4e8ef",
  fontSize: "14px",
  fontFamily: "'DM Mono', monospace",
  textAlign: "right",
  outline: "none",
  boxSizing: "border-box",
};

export default function MonthlyTab({
  accounts,
  creditCards,
  monthlyRecords,
  yearMonth,
  reloadMonthly,
}) {
  const [localBalances, setLocalBalances] = useState({});
  const [localCards, setLocalCards] = useState({});
  const debounceRef = useRef({});

  // Sync from props when yearMonth or monthlyRecords change
  useEffect(() => {
    setLocalBalances(monthlyRecords.accountBalances || {});
    setLocalCards(monthlyRecords.cardPayments || {});
  }, [monthlyRecords, yearMonth]);

  const save = useCallback(
    (accountBalances, cardPayments) => {
      if (debounceRef.current.timer) clearTimeout(debounceRef.current.timer);
      debounceRef.current.timer = setTimeout(async () => {
        await api.saveMonthlyRecords(yearMonth, {
          accountBalances,
          cardPayments,
        });
        reloadMonthly();
      }, 800);
    },
    [yearMonth, reloadMonthly]
  );

  const handleBalanceChange = (accId, val) => {
    const updated = { ...localBalances, [accId]: parseFloat(val) || 0 };
    setLocalBalances(updated);
    save(updated, localCards);
  };

  const handleCardChange = (ccId, val) => {
    const updated = { ...localCards, [ccId]: parseFloat(val) || 0 };
    setLocalCards(updated);
    save(localBalances, updated);
  };

  return (
    <div>
      <h2 style={{ margin: "0 0 16px 0", fontSize: "18px", fontWeight: 700 }}>
        月次記録
      </h2>

      {/* Account balances */}
      <div style={card}>
        <div style={sectionTitle}>口座残高</div>
        {accounts.length === 0 ? (
          <EmptyState message="口座が登録されていません" />
        ) : (
          accounts.map((acc) => (
            <div key={acc.id} style={inputRow}>
              <span>{acc.name}</span>
              <input
                type="number"
                style={inputStyle}
                placeholder={fmt(acc.balance)}
                value={
                  localBalances[acc.id] !== undefined
                    ? localBalances[acc.id]
                    : ""
                }
                onChange={(e) => handleBalanceChange(acc.id, e.target.value)}
              />
            </div>
          ))
        )}
      </div>

      {/* Card payments */}
      <div style={card}>
        <div style={sectionTitle}>カード支払額</div>
        {creditCards.length === 0 ? (
          <EmptyState message="カードが登録されていません" />
        ) : (
          creditCards.map((cc) => (
            <div key={cc.id} style={inputRow}>
              <span>{cc.name}</span>
              <input
                type="number"
                style={inputStyle}
                placeholder="0"
                value={
                  localCards[cc.id] !== undefined ? localCards[cc.id] : ""
                }
                onChange={(e) => handleCardChange(cc.id, e.target.value)}
              />
            </div>
          ))
        )}
      </div>
    </div>
  );
}
