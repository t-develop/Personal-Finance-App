import React, { useState } from "react";
import * as api from "../api/client.js";
import Modal from "./ui/Modal.jsx";
import InputField from "./ui/InputField.jsx";
import SelectField from "./ui/SelectField.jsx";
import EmptyState from "./ui/EmptyState.jsx";

const fmt = (n) =>
  "¥" + (n || 0).toLocaleString("ja-JP", { maximumFractionDigits: 0 });

const card = {
  background: "#161b24",
  border: "1px solid #1e2530",
  borderRadius: "12px",
  padding: "16px 20px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
};

const btnAdd = {
  background: "#3b82f6",
  color: "#fff",
  border: "none",
  borderRadius: "8px",
  padding: "8px 16px",
  cursor: "pointer",
  fontSize: "14px",
  fontFamily: "'Noto Sans JP', sans-serif",
  fontWeight: 500,
};

const btnSmall = {
  background: "transparent",
  border: "none",
  cursor: "pointer",
  fontSize: "13px",
  fontFamily: "'Noto Sans JP', sans-serif",
  padding: "4px 8px",
  borderRadius: "4px",
};

export default function FixedPaymentsTab({ fixedPayments, accounts, reload }) {
  const [modal, setModal] = useState(null);
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [accountId, setAccountId] = useState("");

  const accountMap = Object.fromEntries(accounts.map((a) => [a.id, a]));

  const accountOptions = [
    { value: "", label: "未設定" },
    ...accounts.map((a) => ({ value: a.id, label: a.name })),
  ];

  const openAdd = () => {
    setName("");
    setAmount("");
    setAccountId("");
    setModal({ mode: "add" });
  };

  const openEdit = (item) => {
    setName(item.name);
    setAmount(String(item.amount));
    setAccountId(item.accountId || "");
    setModal({ mode: "edit", item });
  };

  const handleSubmit = async () => {
    const body = { name, amount: parseFloat(amount) || 0, accountId };
    if (modal.mode === "add") {
      await api.createFixedPayment(body);
    } else {
      await api.updateFixedPayment(modal.item.id, body);
    }
    setModal(null);
    reload();
  };

  const handleDelete = async (id) => {
    if (!confirm("この固定支払いを削除しますか？")) return;
    await api.deleteFixedPayment(id);
    reload();
  };

  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "16px",
        }}
      >
        <h2 style={{ margin: 0, fontSize: "18px", fontWeight: 700 }}>固定支払い管理</h2>
        <button style={btnAdd} onClick={openAdd}>
          + 追加
        </button>
      </div>

      {fixedPayments.length === 0 ? (
        <EmptyState message="固定支払いが登録されていません" />
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {fixedPayments.map((fp) => (
            <div key={fp.id} style={card}>
              <div>
                <div style={{ fontWeight: 500, marginBottom: 2 }}>{fp.name}</div>
                <div style={{ fontSize: "12px", color: "#8892a4" }}>
                  {fp.accountId && accountMap[fp.accountId]
                    ? accountMap[fp.accountId].name
                    : "引落口座: 未設定"}
                </div>
                <div
                  style={{
                    fontFamily: "'DM Mono', monospace",
                    fontSize: "18px",
                    color: "#f9a8d4",
                    marginTop: 4,
                  }}
                >
                  {fmt(fp.amount)}
                </div>
              </div>
              <div style={{ display: "flex", gap: "4px" }}>
                <button
                  style={{ ...btnSmall, color: "#93c5fd" }}
                  onClick={() => openEdit(fp)}
                >
                  編集
                </button>
                <button
                  style={{ ...btnSmall, color: "#f87171" }}
                  onClick={() => handleDelete(fp.id)}
                >
                  削除
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal
        open={modal !== null}
        title={modal?.mode === "add" ? "固定支払いを追加" : "固定支払いを編集"}
        onClose={() => setModal(null)}
        onSubmit={handleSubmit}
      >
        <InputField label="項目名" value={name} onChange={setName} placeholder="例: 家賃" />
        <InputField
          label="金額"
          type="number"
          value={amount}
          onChange={setAmount}
          placeholder="0"
          mono
        />
        <SelectField
          label="引落口座"
          value={accountId}
          onChange={setAccountId}
          options={accountOptions}
        />
      </Modal>
    </div>
  );
}
