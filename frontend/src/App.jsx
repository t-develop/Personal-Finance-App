import React, { useState, useEffect } from "react";
import { getMe } from "./api/client.js";
import { useFinanceData } from "./hooks/useFinanceData.js";
import Dashboard from "./components/Dashboard.jsx";
import AccountsTab from "./components/AccountsTab.jsx";
import FixedPaymentsTab from "./components/FixedPaymentsTab.jsx";
import CreditCardsTab from "./components/CreditCardsTab.jsx";
import MonthlyTab from "./components/MonthlyTab.jsx";

const TABS = [
  { id: "dashboard", label: "ダッシュボード" },
  { id: "accounts", label: "口座" },
  { id: "fixed", label: "固定支払い" },
  { id: "cards", label: "カード" },
  { id: "monthly", label: "月次記録" },
];

function getDefaultYearMonth() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

function shiftMonth(ym, delta) {
  const [y, m] = ym.split("-").map(Number);
  const d = new Date(y, m - 1 + delta, 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

const globalStyles = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html, body, #root { height: 100%; }
  body {
    background: #0f1218;
    color: #e4e8ef;
    font-family: 'Noto Sans JP', sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  input::-webkit-outer-spin-button,
  input::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }
  input[type=number] { -moz-appearance: textfield; }
  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: #2a3040; border-radius: 3px; }
`;

const sidebarStyle = {
  width: "240px",
  background: "#0b0e14",
  borderRight: "1px solid #1e2530",
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  flexShrink: 0,
  height: "100vh",
  position: "fixed",
  left: 0,
  top: 0,
  zIndex: 100,
};

const navBtn = (active) => ({
  display: "block",
  width: "100%",
  padding: "12px 20px",
  border: "none",
  background: active ? "#161b24" : "transparent",
  color: active ? "#e4e8ef" : "#8892a4",
  textAlign: "left",
  cursor: "pointer",
  fontSize: "14px",
  fontFamily: "'Noto Sans JP', sans-serif",
  fontWeight: active ? 700 : 400,
  borderLeft: active ? "3px solid #3b82f6" : "3px solid transparent",
});

const monthSelector = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "12px 16px",
  borderTop: "1px solid #1e2530",
};

const monthBtn = {
  background: "transparent",
  border: "none",
  color: "#8892a4",
  cursor: "pointer",
  fontSize: "18px",
  padding: "4px 8px",
  fontFamily: "'Noto Sans JP', sans-serif",
};

const hamburger = {
  position: "fixed",
  top: "12px",
  left: "12px",
  zIndex: 200,
  background: "#161b24",
  border: "1px solid #1e2530",
  borderRadius: "8px",
  padding: "8px 10px",
  cursor: "pointer",
  color: "#e4e8ef",
  fontSize: "20px",
  lineHeight: 1,
};

const overlay = {
  position: "fixed",
  inset: 0,
  background: "rgba(0,0,0,0.5)",
  zIndex: 90,
};

export default function App() {
  const [tab, setTab] = useState("dashboard");
  const [yearMonth, setYearMonth] = useState(getDefaultYearMonth);
  const [user, setUser] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  const data = useFinanceData(yearMonth);

  useEffect(() => {
    getMe()
      .then(setUser)
      .catch(() => {});
  }, []);

  useEffect(() => {
    const handler = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);

  const handleTabClick = (id) => {
    setTab(id);
    if (isMobile) setMenuOpen(false);
  };

  const ymLabel = (() => {
    const [y, m] = yearMonth.split("-");
    return `${y}年${parseInt(m)}月`;
  })();

  const sidebarContent = (
    <>
      <div>
        <div
          style={{
            padding: "20px",
            fontSize: "16px",
            fontWeight: 700,
            borderBottom: "1px solid #1e2530",
          }}
        >
          家計管理
        </div>
        <nav style={{ marginTop: "8px" }}>
          {TABS.map((t) => (
            <button
              key={t.id}
              style={navBtn(tab === t.id)}
              onClick={() => handleTabClick(t.id)}
            >
              {t.label}
            </button>
          ))}
        </nav>
      </div>
      <div>
        <div style={monthSelector}>
          <button
            style={monthBtn}
            onClick={() => setYearMonth((ym) => shiftMonth(ym, -1))}
          >
            ‹
          </button>
          <span style={{ fontSize: "13px", fontWeight: 500 }}>{ymLabel}</span>
          <button
            style={monthBtn}
            onClick={() => setYearMonth((ym) => shiftMonth(ym, 1))}
          >
            ›
          </button>
        </div>
        {user && (
          <div
            style={{
              padding: "12px 20px",
              borderTop: "1px solid #1e2530",
              fontSize: "12px",
              color: "#8892a4",
            }}
          >
            <div style={{ marginBottom: 4 }}>{user.userDetails}</div>
            <a
              href="/.auth/logout"
              style={{ color: "#5a6478", textDecoration: "none" }}
            >
              ログアウト
            </a>
          </div>
        )}
      </div>
    </>
  );

  const renderContent = () => {
    if (data.loading) {
      return (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            height: "200px",
            color: "#5a6478",
          }}
        >
          読み込み中...
        </div>
      );
    }
    switch (tab) {
      case "dashboard":
        return (
          <Dashboard
            accounts={data.accounts}
            fixedPayments={data.fixedPayments}
            creditCards={data.creditCards}
            monthlyRecords={data.monthlyRecords}
          />
        );
      case "accounts":
        return (
          <AccountsTab
            accounts={data.accounts}
            reload={data.reloadAccounts}
          />
        );
      case "fixed":
        return (
          <FixedPaymentsTab
            fixedPayments={data.fixedPayments}
            accounts={data.accounts}
            reload={data.reloadFixedPayments}
          />
        );
      case "cards":
        return (
          <CreditCardsTab
            creditCards={data.creditCards}
            reload={data.reloadCreditCards}
          />
        );
      case "monthly":
        return (
          <MonthlyTab
            accounts={data.accounts}
            creditCards={data.creditCards}
            monthlyRecords={data.monthlyRecords}
            yearMonth={yearMonth}
            reloadMonthly={data.reloadMonthly}
          />
        );
      default:
        return null;
    }
  };

  return (
    <>
      <style>{globalStyles}</style>

      {/* Mobile hamburger */}
      {isMobile && (
        <button style={hamburger} onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </button>
      )}

      {/* Mobile overlay */}
      {isMobile && menuOpen && (
        <div style={overlay} onClick={() => setMenuOpen(false)} />
      )}

      {/* Sidebar */}
      {(!isMobile || menuOpen) && (
        <div
          style={{
            ...sidebarStyle,
            ...(isMobile ? { boxShadow: "4px 0 24px rgba(0,0,0,0.5)" } : {}),
          }}
        >
          {sidebarContent}
        </div>
      )}

      {/* Main content */}
      <main
        style={{
          marginLeft: isMobile ? 0 : "240px",
          padding: isMobile ? "60px 16px 24px" : "24px 32px",
          minHeight: "100vh",
        }}
      >
        {renderContent()}
      </main>
    </>
  );
}
