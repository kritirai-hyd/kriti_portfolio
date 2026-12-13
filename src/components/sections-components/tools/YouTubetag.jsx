"use client";
import { useMemo, useState } from "react";
import * as stylex from "@stylexjs/stylex";
import Link from "next/link";
const MODIFIERS = ["tutorial", "guide", "for beginners", "tips and tricks", "how to", "explained", "step by step", "best practices", "review", "vs"];
const tools = [
  { id: 1, title: "llms.txt Generator", category: "AI & SEO Tools", slug: "llms-txt-generator", src: "/images/llms.svg", alt: "llms.txt generator", description: "Build and download structured llms.txt files for AI crawlers." },
  { id: 2, title: "XML Sitemap Generator", category: "SEO Tools", slug: "xml-sitemap-generator", src: "/images/sitemap.svg", alt: "XML sitemap generator", description: "Create XML sitemaps for better search engine crawling." },
  { id: 3, title: "JSON Formatter & Viewer", category: "Developer Tools", slug: "json-formatter", src: "/images/json.svg", alt: "JSON formatter and viewer", description: "Validate, beautify, minify, and inspect JSON data in a tree view." },
];
const FAQS = [
  { q: "How does this YouTube tag generator create tags?", a: "It takes your primary video topic or keyword list, combines it with common search modifiers (such as tutorial, guide, how to, and for beginners), and pairs it with your optional channel or niche context." },
  { q: "Why does the counter track a 500-character limit?", a: "YouTube limits the total tags field for a video to 500 characters across all tags combined. The counter helps you pick high-relevance tags without exceeding that limit." },
  { q: "Can I add custom tags or remove specific suggestions?", a: "Yes. Click any tag chip to toggle it on or off, or use the custom tag input to add your own specific keywords and select them automatically." },
  { q: "How do I paste the generated tags into YouTube Studio?", a: "Select the tags you want, click Copy Comma-Separated, open your video in YouTube Studio, scroll to the Tags field, and paste directly." },
];
function buildTags(seedInput, extraContext) {
  const cleanSeed = seedInput.trim().toLowerCase();
  if (!cleanSeed) return [];
  const parts = cleanSeed.split(/[,|\n]+/).map((s) => s.trim()).filter(Boolean);
  const primary = parts[0] || cleanSeed;
  const candidates = new Set(parts);
  const words = primary.split(/\s+/).filter(Boolean);
  if (words.length >= 2) { candidates.add(words.join(" ")); candidates.add(`${words[0]} ${words[words.length - 1]}`); }
  for (const mod of MODIFIERS) candidates.add(mod === "how to" ? `how to ${primary}` : mod === "vs" ? `${primary} vs` : `${primary} ${mod}`);
  const cleanContext = extraContext.trim().toLowerCase();
  if (cleanContext) { candidates.add(`${primary} ${cleanContext}`); candidates.add(`${cleanContext} ${primary}`); candidates.add(`${primary} ${cleanContext} tutorial`); }
  return Array.from(candidates);
}
const styles = stylex.create({
  page: { width: "100%", backgroundColor: "#f8fafc", color: "#0f172a", boxSizing: "border-box" },
  toolSection: { maxWidth: "860px", margin: "0 auto", padding: "32px 20px 56px", boxSizing: "border-box" },
  container: { width: "100%", padding: "24px", border: "1px solid #e2e8f0", borderRadius: "16px", backgroundColor: "#ffffff", boxShadow: "0 14px 34px rgba(15, 23, 42, 0.08)", boxSizing: "border-box" },
  header: { display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "12px", margin: "0 0 18px" },
  title: { margin: 0, fontSize: "20px", fontWeight: 700, color: "#0f172a" },
  statsBadge: { padding: "5px 12px", borderRadius: "999px", fontSize: "12px", fontWeight: 600, backgroundColor: "#eff6ff", color: "#1d4ed8" },
  formGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "12px", margin: "0 0 14px" },
  field: { display: "flex", flexDirection: "column", gap: "6px" },
  label: { fontSize: "12px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", color: "#64748b" },
  input: { width: "100%", padding: "10px 14px", borderWidth: "1.5px", borderStyle: "solid", borderColor: { default: "#cbd5e1", ":focus": "#2563eb" }, borderRadius: "10px", fontSize: "15px", color: "#0f172a", backgroundColor: "#f8fafc", boxSizing: "border-box", outline: { default: null, ":focus": "none" } },
  toolbar: { display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "10px", margin: "0 0 18px" },
  btnGroup: { display: "flex", flexWrap: "wrap", gap: "8px" },
  primaryBtn: { padding: "9px 16px", border: "1px solid #2563eb", borderRadius: "9px", backgroundColor: { default: "#2563eb", ":hover": "#1d4ed8" }, color: "#ffffff", fontSize: "14px", fontWeight: 600, cursor: "pointer" },
  secondaryBtn: { padding: "9px 14px", border: "1px solid #cbd5e1", borderRadius: "9px", backgroundColor: { default: "#ffffff", ":hover": "#f8fafc" }, color: "#334155", fontSize: "13px", fontWeight: 500, cursor: "pointer" },
  tagsArea: { padding: "16px", borderRadius: "12px", backgroundColor: "#f8fafc", border: "1px solid #e2e8f0", margin: "0 0 16px" },
  tagsHeader: { display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "8px", margin: "0 0 12px", fontSize: "13px", color: "#475569" },
  chipList: { display: "flex", flexWrap: "wrap", gap: "8px" },
  chipSelected: { display: "inline-flex", alignItems: "center", gap: "6px", padding: "6px 12px", borderRadius: "999px", border: "1px solid #2563eb", backgroundColor: "#eff6ff", color: "#1d4ed8", fontSize: "13px", fontWeight: 600, cursor: "pointer" },
  chipUnselected: { display: "inline-flex", alignItems: "center", gap: "6px", padding: "6px 12px", borderRadius: "999px", border: "1px solid #cbd5e1", backgroundColor: "#ffffff", color: "#64748b", fontSize: "13px", fontWeight: 500, cursor: "pointer" },
  customRow: { display: "flex", gap: "8px", margin: "14px 0 0" },
  outputBox: { width: "100%", minHeight: "84px", padding: "12px 14px", borderRadius: "10px", border: "1.5px solid #cbd5e1", backgroundColor: "#ffffff", color: "#0f172a", fontSize: "13.5px", lineHeight: 1.55, resize: "vertical", boxSizing: "border-box" },
  faqSection: { minHeight: "60vh", backgroundColor: "rgb(22 71 246)", color: "#F5F3FA", padding: "48px 24px" },
  faqHeadingWrap: { textAlign: "center", maxWidth: "680px", margin: "0 auto 36px" },
  faqTitle: { margin: "0 0 10px", fontSize: "28px", fontWeight: 700, color: "#ffffff" },
  faqPara: { margin: 0, fontSize: "14px", lineHeight: 1.6, color: "rgba(255, 255, 255, 0.88)" },
  faqContainer: { width: "100%", maxWidth: "850px", margin: "0 auto" },
  faqList: { display: "flex", flexDirection: "column", gap: "14px", margin: 0, padding: 0 },
  faqItem: { borderRadius: "8px", backgroundColor: { default: "rgba(255, 255, 255, 0.92)", ":hover": "rgba(255, 255, 255, 0.99)" }, boxShadow: "0 15px 40px #0008", backdropFilter: "blur(18px) saturate(160%)", overflow: "hidden" },
  faqTrigger: { width: "100%", padding: "18px 24px", backgroundColor: "transparent", border: "none", color: "#000000", fontSize: "13px", fontWeight: 500, lineHeight: 1.5, textAlign: "left", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px", cursor: "pointer" },
  faqIcon: { color: "#000000", fontSize: "18px", lineHeight: 1, flexShrink: 0 },
  faqAnswer: { padding: "0 24px 18px", margin: "10px 0 0", fontSize: "13px", lineHeight: 1.65, color: "#020202" },
  tools: { maxWidth: "1100px", margin: "0 auto", padding: "48px 20px" },
  heading: { margin: "0 0 20px", fontSize: "20px", fontWeight: 700, color: "#0f172a" },
  toolsGrid: { display: "grid", gridTemplateColumns: { default: "repeat(3, minmax(0, 1fr))", "@media (max-width: 900px)": "repeat(2, minmax(0, 1fr))", "@media (max-width: 600px)": "1fr" }, gap: "24px" },
  toolsCols2: { gridTemplateColumns: { default: "repeat(2, minmax(0, 1fr))", "@media (max-width: 600px)": "1fr" } },
  toolsCols1: { gridTemplateColumns: "1fr" },
  toolCard: { display: "flex", flexDirection: "column", gap: "14px", padding: "24px", backgroundColor: "#ffffff", borderWidth: "1px", borderStyle: "solid", borderColor: { default: "#e8eaf0", ":hover": "#7657ff" }, borderRadius: "16px", textDecoration: "none", transform: { default: "none", ":hover": "translateY(-5px)" }, boxShadow: { default: "none", ":hover": "0 12px 35px rgba(40, 30, 100, 0.09)" }, transition: "transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease", minWidth: 0 },
  toolImage: { width: "52px", height: "52px", objectFit: "contain", borderRadius: "12px" },
  toolCategory: { fontSize: "12px", fontWeight: 700, color: "#7657ff", textTransform: "uppercase", letterSpacing: "0.7px" },
  toolTitle: { fontSize: "19px", fontWeight: 700, color: "#171923", margin: 0 },
  toolDescription: { fontSize: "14px", lineHeight: 1.7, color: "#6b7280", margin: 0 },
  toolFooter: { display: "flex", alignItems: "center", justifyContent: "space-between", margin: "auto 0 0", padding: "8px 0 0" },
  toolLink: { fontSize: "14px", fontWeight: 700, color: "#7657ff" },
});
function ToolsCard({ items = [], basePath = "/tools", columns = 3, showCategory = true, showDescription = true, linkText = "Explore Tool", className }) {
  const colVariant = columns === 1 ? styles.toolsCols1 : columns === 2 ? styles.toolsCols2 : null;
  const cleanBase = basePath.replace(/\/+$/, "");
  return (
    <div className={className} {...stylex.props(styles.toolsGrid, colVariant)}>
      {items.map((item, index) => (
        <Link key={item.slug || item.id || index} href={`${cleanBase}/${String(item.slug || "").replace(/^\/+/, "")}`} {...stylex.props(styles.toolCard)}>
          {item.src && <img src={item.src} alt={item.alt || item.title} loading="lazy" {...stylex.props(styles.toolImage)} />}
          {showCategory && item.category && <span {...stylex.props(styles.toolCategory)}>{item.category}</span>}
          <h3 {...stylex.props(styles.toolTitle)}>{item.title}</h3>
          {showDescription && item.description && <p {...stylex.props(styles.toolDescription)}>{item.description}</p>}
          <div {...stylex.props(styles.toolFooter)}><span {...stylex.props(styles.toolLink)}>{linkText} →</span></div>
        </Link>
      ))}
    </div>
  );
}
const YouTube = () => {
  const [topic, setTopic] = useState("json formatter");
  const [niche, setNiche] = useState("web development");
  const [customTag, setCustomTag] = useState("");
  const [tags, setTags] = useState(() => buildTags("json formatter", "web development"));
  const [selected, setSelected] = useState(() => new Set(buildTags("json formatter", "web development")));
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const handleGenerate = (e) => { e.preventDefault(); const generated = buildTags(topic, niche); setTags(generated); setSelected(new Set(generated)); };
  const toggleTag = (tag) => setSelected((prev) => { const next = new Set(prev); next.has(tag) ? next.delete(tag) : next.add(tag); return next; });
  const handleAddCustomTag = (e) => { e.preventDefault(); const cleaned = customTag.trim().toLowerCase(); if (!cleaned) return; if (!tags.includes(cleaned)) setTags((prev) => [cleaned, ...prev]); setSelected((prev) => new Set(prev).add(cleaned)); setCustomTag(""); };
  const selectedTagsList = useMemo(() => tags.filter((t) => selected.has(t)), [tags, selected]);
  const joinedTags = selectedTagsList.join(", ");
  const handleCopy = async () => {
    if (!joinedTags) return;
    try { await navigator.clipboard.writeText(joinedTags); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch {}
  };
  return (
    <div {...stylex.props(styles.page)}>
      <section {...stylex.props(styles.toolSection)}>
        <div {...stylex.props(styles.container)}>
          <div {...stylex.props(styles.header)}>
            <h2 {...stylex.props(styles.title)}>YouTube Tag Generator</h2>
            <span {...stylex.props(styles.statsBadge)}>{selectedTagsList.length} selected • {joinedTags.length} / 500 chars</span>
          </div>
          <form onSubmit={handleGenerate}>
            <div {...stylex.props(styles.formGrid)}>
              <div {...stylex.props(styles.field)}>
                <label htmlFor="yt-topic" {...stylex.props(styles.label)}>Video Topic / Keyword</label>
                <input id="yt-topic" type="text" value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="e.g., react hooks or json formatter" {...stylex.props(styles.input)} />
              </div>
              <div {...stylex.props(styles.field)}>
                <label htmlFor="yt-niche" {...stylex.props(styles.label)}>Channel / Context (Optional)</label>
                <input id="yt-niche" type="text" value={niche} onChange={(e) => setNiche(e.target.value)} placeholder="e.g., coding, fitness, gaming" {...stylex.props(styles.input)} />
              </div>
            </div>
            <div {...stylex.props(styles.toolbar)}>
              <div {...stylex.props(styles.btnGroup)}>
                <button type="submit" {...stylex.props(styles.primaryBtn)}>Generate Tags</button>
                <button type="button" onClick={() => setSelected(new Set(tags))} {...stylex.props(styles.secondaryBtn)}>Select All</button>
                <button type="button" onClick={() => setSelected(new Set())} {...stylex.props(styles.secondaryBtn)}>Clear Selection</button>
              </div>
              <button type="button" onClick={handleCopy} {...stylex.props(styles.primaryBtn)}>{copied ? "Copied Tags!" : "Copy Comma-Separated"}</button>
            </div>
          </form>
          <div {...stylex.props(styles.tagsArea)}>
            <div {...stylex.props(styles.tagsHeader)}>
              <span>Click any tag chip to include or exclude it:</span>
              <span>YouTube tag limit: 500 characters total</span>
            </div>
            <div {...stylex.props(styles.chipList)}>
              {tags.map((tag) => {
                const isActive = selected.has(tag);
                return (
                  <button key={tag} type="button" onClick={() => toggleTag(tag)} {...stylex.props(isActive ? styles.chipSelected : styles.chipUnselected)}>
                    <span>{tag}</span><span>{isActive ? "✓" : "+"}</span>
                  </button>
                );
              })}
            </div>
            <form onSubmit={handleAddCustomTag} {...stylex.props(styles.customRow)}>
              <input type="text" aria-label="Add custom tag" value={customTag} onChange={(e) => setCustomTag(e.target.value)} placeholder="Add a custom tag..." {...stylex.props(styles.input)} />
              <button type="submit" {...stylex.props(styles.secondaryBtn)}>Add Tag</button>
            </form>
          </div>
          <div {...stylex.props(styles.field)}>
            <label htmlFor="yt-output" {...stylex.props(styles.label)}>Ready-to-Paste Tags</label>
            <textarea id="yt-output" readOnly value={joinedTags} {...stylex.props(styles.outputBox)} />
          </div>
        </div>
      </section>
      <section aria-labelledby="yt-faq-heading" {...stylex.props(styles.faqSection)}>
        <div {...stylex.props(styles.faqHeadingWrap)}>
          <h2 id="yt-faq-heading" {...stylex.props(styles.faqTitle)}>Frequently Asked Questions</h2>
          <p {...stylex.props(styles.faqPara)}>Answers about generating YouTube tags, character limits, custom keywords, and pasting tags in YouTube Studio.</p>
        </div>
        <div {...stylex.props(styles.faqContainer)}>
          <dl {...stylex.props(styles.faqList)}>
            {FAQS.map(({ q, a }, i) => (
              <div key={q} {...stylex.props(styles.faqItem)}>
                <dt><button type="button" aria-expanded={openFaq === i} onClick={() => setOpenFaq(openFaq === i ? null : i)} {...stylex.props(styles.faqTrigger)}><span>{q}</span><span {...stylex.props(styles.faqIcon)}>{openFaq === i ? "−" : "+"}</span></button></dt>
                {openFaq === i && <dd {...stylex.props(styles.faqAnswer)}>{a}</dd>}
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section aria-labelledby="yt-related-tools-heading" {...stylex.props(styles.tools)}>
        <h2 id="yt-related-tools-heading" {...stylex.props(styles.heading)}>More Free Tools</h2>
        <ToolsCard items={tools} />
      </section>
    </div>
  );
}
export default YouTube;