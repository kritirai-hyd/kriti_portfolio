import React from "react";
import * as stylex from "@stylexjs/stylex";
import Heading from "@/components/shared-components/heading/Heading";
import service from "./service";
import Image from "next/image";

const s = stylex.create({
  bg: { width: "100%", backgroundColor: "#FFFFFF", paddingBlock: "100px", overflow: "hidden" },
  container: { maxWidth: "1280px", width: "100%", paddingInline: "24px", marginInline: "auto", boxSizing: "border-box" },
  grid: { display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "24px", "@media (max-width: 1000px)": { gridTemplateColumns: "repeat(2, minmax(0, 1fr))" }, "@media (max-width: 650px)": { gridTemplateColumns: "1fr", gap: "20px" } },
  card: { position: "relative", display: "flex", flexDirection: "column", padding: "32px 28px", backgroundColor: "#FFFFFF", border: "1px solid #E5E7EB", borderRadius: "10px", boxShadow: "rgba(17, 17, 26, 0.05) 0px 1px 0px, rgba(17, 17, 26, 0.1) 0px 0px 8px", overflow: "hidden", transition: "transform 0.35s ease, box-shadow 0.35s ease, border-color 0.35s ease", ":hover": { transform: "translateY(-9px)", boxShadow: "0 20px 45px rgba(15,23,42,0.09)", borderColor: "#C7D2FE" } },
  cardTop: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "30px" },
  iconBox: { width: "58px", height: "58px", borderRadius: "15px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "26px" },
  title: { color: "#111827", fontSize: "23px", fontWeight: 800, lineHeight: 1, margin: 0 },
  second: { color: "#ffffff" },
  text: { color: "#6B7280", fontSize: "14px", lineHeight: 1.4, marginTop: "14px", minHeight: "70px" },
  divider: { width: "100%", height: "1px", backgroundColor: "#F0F0F0", marginBlock: "23px" },
  featureTitle: { color: "#111827", fontSize: "13px", fontWeight: 800, marginBottom: "17px" },
  featureList: { display: "flex", flexDirection: "column", gap: "14px", listStyle: "none", margin: 0, padding: 0 },
  feature: { display: "flex", alignItems: "flex-start", gap: "11px", color: "#4B5563", fontSize: "13px", lineHeight: 1 },
  check: { fontSize: "13px", fontWeight: 900, flexShrink: 0 },
  action: { display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "30px", paddingTop: "20px", borderTop: "1px solid #F0F0F0", textDecoration: "none", fontSize: "13px", fontWeight: 800 },
});

const Services = () => (
  <section {...stylex.props(s.bg)}>
    <div {...stylex.props(s.container)}>
      <Heading heading="Services" para="From designing beautiful websites and building mobile experiences to deploying and optimizing your digital presence, I provide complete development solutions to help your business grow." />
      <div {...stylex.props(s.grid)}>
        {service.map(({ id, bg, color, icon, title, description, features }) => {
          const isSecond = id === "2";
          return (
            <article key={id} {...stylex.props(s.card)} style={{ backgroundColor: bg, color }}>
              <header {...stylex.props(s.cardTop)}>
                <div {...stylex.props(s.iconBox)} style={{ backgroundColor: bg, color }}><Image src={icon} alt={title} width={80} height={80} /></div>
              </header>
              <h3 {...stylex.props(s.title, isSecond && s.second)}>{title}</h3>
              <p {...stylex.props(s.text, isSecond && s.second)}>{description}</p>
              <hr {...stylex.props(s.divider)} />
              <h4 {...stylex.props(s.featureTitle, isSecond && s.second)}>What&apos;s Included</h4>
              <ul {...stylex.props(s.featureList)}>
                {features.map((feature, i) => (
                  <li key={i} {...stylex.props(s.feature, isSecond && s.second)}>
                    <span {...stylex.props(s.check)} style={{ color }} aria-hidden="true">✓</span>{feature}
                  </li>
                ))}
              </ul>
              <footer>
                <a href="/contact" {...stylex.props(s.action)} style={{ color }}>Discuss Your Project<span aria-hidden="true">↗</span></a>
              </footer>
            </article>
          );
        })}
      </div>
    </div>
  </section>
);

export default Services;