import React from "react";

const container = {
  textAlign: "center",
  padding: "48px 24px",
  color: "#5a6478",
  fontFamily: "'Noto Sans JP', sans-serif",
};

export default function EmptyState({ message }) {
  return (
    <div style={container}>
      <p style={{ fontSize: "14px" }}>{message}</p>
    </div>
  );
}
