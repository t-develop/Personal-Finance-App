import React from "react";

const fmt = (n) =>
  "¥" + (n || 0).toLocaleString("ja-JP", { maximumFractionDigits: 0 });

const card = {
  background: "#161b24",
  border: "1px solid #1e2530",
  borderRadius: "12px",
  padding: "20px",
};

const summaryCard = (bg) => ({
  ...card,
  background: bg,
  flex: "1 1 200px",
  minWidth: 0,
});

const monoRight = {
  fontFamily: "'DM Mono', monospace",
  textAlign: "right",
  whiteSpace: "nowrap",
};

const tableStyle = {
  width: "100%",
  borderCollapse: "collapse",
  fontSize: "14px",
};

const th = {
  textAlign: "left",
  padding: "8px 12px",
  color: "#8892a4",
  fontWeight: 500,
  fontSize: "12px",
  borderBottom: "1px solid #1e2530",
};

const td = {
  padding: "8px 12px",
  borderBottom: "1px solid #1e2530",
};

const tdMono = {
  ...td,
  ...monoRight,
};

const sectionTitle = {
  fontSize: "15px",
  fontWeight: 700,
  marginBottom: "12px",
  color: "#e4e8ef",
};

export default function Dashboard({
  accounts,
  fixedPayments,
  creditCards,
  monthlyRecords,
}) {
  const accountMap = Object.fromEntries(accounts.map((a) => [a.id, a]));

  // Calculate balances: use monthly record if available, otherwise fallback to master
  const getBalance = (acc) => {
    if (
      monthlyRecords.accountBalances &&
      monthlyRecords.accountBalances[acc.id] !== undefined
    ) {
      return monthlyRecords.accountBalances[acc.id];
    }
    return acc.balance;
  };

  const totalBalance = accounts.reduce((s, a) => s + getBalance(a), 0);

  // Fixed payments grouped by account
  const deductionsByAccount = {};
  let totalFixed = 0;
  for (const fp of fixedPayments) {
    totalFixed += fp.amount || 0;
    const accId = fp.accountId || "_unset";
    if (!deductionsByAccount[accId]) deductionsByAccount[accId] = 0;
    deductionsByAccount[accId] += fp.amount || 0;
  }

  // Card payments
  let totalCard = 0;
  for (const cc of creditCards) {
    const amt =
      (monthlyRecords.cardPayments && monthlyRecords.cardPayments[cc.id]) || 0;
    totalCard += amt;
  }

  const totalExpense = totalFixed + totalCard;
  const remaining = totalBalance - totalExpense;

  return (
    <div>
      {/* Summary cards */}
      <div
        style={{
          display: "flex",
          gap: "16px",
          flexWrap: "wrap",
          marginBottom: "24px",
        }}
      >
        <div style={summaryCard("linear-gradient(135deg, #1e3a5f, #162844)")}>
          <div style={{ fontSize: "12px", color: "#8892a4", marginBottom: 4 }}>
            総残高
          </div>
          <div style={{ ...monoRight, fontSize: "24px", fontWeight: 500, textAlign: "left" }}>
            {fmt(totalBalance)}
          </div>
        </div>
        <div style={summaryCard("linear-gradient(135deg, #5f1e3a, #441628)")}>
          <div style={{ fontSize: "12px", color: "#8892a4", marginBottom: 4 }}>
            総支出予定
          </div>
          <div style={{ ...monoRight, fontSize: "24px", fontWeight: 500, textAlign: "left" }}>
            {fmt(totalExpense)}
          </div>
        </div>
        <div
          style={summaryCard(
            remaining >= 0
              ? "linear-gradient(135deg, #1e5f3a, #164428)"
              : "linear-gradient(135deg, #5f1e1e, #441616)"
          )}
        >
          <div style={{ fontSize: "12px", color: "#8892a4", marginBottom: 4 }}>
            差引残高
          </div>
          <div
            style={{
              ...monoRight,
              fontSize: "24px",
              fontWeight: 500,
              textAlign: "left",
              color: remaining >= 0 ? "#4ade80" : "#f87171",
            }}
          >
            {fmt(remaining)}
          </div>
        </div>
      </div>

      {/* Account summary table */}
      <div style={{ ...card, marginBottom: "16px" }}>
        <div style={sectionTitle}>口座別サマリー</div>
        {accounts.length === 0 ? (
          <div style={{ color: "#5a6478", fontSize: "14px" }}>
            口座が登録されていません
          </div>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table style={tableStyle}>
              <thead>
                <tr>
                  <th style={th}>口座名</th>
                  <th style={{ ...th, textAlign: "right" }}>残高</th>
                  <th style={{ ...th, textAlign: "right" }}>引落予定</th>
                  <th style={{ ...th, textAlign: "right" }}>差引</th>
                </tr>
              </thead>
              <tbody>
                {accounts.map((acc) => {
                  const bal = getBalance(acc);
                  const ded = deductionsByAccount[acc.id] || 0;
                  return (
                    <tr key={acc.id}>
                      <td style={td}>{acc.name}</td>
                      <td style={tdMono}>{fmt(bal)}</td>
                      <td style={tdMono}>{fmt(ded)}</td>
                      <td
                        style={{
                          ...tdMono,
                          color: bal - ded >= 0 ? "#4ade80" : "#f87171",
                        }}
                      >
                        {fmt(bal - ded)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Fixed payments table */}
      <div style={{ ...card, marginBottom: "16px" }}>
        <div style={sectionTitle}>固定支払い</div>
        {fixedPayments.length === 0 ? (
          <div style={{ color: "#5a6478", fontSize: "14px" }}>
            固定支払いが登録されていません
          </div>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table style={tableStyle}>
              <thead>
                <tr>
                  <th style={th}>項目名</th>
                  <th style={th}>引落口座</th>
                  <th style={{ ...th, textAlign: "right" }}>金額</th>
                </tr>
              </thead>
              <tbody>
                {fixedPayments.map((fp) => (
                  <tr key={fp.id}>
                    <td style={td}>{fp.name}</td>
                    <td style={td}>
                      {fp.accountId && accountMap[fp.accountId]
                        ? accountMap[fp.accountId].name
                        : "未設定"}
                    </td>
                    <td style={tdMono}>{fmt(fp.amount)}</td>
                  </tr>
                ))}
                <tr>
                  <td
                    style={{ ...td, fontWeight: 700, borderBottom: "none" }}
                    colSpan={2}
                  >
                    合計
                  </td>
                  <td
                    style={{ ...tdMono, fontWeight: 700, borderBottom: "none" }}
                  >
                    {fmt(totalFixed)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Card payments table */}
      <div style={card}>
        <div style={sectionTitle}>クレジットカード支払い</div>
        {creditCards.length === 0 ? (
          <div style={{ color: "#5a6478", fontSize: "14px" }}>
            カードが登録されていません
          </div>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table style={tableStyle}>
              <thead>
                <tr>
                  <th style={th}>カード名</th>
                  <th style={{ ...th, textAlign: "right" }}>今月の支払額</th>
                </tr>
              </thead>
              <tbody>
                {creditCards.map((cc) => {
                  const amt =
                    (monthlyRecords.cardPayments &&
                      monthlyRecords.cardPayments[cc.id]) ||
                    0;
                  return (
                    <tr key={cc.id}>
                      <td style={td}>{cc.name}</td>
                      <td style={tdMono}>{fmt(amt)}</td>
                    </tr>
                  );
                })}
                <tr>
                  <td style={{ ...td, fontWeight: 700, borderBottom: "none" }}>
                    合計
                  </td>
                  <td
                    style={{ ...tdMono, fontWeight: 700, borderBottom: "none" }}
                  >
                    {fmt(totalCard)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
