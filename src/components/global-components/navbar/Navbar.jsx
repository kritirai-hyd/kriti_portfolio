import React, { useState } from "react";
import * as stylex from "@stylexjs/stylex";
import { AnimatePresence, motion } from "framer-motion";
import Logo from "@/components/shared-components/logo/Logo";
import Animation from "../Animation";
const links = [["About", "/about"], ["Services", "/services"], ["Projects", "/projects"], ["Blog", "/blogs"], ["Tools", "/tools"], ["Contact", "/contact"]];
const s = stylex.create({
  navbar: { width: "80%", position: "fixed", top: "15px", left: "50%", transform: "translateX(-50%)", zIndex: 999, display: "flex", justifyContent: "space-between", backgroundColor: "rgba(255, 255, 255, 0.15)", backdropFilter: "blur(18px) saturate(160%)", WebkitBackdropFilter: "blur(18px) saturate(160%)", border: "1px solid rgba(255, 255, 255, 0.3)", borderRadius: "50px", boxShadow: "0 8px 30px rgba(0, 0, 0, 0.17)", "@media (max-width: 768px)": { width: "100%",top: "-1px" } },
  container: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: "24px", width: "100%", maxWidth: "1120px", minHeight: "76px", marginInline: "auto", paddingInline: "24px", position: "relative", "@media (max-width: 480px)": { width: "100%" } },
  nav: { display: "flex", alignItems: "center", gap: "2.5rem", "@media (max-width: 768px)": { display: "none" } },
  list: { display: "flex", alignItems: "center", gap: "2.5rem", listStyle: "none", margin: 0, padding: 0 },
  mlist: { display: "flex", flexDirection: "column", alignItems: "center", gap: "20px", listStyle: "none", margin: 0, padding: 0 },
  links: { color: "#1647f6", textDecoration: "none", fontSize: "15px", fontWeight: 600, ":hover": { color: "#1647f6" } },
  lines: { display: "none", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "5px", flexShrink: 0, width: "58px", height: "42px", padding: "9px", backgroundColor: "transparent", border: "none", zIndex: 1001, cursor: "pointer", "@media (max-width: 768px)": { display: "flex", marginLeft: "2rem" } },
  ham: { display: "block", width: "80%", height: "4px", backgroundColor: "#1647f6", borderRadius: "2px", transition: "all 0.3s ease" },
  first: { transform: "translateY(9px) rotate(45deg)" },
  second: { opacity: 0 },
  last: { transform: "translateY(-9px) rotate(-45deg)" },
  responsive: { display: "flex", flexDirection: "column", alignItems: "center", position: "fixed", inset: 0, width: "100vw", height: "100vh", padding: "6rem 24px", backgroundColor: "rgba(255, 255, 255, 0.98)", backdropFilter: "blur(18px) saturate(160%)", WebkitBackdropFilter: "blur(18px) saturate(160%)", boxShadow: "0 8px 30px rgba(102, 55, 226, 0.08)", zIndex: 1000, overflowY: "auto" },
  mobile: { color: "#1647f6", textDecoration: "none", fontSize: "1.2rem", fontWeight: 600, paddingBlock: "10px", display: "inline-block" },
});
const MotionNav = motion.create("nav");
const Navbar = () => {
  const [open, setOpen] = useState(false), close = () => setOpen(false);
  const renderItems = (linkStyle) => links.map(([label, href], i) => (
    <li key={href}>
      <Animation white={false} x={24} y={-12} delay={i * 0.09} duration={0.85}>
        <a href={href} onClick={close} {...stylex.props(linkStyle)}>{label}</a>
      </Animation>
    </li>
  ));
  return (
    <header {...stylex.props(s.navbar)}>
      <div {...stylex.props(s.container)}>
        <a href="/" onClick={close} aria-label="Home"><Logo /></a>
        <nav aria-label="Primary navigation" {...stylex.props(s.nav)}><ul {...stylex.props(s.list)}>{renderItems(s.links)}</ul></nav>
        <button style={{ border: "none" }} type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((p) => !p)} {...stylex.props(s.lines)}>{[s.first, s.second, s.last].map((mod, i) => <span key={i} {...stylex.props(s.ham, open && mod)} />)}</button>
        <AnimatePresence>
          {open && (
            <MotionNav
              aria-label="Mobile navigation"
              style={{ transformOrigin: "top right" }}
              initial={{ opacity: 0, scale: 0.15, x: 40, y: -40, borderBottomLeftRadius: "100%" }}
              animate={{ opacity: 1, scale: 1, x: 0, y: 0, borderBottomLeftRadius: "0%" }}
              exit={{ opacity: 0, scale: 0.15, x: 40, y: -40, borderBottomLeftRadius: "100%" }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              {...stylex.props(s.responsive)}
            >
              <Animation white={false} x={24} y={-16} delay={0.1} duration={0.3}>
                <ul {...stylex.props(s.mlist)}>{renderItems(s.mobile)}</ul>
              </Animation>
            </MotionNav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};
export default Navbar;