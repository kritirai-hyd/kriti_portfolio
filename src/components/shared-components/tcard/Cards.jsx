import React from "react";
import * as stylex from "@stylexjs/stylex";
import Link from "next/link";
const styles = stylex.create({
  tools: { display: "grid", gap: "24px" },
  c3: { gridTemplateColumns: { default: "repeat(3, minmax(0, 1fr))", "@media (max-width: 900px)": "repeat(2, minmax(0, 1fr))", "@media (max-width: 600px)": "1fr" } },
  c2: { gridTemplateColumns: { default: "repeat(2, minmax(0, 1fr))", "@media (max-width: 600px)": "1fr" } },
  c1: { gridTemplateColumns: "1fr" },
  card: { display: "flex", flexDirection: "column", gap: "14px", padding: "24px", backgroundColor: "#fff", border: "1px solid #e8eaf0", borderRadius: "8px", textDecoration: "none", minWidth: 0,boxShadow: "rgba(0, 0, 0, 0.24) 0px 3px 8px", ":hover": { borderColor: "rgb(22, 71, 246)", transform: "translateY(-5px)", boxShadow: "0 12px 35px rgba(40, 30, 100, 0.09)" } },
  type: { fontSize: "12px", fontWeight: 700, color: "rgb(22, 71, 246)", textTransform: "uppercase", letterSpacing: "0.7px" },
  title: { fontSize: "19px", fontWeight: 700, color: "#171923", margin: 0 },
  description: { fontSize: "14px", lineHeight: 1.7, color: "#6b7280", margin: 0 },
  footer: { display: "flex", alignItems: "center", justifyContent: "space-between", margin: "auto 0 0", padding: "8px 0 0" },
  link: { fontSize: "14px", fontWeight: 700, color: "rgb(22, 71, 246)" },
});
const Card = ({ items = [], basePath = "/tools", columns = 3, showtype = true, showDescription = true, linkText = "Explore Tool", className }) => {
  const cards = columns === 1 ? styles.c1 : columns === 2 ? styles.c2 : styles.c3;
  const cleanBase = basePath.replace(/\/+$/, "");

  return (
    <div className={className} {...stylex.props(styles.tools, cards)}>
      {items.map((item, index) => (
        <Link key={item.slug || item.id || index} href={`${cleanBase}/${String(item.slug || "").replace(/^\/+/, "")}`} {...stylex.props(styles.card)}>
          {showtype && item.type && <span {...stylex.props(styles.type)}>{item.type}</span>}
          <h3 {...stylex.props(styles.title)}>{item.title}</h3>
          {showDescription && item.description && <p {...stylex.props(styles.description)}>{item.description}</p>}
          <div {...stylex.props(styles.footer)}><span {...stylex.props(styles.link)}>{linkText} →</span></div>
        </Link>
      ))}
    </div>
  );
}

export default Card;