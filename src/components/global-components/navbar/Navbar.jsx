import React, { useState } from "react";
import * as stylex from "@stylexjs/stylex";
import Logo from "@/components/shared-components/logo/Logo";
const links = [["About", "/about"], ["Services", "/services"], ["Projects", "/projects"], ["Blog", "/blogs"], ["Contact", "/contact"]];
const s = stylex.create({
  navbar: { width: "80%", position: "fixed", top: "10px", left: "50%", transform: "translateX(-50%)", zIndex: 999, display: "flex", justifyContent: "space-between", backgroundColor: "rgba(255, 255, 255, 0.15)", backdropFilter: "blur(18px) saturate(160%)", WebkitBackdropFilter: "blur(18px) saturate(160%)", border: "1px solid rgba(255, 255, 255, 0.3)", borderRadius: "50px", boxShadow: "0 8px 30px rgba(0, 0, 0, 0.17)", transition: "all 0.35s ease", "@media (max-width: 768px)": { width: "90%" } },
  container: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: "24px", width: "100%", maxWidth: "1120px", minHeight: "76px", marginInline: "auto", paddingInline: "24px", position: "relative", "@media (max-width: 480px)": { paddingInline: "12px" } },
  nav: { display: "flex", alignItems: "center", gap: "2.5rem", "@media (max-width: 768px)": { display: "none" } },
  list: { display: "flex", alignItems: "center", gap: "2.5rem", listStyle: "none", margin: 0, padding: 0 },
  mlist: { display: "flex", flexDirection: "column", alignItems: "center", gap: "20px", listStyle: "none", margin: 0, padding: 0 },
  links: { color: "#1647f6", textDecoration: "none", fontSize: "15px", fontWeight: 600, ":hover": { color: "#1647f6" } },
  lines: { display: "none", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "5px", flexShrink: 0, width: "58px", height: "42px", padding: "9px", backgroundColor: "transparent", border: "none", zIndex: 1001, cursor: "pointer", "@media (max-width: 768px)": { display: "flex", marginLeft: "2rem" } },
  ham: { display: "block", width: "80%", height: "4px", backgroundColor: "#1647f6", borderRadius: "2px", transition: "all 0.3s ease" },
  first: { transform: "translateY(9px) rotate(45deg)" },
  second: { opacity: 0 },
  last: { transform: "translateY(-9px) rotate(-45deg)" },
  responsive: { display: "flex", flexDirection: "column", alignItems: "center", position: "absolute", top: "calc(100% + 10px)", left: 0, right: 0, width: "100%", padding: "5rem 24px", backgroundColor: "rgba(255, 255, 255, 0.97)", backdropFilter: "blur(18px) saturate(160%)", WebkitBackdropFilter: "blur(18px) saturate(160%)", border: "1px solid rgba(255, 255, 255, 0.3)", borderRadius: "25px", boxShadow: "0 8px 30px rgba(102, 55, 226, 0.08)", zIndex: 1000 },
  mobile: { color: "#1647f6", textDecoration: "none", fontSize: "1.2rem", fontWeight: 600, paddingBlock: "10px", display: "inline-block" },
});
const Navbar = () => {
  const [open, setOpen] = useState(false), close = () => setOpen(false);
  const renderItems = (linkStyle) => links.map(([label, href]) => <li key={href}><a href={href} onClick={close} {...stylex.props(linkStyle)}>{label}</a></li>);
  return (
    <header {...stylex.props(s.navbar)}><div {...stylex.props(s.container)}>
      <a href="/" onClick={close} aria-label="Home"><Logo /></a>
      <nav aria-label="Primary navigation" {...stylex.props(s.nav)}><ul {...stylex.props(s.list)}>{renderItems(s.links)}</ul></nav>
      <button style={{ border: "none" }} type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((p) => !p)} {...stylex.props(s.lines)}>{[s.first, s.second, s.last].map((mod, i) => <span key={i} {...stylex.props(s.ham, open && mod)} />)}</button>
      {open && <nav aria-label="Mobile navigation" {...stylex.props(s.responsive)}><ul {...stylex.props(s.mlist)}>{renderItems(s.mobile)}</ul></nav>}
    </div></header>
  );
};
export default Navbar;