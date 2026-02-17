import React from "react";

const labelStyle = {
  display: "block",
  marginBottom: "4px",
  fontSize: "13px",
  color: "#8892a4",
  fontFamily: "'Noto Sans JP', sans-serif",
};

const inputStyle = {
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
};

export default function InputField({
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  mono,
  style: extra,
}) {
  return (
    <div style={{ marginBottom: "14px", ...extra }}>
      {label && <label style={labelStyle}>{label}</label>}
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        style={{
          ...inputStyle,
          ...(mono
            ? { fontFamily: "'DM Mono', monospace", textAlign: "right" }
            : {}),
        }}
      />
    </div>
  );
}
