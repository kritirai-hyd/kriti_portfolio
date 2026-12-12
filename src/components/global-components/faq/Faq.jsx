"use client";
import * as React from "react";
import * as stylex from "@stylexjs/stylex";
import Lightheading from "@/components/shared-components/heading/Lightheading";

const faqs = [
  { q: "How long does it take to build a website?", a: "A standard landing or portfolio site usually takes 1 to 2 weeks, while multi-page or custom web apps typically take 3 to 6 weeks depending on scope and content readiness." },
  { q: "Will my website work on mobile devices?", a: "Yes. Every site is built with responsive layouts so it adapts smoothly across phones, tablets, and desktop screens." },
  { q: "Do you provide SEO optimization?", a: "Yes. I set up clean semantic HTML, proper headings, meta tags, fast load times, and mobile-friendly structure to support search visibility." },
  { q: "Can you redesign my existing website?", a: "Yes. I can refresh your current design, improve layout and responsiveness, and modernize the frontend while keeping your core branding and content." },
];
const styles = stylex.create({
  section: { minHeight: "80vh", backgroundColor: "rgb(22 71 246)", color: "#F5F3FA", padding: "48px 24px" },
  container: { width: "100%", maxWidth: "850px", gap: "48px", margin: "0 auto" },
  list: { display: "flex", flexDirection: "column", gap: "14px", margin: 0 },
  item: { borderRadius: "8px", backgroundColor: "rgba(255, 255, 255, 0.92)", boxShadow: "0 15px 40px #0008", backdropFilter: "blur(18px) saturate(160%)", overflow: "hidden", ":hover": { backgroundColor: "rgba(255, 255, 255, 0.99)", boxShadow: "0 15px 40px #0008", backdropFilter: "blur(18px) saturate(160%)" } },
  trigger: { width: "100%", padding: "18px 24px", background: "none", border: "none", color: "#000000", fontSize: "13px", fontWeight: 500, lineHeight: 1.5, textAlign: "left", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px", cursor: "pointer" },
  icon: { color: "#000000", fontSize: "18px", lineHeight: 1, flexShrink: 0 },
  answer: { padding: "0 24px 18px", margin: "10px 0 0 0", fontSize: "13px", lineHeight: 1.65, color: "#020202" },
});

const Faq = () => {
  const [open, setOpen] = React.useState(0);
  return (
    <section aria-labelledby="faq-heading" {...stylex.props(styles.section)}>
      <Lightheading id="faq-heading" heading="Frequently Asked Questions" para="Clear answers about timelines, responsiveness, redesigns, maintenance, and pricing before we get started." />
      <div {...stylex.props(styles.container)}><dl {...stylex.props(styles.list)}>
        {faqs.map(({ q, a }, i) => (
          <div key={q} {...stylex.props(styles.item)}>
            <dt><button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)} {...stylex.props(styles.trigger)}><span>{q}</span><span {...stylex.props(styles.icon)}>{open === i ? "−" : "+"}</span></button></dt>
            {open === i && <dd {...stylex.props(styles.answer)}>{a}</dd>}
          </div>
        ))}
      </dl></div>
    </section>
  );
};

export default Faq;