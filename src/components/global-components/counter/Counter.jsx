import React from "react";
import * as stylex from "@stylexjs/stylex";
import CountUp from "react-countup";
import { motion } from "framer-motion";
const s = stylex.create({
  counter: { backgroundColor: "#1845ad", width: "100%" },
  container: { maxWidth: "1280px", padding: "4rem 1rem", width: "100%", boxSizing: "border-box", transition: "0.3s ease", marginInline: "auto" },
  wrapper: { display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "25px", listStyle: "none", margin: 0, padding: 0, "@media (max-width: 1100px)": { gridTemplateColumns: "repeat(2, minmax(0, 1fr))" }, "@media (max-width: 600px)": { gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "12px" } },
  card: { textAlign: "center", backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)", borderRadius: "8px", flexDirection: "column", justifyContent: "center", aligncounts: "center", minHeight: "140px", padding: "15px 25px", transition: "transform 0.4s ease, box-shadow 0.4s ease", display: "flex", position: "relative", overflow: "hidden", ":hover": { transform: "translateY(-12px)" }, "@media (max-width: 600px)": { padding: "15px 5px", minHeight: "100px" }, "@media (prefers-reduced-motion: reduce)": { transition: "none", ":hover": { transform: "none" } } },
  num: { fontSize: "2.9rem", fontWeight: 800, lineHeight: 1, margin: 0, "@media (max-width: 600px)": { fontSize: "2rem" } },
  title: { marginTop: "12px", fontSize: "1.1rem", fontWeight: 500, "@media (max-width: 600px)": { fontSize: "0.85rem" } },
});
const ml = motion.ul;
const mi = motion.li;
const counts = [
  [2, "Years of Experience", "#ffeeb6", "+"],
  [24, "Applications Built", "#ffa7c1", "+"],
  [100, "On-Time Delivery", "#b5ffd0", "%"],
  [15, "Client Reviews", "#fcc6ad", "+"],
];
const Counter = () => (
  <section aria-label="Key metrics" {...stylex.props(s.counter)}>
    <div {...stylex.props(s.container)}>
      <ml initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} {...stylex.props(s.wrapper)}>
        {counts.map(([number, title, color, symbol], i) => (
          <mi
            key={title}
            variants={{ hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.15 } } }}
            style={{ background: `${color}14`, border: `1px solid ${color}34` }}
            {...stylex.props(s.card)}
          >
            <h2 {...stylex.props(s.num)} style={{ color }}><CountUp start={0} end={number} duration={2.5} enableScrollSpy scrollSpyOnce scrollSpyDelay={200} />{symbol}</h2>
            <p {...stylex.props(s.title)} style={{ color }}>{title}</p>
          </mi>
        ))}
      </ml>
    </div>
  </section>
);
export default Counter;