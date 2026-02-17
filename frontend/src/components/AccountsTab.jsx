import React, { useState } from "react";
import * as api from "../api/client.js";
import Modal from "./ui/Modal.jsx";
import InputField from "./ui/InputField.jsx";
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

export default function AccountsTab({ accounts, reload }) {
  const [modal, setModal] = useState(null); // null | { mode: 'add' | 'edit', item? }
  const [name, setName] = useState("");
  const [balance, setBalance] = useState("");

  const openAdd = () => {
    setName("");
    setBalance("");
    setModal({ mode: "add" });
  };

  const openEdit = (item) => {
    setName(item.name);
    setBalance(String(item.balance));
    setModal({ mode: "edit", item });
  };

  const handleSubmit = async () => {
    const body = { name, balance: parseFloat(balance) || 0 };
    if (modal.mode === "add") {
      await api.createAccount(body);
    } else {
      await api.updateAccount(modal.item.id, body);
    }
    setModal(null);
    reload();
  };

  const handleDelete = async (id) => {
    if (!confirm("この口座を削除しますか？関連する固定支払いの引落口座設定がクリアされます。")) return;
    await api.deleteAccount(id);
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
        <h2 style={{ margin: 0, fontSize: "18px", fontWeight: 700 }}>口座管理</h2>
        <button style={btnAdd} onClick={openAdd}>
          + 追加
        </button>
      </div>

      {accounts.length === 0 ? (
        <EmptyState message="口座が登録されていません" />
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {accounts.map((acc) => (
            <div key={acc.id} style={card}>
              <div>
                <div style={{ fontWeight: 500, marginBottom: 2 }}>{acc.name}</div>
                <div
                  style={{
                    fontFamily: "'DM Mono', monospace",
                    fontSize: "18px",
                    color: "#93c5fd",
                  }}
                >
                  {fmt(acc.balance)}
                </div>
              </div>
              <div style={{ display: "flex", gap: "4px" }}>
                <button
                  style={{ ...btnSmall, color: "#93c5fd" }}
                  onClick={() => openEdit(acc)}
                >
                  編集
                </button>
                <button
                  style={{ ...btnSmall, color: "#f87171" }}
                  onClick={() => handleDelete(acc.id)}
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
        title={modal?.mode === "add" ? "口座を追加" : "口座を編集"}
        onClose={() => setModal(null)}
        onSubmit={handleSubmit}
      >
        <InputField label="口座名" value={name} onChange={setName} placeholder="例: 三菱UFJ" />
        <InputField
          label="残高"
          type="number"
          value={balance}
          onChange={setBalance}
          placeholder="0"
          mono
        />
      </Modal>
    </div>
  );
}
