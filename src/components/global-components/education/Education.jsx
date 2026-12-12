import React, { useEffect, useRef, useState } from "react";
import * as stylex from "@stylexjs/stylex";
import { Calendar, Building2, Award, Clock } from "lucide-react";
import educations from "./eductions";
import Heading from "@/components/shared-components/heading/Lightheading";
const styles = stylex.create({
  bg: { padding: "65px 20px", color: "rgb(22 71 246)", backgroundColor: "#1647f6" },
  container: { maxWidth: "1220px", width: "100%", marginInline: "auto" },
  timeline: { position: "relative", maxWidth: "850px", margin: "45px auto 0", padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: "25px", "::before": { content: '""', position: "absolute", top: 0, bottom: 0, left: "24px", width: "2px", backgroundColor: "rgb(255, 255, 255)" } },
  item: { position: "relative", display: "flex", gap: "25px", cursor: "pointer", opacity: 0, transform: "translateY(30px)", transition: "opacity 0.6s ease, transform 0.6s ease" },
  visible: { opacity: 1, transform: "translateY(0)" },
  marker: { position: "relative", zIndex: 1, flexShrink: 0, width: "50px", height: "50px", borderRadius: "50%", display: "flex", justifyContent: "center", alignItems: "center", color: "rgb(22 71 246)", backgroundColor: "rgb(254, 254, 255)", border: "1px solid #444" },
  card: { flex: 1, minWidth: 0, padding: "22px", border: "1px solid #1647f6", borderRadius: "10px", backgroundColor: "rgb(255, 255, 255)", boxShadow: "0 15px 40px #0005", transition: "border-color 0.3s ease, transform 0.3s ease", ":hover": { borderColor: "#777", transform: "translateY(-3px)" } },
  expanded: { borderColor: "#888" },
  top: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "15px", "@media (max-width: 600px)": { flexDirection: "column" } },
  title: { fontSize: "20px", fontWeight: 700, color: "rgb(22 71 246)", margin: 0 },
  meta: { display: "flex", flexWrap: "wrap", gap: "15px", marginTop: "14px" },
  metaItem: { display: "flex", alignItems: "center", gap: "6px", color: "#070707", fontSize: "12px" },
  status: { display: "inline-flex", alignItems: "center", gap: "6px", flexShrink: 0, padding: "7px 12px", borderRadius: "20px", fontSize: "11px", backgroundColor: "#ffffff12", color: "#ccc" },
  completed: { color: "#00cc3d", backgroundColor: "#00a32c18" },
  progress: { color: "#ffa601", backgroundColor: "#ffbb0027" },
});
const Education = () => {
  const timelineRef = useRef(null), [active, setActive] = useState(null), [animated, setAnimated] = useState(false);
  useEffect(() => {
    const el = timelineRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setAnimated(true); observer.disconnect(); } }, { threshold: 0.2, rootMargin: "50px" });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  const toggle = (i) => setActive((prev) => (prev === i ? null : i));
  return (
    <section id="education" aria-labelledby="education-heading" {...stylex.props(styles.bg)}><div {...stylex.props(styles.container)}>
      <Heading id="education-heading" heading="Education Journey" para="A timeline of my academic background, showcasing the knowledge, skills, and foundation that shaped my career in technology." />
      <ol ref={timelineRef} {...stylex.props(styles.timeline)}>
        {educations.map((item, i) => {
          const isOpen = active === i;
          return (
            <li key={item.id} {...stylex.props(styles.item, animated && styles.visible)}>
              <div aria-hidden="true" {...stylex.props(styles.marker)}><Award size={20} /></div>
              <article tabIndex={0} aria-expanded={isOpen} onClick={() => toggle(i)} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), toggle(i))} {...stylex.props(styles.card, isOpen && styles.expanded)}>
                <header {...stylex.props(styles.top)}>
                  <div>
                    <h3 {...stylex.props(styles.title)}>{item.name}</h3>
                    <div {...stylex.props(styles.meta)}>
                      <span {...stylex.props(styles.metaItem)}><Building2 size={14} aria-hidden="true" />{item.org}</span>
                      <time {...stylex.props(styles.metaItem)}><Calendar size={14} aria-hidden="true" />{item.date}</time>
                    </div>
                  </div>
                  <span {...stylex.props(styles.status, item.status === "Completed" ? styles.completed : styles.progress)}><Clock size={14} aria-hidden="true" />{item.status}</span>
                </header>
              </article>
            </li>
          );
        })}
      </ol>
    </div></section>
  );
};
export default Education;