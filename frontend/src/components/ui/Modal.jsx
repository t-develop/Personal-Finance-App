import React, { useEffect } from "react";

const overlay = {
  position: "fixed",
  inset: 0,
  background: "rgba(0,0,0,0.6)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 1000,
  padding: "16px",
};

const dialog = {
  background: "#161b24",
  border: "1px solid #1e2530",
  borderRadius: "12px",
  padding: "24px",
  width: "100%",
  maxWidth: "420px",
  color: "#e4e8ef",
  fontFamily: "'Noto Sans JP', sans-serif",
};

const titleStyle = {
  margin: "0 0 20px 0",
  fontSize: "18px",
  fontWeight: 700,
};

const btnRow = {
  display: "flex",
  gap: "8px",
  justifyContent: "flex-end",
  marginTop: "20px",
};

const btnBase = {
  padding: "8px 20px",
  borderRadius: "8px",
  border: "none",
  cursor: "pointer",
  fontSize: "14px",
  fontFamily: "'Noto Sans JP', sans-serif",
  fontWeight: 500,
};

export default function Modal({ open, title, onClose, onSubmit, children }) {
  useEffect(() => {
    if (!open) return;
    const handler = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div style={overlay} onClick={onClose}>
      <div style={dialog} onClick={(e) => e.stopPropagation()}>
        <h2 style={titleStyle}>{title}</h2>
        {children}
        <div style={btnRow}>
          <button
            style={{ ...btnBase, background: "#2a3040", color: "#a0a8b8" }}
            onClick={onClose}
          >
            キャンセル
          </button>
          <button
            style={{ ...btnBase, background: "#3b82f6", color: "#fff" }}
            onClick={onSubmit}
          >
            保存
          </button>
        </div>
      </div>
    </div>
  );
}
