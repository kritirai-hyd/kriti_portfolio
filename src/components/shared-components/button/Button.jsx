import React from "react";
import * as stylex from "@stylexjs/stylex";
const s = stylex.create({
  contact: { display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "12px", padding: "14px 32px", borderRadius: "8px", backgroundColor: "#020202", color: "#ffffff", textDecoration: "none", fontSize: "16px", fontWeight: 700, border: "1px solid rgba(255,255,255,0.2)", boxShadow: "0 8px 24px rgba(99,102,241,0.25)", ":hover": { transform: "translateY(-3px)", boxShadow: "0 14px 32px rgba(99,102,241,0.4)" }, ":active": { transform: "translateY(0)" } },
  view: { display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "10px", padding: "14px 32px", borderRadius: "8px", border: "1px solid rgba(124,58,237,0.3)", backgroundColor: "#1647f6", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)", color: "#ffffff", textDecoration: "none", fontSize: "16px", fontWeight: 600, ":hover": { transform: "translateY(-3px)" }, ":active": { transform: "translateY(0)" } },
});
const Button = ({ children, clr = "" }) => (
  <div {...stylex.props(clr === "view" ? s.view : s.contact)}>{children}</div>
);
export default Button;