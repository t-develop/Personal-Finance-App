import React, { useState } from "react";
import * as api from "../api/client.js";
import Modal from "./ui/Modal.jsx";
import InputField from "./ui/InputField.jsx";
import EmptyState from "./ui/EmptyState.jsx";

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

export default function CreditCardsTab({ creditCards, reload }) {
  const [modal, setModal] = useState(null);
  const [name, setName] = useState("");

  const openAdd = () => {
    setName("");
    setModal({ mode: "add" });
  };

  const openEdit = (item) => {
    setName(item.name);
    setModal({ mode: "edit", item });
  };

  const handleSubmit = async () => {
    if (modal.mode === "add") {
      await api.createCreditCard({ name });
    } else {
      await api.updateCreditCard(modal.item.id, { name });
    }
    setModal(null);
    reload();
  };

  const handleDelete = async (id) => {
    if (!confirm("このカードを削除しますか？")) return;
    await api.deleteCreditCard(id);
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
        <h2 style={{ margin: 0, fontSize: "18px", fontWeight: 700 }}>
          クレジットカード管理
        </h2>
        <button style={btnAdd} onClick={openAdd}>
          + 追加
        </button>
      </div>

      {creditCards.length === 0 ? (
        <EmptyState message="カードが登録されていません" />
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {creditCards.map((cc) => (
            <div key={cc.id} style={card}>
              <div style={{ fontWeight: 500 }}>{cc.name}</div>
              <div style={{ display: "flex", gap: "4px" }}>
                <button
                  style={{ ...btnSmall, color: "#93c5fd" }}
                  onClick={() => openEdit(cc)}
                >
                  編集
                </button>
                <button
                  style={{ ...btnSmall, color: "#f87171" }}
                  onClick={() => handleDelete(cc.id)}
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
        title={modal?.mode === "add" ? "カードを追加" : "カードを編集"}
        onClose={() => setModal(null)}
        onSubmit={handleSubmit}
      >
        <InputField
          label="カード名"
          value={name}
          onChange={setName}
          placeholder="例: 楽天カード"
        />
      </Modal>
    </div>
  );
}
