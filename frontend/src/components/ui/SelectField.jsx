import React from "react";

const labelStyle = {
  display: "block",
  marginBottom: "4px",
  fontSize: "13px",
  color: "#8892a4",
  fontFamily: "'Noto Sans JP', sans-serif",
};

const selectStyle = {
  width: "100%",
  padding: "10px 12px",
  background: "#0f1218",
  border: "1px solid #1e2530",
  borderRadius: "8px",
  color: "#e4e8ef",
  fontSize: "14px",
  fontFamily: "'Noto Sans JP', sans-serif",
  boxSizing: "border-box",
  outline: "none",
  appearance: "none",
};

export default function SelectField({ label, value, onChange, options }) {
  return (
    <div style={{ marginBottom: "14px" }}>
      {label && <label style={labelStyle}>{label}</label>}
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={selectStyle}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
