import { useMemo, useState } from "react";
import * as stylex from "@stylexjs/stylex";
import { Breadcrumb } from "@/components/shared-components/breadcrumb/Breadcrumb";
import ToolsCard from "@/components/shared-components/tcard/Cards";
const DefaultLightheading = ({ id, heading, para }) => (
  <div style={{ textAlign: "center", maxWidth: "680px", margin: "0 auto 36px" }}>
    <h2 id={id} style={{ margin: "0 0 10px 0", fontSize: "28px", fontWeight: 700, color: "#ffffff" }}>{heading}</h2>
    {para && <p style={{ margin: 0, fontSize: "14px", lineHeight: 1.6, color: "rgba(255, 255, 255, 0.88)" }}>{para}</p>}
  </div>
);
const TODAY = new Date().toISOString().slice(0, 10);
const INITIAL_URLS = [
  { id: 1, loc: "https://www.kritirai.com/", lastmod: TODAY, changefreq: "daily", priority: "1.0" },
  { id: 2, loc: "https://www.kritirai.com/about", lastmod: TODAY, changefreq: "monthly", priority: "0.8" },
  { id: 3, loc: "https://www.kritirai.com/services", lastmod: TODAY, changefreq: "weekly", priority: "0.9" },
  { id: 4, loc: "https://www.kritirai.com/blog", lastmod: TODAY, changefreq: "daily", priority: "0.8" },
  { id: 5, loc: "https://www.kritirai.com/contact", lastmod: TODAY, changefreq: "monthly", priority: "0.6" },
];
const RELATED_TOOLS = [
  { id: 1, title: "llms.txt Generator", category: "AI & SEO Tools", slug: "llms-txt-generator", src: "/images/llms.svg", alt: "llms.txt generator", description: "Build and download structured llms.txt files for AI crawlers." },
  { id: 2, title: "Online Color Picker", category: "Design Tools", slug: "online-color-picker", src: "/images/color-picker.svg", alt: "Online color picker", description: "Pick, convert, and copy HEX, RGB, and HSL color codes online." },
  { id: 3, title: "YouTube Tag Generator", category: "SEO & Video Tools", slug: "youtube-tag-generator", src: "/images/youtube-tags.svg", alt: "YouTube tag generator", description: "Generate, toggle, and copy SEO-friendly YouTube video tags." },
];
const CHANGEFREQ_OPTIONS = ["always", "hourly", "daily", "weekly", "monthly", "yearly", "never"];
const PRIORITY_OPTIONS = ["1.0", "0.9", "0.8", "0.7", "0.6", "0.5", "0.4", "0.3", "0.2", "0.1"];
const faqs = [
  { q: "What is an XML sitemap and why does my website need one?", a: "An XML sitemap is a structured list of important URLs on your website that helps search engines like Google discover, crawl, and index your pages efficiently—especially new pages, deep pages, or sites with evolving navigation." },
  { q: "Is this Sitemap Generator completely free to use and download?", a: "Yes. You can add, edit, paste bulk URLs, customize change frequency and priority, preview the generated XML, copy it to your clipboard, and download sitemap.xml for free with no sign-up required." },
  { q: "What do lastmod, changefreq, and priority mean in sitemap.xml?", a: "lastmod indicates when a URL was last modified (YYYY-MM-DD), changefreq hints how frequently a page is likely to change (such as daily or monthly), and priority sets relative importance between 0.0 and 1.0 within your own site." },
  { q: "How do I add or import multiple URLs at once?", a: "Use the Bulk URLs box to paste one full URL or path per line (for example, https://www.kritirai.com/pricing or /pricing) and click Add Bulk URLs to append valid entries automatically." },
  { q: "Where should I upload sitemap.xml after downloading it?", a: "Upload sitemap.xml to the root directory of your website (such as https://www.kritirai.com/sitemap.xml) so crawlers can reach it directly, and submit its URL inside Google Search Console and your robots.txt file." },
];
const escapeXml = (str) => String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
function normalizeUrl(raw, baseUrl = "https://www.kritirai.com") {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  try {
    const target = trimmed.startsWith("/") ? `${baseUrl.replace(/\/+$/, "")}${trimmed}` : /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    return new URL(target).toString();
  } catch {
    return null;
  }
}
const styles = stylex.create({
  page: { width: "100%", backgroundColor: "#f8fafc", color: "#0f172a", boxSizing: "border-box" },
  breadcrumbWrap: { maxWidth: "1080px", margin: "0 auto", padding: "24px 20px 16px", boxSizing: "border-box" },
  toolSection: { maxWidth: "1080px", margin: "0 auto", padding: "0 20px 56px", boxSizing: "border-box" },
  card: { width: "100%", padding: "22px", border: "1px solid #e2e8f0", borderRadius: "14px", backgroundColor: "#ffffff", boxShadow: "0 10px 28px rgba(15, 23, 42, 0.06)", boxSizing: "border-box" },
  header: { display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "12px", padding: "0 0 16px", margin: "0 0 18px", borderBottom: "1px solid #f1f5f9" },
  titleGroup: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px" },
  title: { margin: 0, fontSize: "20px", fontWeight: 700, color: "#0f172a", letterSpacing: "-0.01em" },
  badgeFree: { padding: "4px 10px", borderRadius: "999px", fontSize: "12px", fontWeight: 600, backgroundColor: "#dcfce7", color: "#15803d" },
  badgeCount: { padding: "4px 10px", borderRadius: "999px", fontSize: "12px", fontWeight: 600, backgroundColor: "#eff6ff", color: "#1d4ed8" },
  tools: { maxWidth: "1100px", margin: "0 auto", padding: "48px 20px" },
  sectionHeading: { margin: "0 0 20px", fontSize: "20px", fontWeight: 700, color: "#0f172a" },
  toolbar: { display: "flex", flexWrap: "wrap", gap: "8px" },
  primaryBtn: { padding: "8px 14px", border: "1px solid #2563eb", borderRadius: "8px", backgroundColor: { default: "#2563eb", ":hover": "#1d4ed8" }, color: "#ffffff", fontSize: "13px", fontWeight: 600, cursor: "pointer" },
  secondaryBtn: { padding: "8px 12px", border: "1px solid #cbd5e1", borderRadius: "8px", backgroundColor: { default: "#ffffff", ":hover": "#f8fafc" }, color: "#334155", fontSize: "13px", fontWeight: 500, cursor: "pointer" },
  copiedBtn: { backgroundColor: "#dcfce7", borderColor: "#16a34a", color: "#15803d", fontWeight: 600 },
  addUrlRow: { display: "grid", gridTemplateColumns: "1fr auto", gap: "10px", margin: "0 0 16px" },
  textInput: { width: "100%", padding: "9px 12px", border: "1.5px solid #cbd5e1", borderRadius: "8px", backgroundColor: "#f8fafc", color: "#0f172a", fontSize: "13.5px", boxSizing: "border-box", outline: "none" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(360px, 1fr))", gap: "18px" },
  panel: { display: "flex", flexDirection: "column", gap: "10px" },
  panelLabel: { fontSize: "12px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", color: "#64748b" },
  urlList: { display: "flex", flexDirection: "column", gap: "8px", maxHeight: "360px", overflow: "auto", padding: "0 2px 0 0" },
  urlItem: { display: "grid", gridTemplateColumns: "1fr 118px 96px 76px auto", gap: "6px", alignItems: "center", padding: "8px", borderRadius: "8px", backgroundColor: "#f8fafc", border: "1px solid #e2e8f0" },
  miniInput: { width: "100%", padding: "6px 8px", border: "1px solid #cbd5e1", borderRadius: "6px", backgroundColor: "#ffffff", color: "#0f172a", fontSize: "12px", boxSizing: "border-box" },
  removeBtn: { padding: "5px 8px", border: "1px solid #fecaca", borderRadius: "6px", backgroundColor: "#fef2f2", color: "#b91c1c", fontSize: "12px", fontWeight: 600, cursor: "pointer" },
  bulkArea: { width: "100%", minHeight: "96px", padding: "10px 12px", border: "1.5px solid #cbd5e1", borderRadius: "8px", backgroundColor: "#f8fafc", color: "#0f172a", fontSize: "12.5px", lineHeight: 1.5, resize: "vertical", boxSizing: "border-box", outline: "none" },
  xmlBox: { width: "100%", minHeight: "360px", maxHeight: "480px", overflow: "auto", padding: "14px", border: "1.5px solid #1e293b", borderRadius: "10px", backgroundColor: "#0f172a", color: "#e2e8f0", fontSize: "12.5px", lineHeight: 1.55, boxSizing: "border-box", margin: 0, whiteSpace: "pre" },
  faqSection: { minHeight: "70vh", backgroundColor: "rgb(22 71 246)", color: "#F5F3FA", padding: "48px 24px" },
  faqContainer: { width: "100%", maxWidth: "850px", margin: "0 auto" },
  faqList: { display: "flex", flexDirection: "column", gap: "14px", margin: 0, padding: 0 },
  faqItem: { borderRadius: "8px", backgroundColor: "rgba(255, 255, 255, 0.92)", boxShadow: "0 15px 40px #0008", backdropFilter: "blur(18px) saturate(160%)", overflow: "hidden", ":hover": { backgroundColor: "rgba(255, 255, 255, 0.99)" } },
  faqTrigger: { width: "100%", padding: "18px 24px", backgroundColor: "transparent", border: "none", color: "#000000", fontSize: "13px", fontWeight: 500, lineHeight: 1.5, textAlign: "left", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px", cursor: "pointer" },
  faqIcon: { color: "#000000", fontSize: "18px", lineHeight: 1, flexShrink: 0 },
  faqAnswer: { padding: "0 24px 18px", margin: "10px 0 0", fontSize: "13px", lineHeight: 1.65, color: "#020202" },
});
const makeEntry = (loc) => ({ id: `${Date.now()}-${Math.random()}`, loc, lastmod: TODAY, changefreq: "weekly", priority: "0.7" });
const Sitemap = () => {
  const [entries, setEntries] = useState(INITIAL_URLS);
  const [newUrl, setNewUrl] = useState("");
  const [bulkInput, setBulkInput] = useState("");
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const validEntries = useMemo(() => entries.map((item) => ({ ...item, cleanLoc: normalizeUrl(item.loc) })).filter((item) => Boolean(item.cleanLoc)), [entries]);
  const xmlOutput = useMemo(() => {
    const urlBlocks = validEntries.map((item) => `  <url>\n    <loc>${escapeXml(item.cleanLoc)}</loc>\n    <lastmod>${escapeXml(item.lastmod || TODAY)}</lastmod>\n    <changefreq>${escapeXml(item.changefreq || "weekly")}</changefreq>\n    <priority>${escapeXml(item.priority || "0.5")}</priority>\n  </url>`).join("\n");
    return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlBlocks}\n</urlset>`;
  }, [validEntries]);
  const handleAddSingle = (e) => {
    e.preventDefault();
    const normalized = normalizeUrl(newUrl);
    if (!normalized) return;
    setEntries((prev) => [...prev, makeEntry(normalized)]);
    setNewUrl("");
  };
  const handleAddBulk = () => {
    const additions = bulkInput.split(/\r?\n/).map(normalizeUrl).filter(Boolean).map(makeEntry);
    if (additions.length > 0) { setEntries((prev) => [...prev, ...additions]); setBulkInput(""); }
  };
  const updateEntry = (id, field, value) => setEntries((prev) => prev.map((item) => (item.id === id ? { ...item, [field]: value } : item)));
  const removeEntry = (id) => setEntries((prev) => prev.filter((item) => item.id !== id));
  const handleDownload = () => {
    const blob = new Blob([xmlOutput], { type: "application/xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "sitemap.xml";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };
  const handleCopy = async () => {
    try { await navigator.clipboard.writeText(xmlOutput); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch {}
  };
  return (
    <div {...stylex.props(styles.page)}>
      <div {...stylex.props(styles.breadcrumbWrap)}>
        <Breadcrumb title="Free Online XML Sitemap Generator" subtitle="Create, customize, preview, copy, and download a valid sitemap.xml file for search engine indexing with zero sign-up." breadcrumbs={[{ label: "Home", link: "/" }, { label: "SEO Tools", link: "/tools" }, { label: "Sitemap Generator" }]} />
      </div>
      <section {...stylex.props(styles.toolSection)}>
        <div {...stylex.props(styles.card)}>
          <div {...stylex.props(styles.header)}>
            <div {...stylex.props(styles.titleGroup)}>
              <h2 {...stylex.props(styles.title)}>Sitemap Generator</h2>
              <span {...stylex.props(styles.badgeFree)}>100% Free</span>
              <span {...stylex.props(styles.badgeCount)}>{validEntries.length} URL{validEntries.length === 1 ? "" : "s"}</span>
            </div>
            <div {...stylex.props(styles.toolbar)}>
              <button type="button" onClick={handleDownload} {...stylex.props(styles.primaryBtn)}>Download sitemap.xml</button>
              <button type="button" onClick={handleCopy} {...stylex.props(styles.secondaryBtn, copied && styles.copiedBtn)}>{copied ? "Copied ✓" : "Copy XML"}</button>
              <button type="button" onClick={() => setEntries(INITIAL_URLS)} {...stylex.props(styles.secondaryBtn)}>Sample</button>
              <button type="button" onClick={() => setEntries([])} {...stylex.props(styles.secondaryBtn)}>Clear</button>
            </div>
          </div>
          <form onSubmit={handleAddSingle} {...stylex.props(styles.addUrlRow)}>
            <input type="text" aria-label="Add URL or path" placeholder="Enter URL or path (e.g., https://www.kritirai.com/pricing or /pricing)" value={newUrl} onChange={(e) => setNewUrl(e.target.value)} {...stylex.props(styles.textInput)} />
            <button type="submit" {...stylex.props(styles.primaryBtn)}>Add URL</button>
          </form>
          <div {...stylex.props(styles.grid)}>
            <div {...stylex.props(styles.panel)}>
              <span {...stylex.props(styles.panelLabel)}>URLs & Metadata ({entries.length})</span>
              <div {...stylex.props(styles.urlList)}>
                {entries.map((item) => (
                  <div key={item.id} {...stylex.props(styles.urlItem)}>
                    <input type="text" aria-label="Page URL" value={item.loc} onChange={(e) => updateEntry(item.id, "loc", e.target.value)} {...stylex.props(styles.miniInput)} />
                    <input type="date" aria-label="Last modified date" value={item.lastmod} onChange={(e) => updateEntry(item.id, "lastmod", e.target.value)} {...stylex.props(styles.miniInput)} />
                    <select aria-label="Change frequency" value={item.changefreq} onChange={(e) => updateEntry(item.id, "changefreq", e.target.value)} {...stylex.props(styles.miniInput)}>
                      {CHANGEFREQ_OPTIONS.map((freq) => <option key={freq} value={freq}>{freq}</option>)}
                    </select>
                    <select aria-label="Priority" value={item.priority} onChange={(e) => updateEntry(item.id, "priority", e.target.value)} {...stylex.props(styles.miniInput)}>
                      {PRIORITY_OPTIONS.map((p) => <option key={p} value={p}>{p}</option>)}
                    </select>
                    <button type="button" aria-label={`Remove ${item.loc}`} onClick={() => removeEntry(item.id)} {...stylex.props(styles.removeBtn)}>×</button>
                  </div>
                ))}
              </div>
              <span {...stylex.props(styles.panelLabel)}>Bulk Paste (One URL or /path per line)</span>
              <textarea aria-label="Bulk URLs" value={bulkInput} onChange={(e) => setBulkInput(e.target.value)} placeholder={"https://www.kritirai.com/features\nhttps://www.kritirai.com/faq\n/docs"} {...stylex.props(styles.bulkArea)} />
              <div><button type="button" onClick={handleAddBulk} {...stylex.props(styles.secondaryBtn)}>Add Bulk URLs</button></div>
            </div>
            <div {...stylex.props(styles.panel)}>
              <span {...stylex.props(styles.panelLabel)}>Live sitemap.xml Preview</span>
              <pre {...stylex.props(styles.xmlBox)}>{xmlOutput}</pre>
            </div>
          </div>
        </div>
      </section>
      <section aria-labelledby="sitemap-faq-heading" {...stylex.props(styles.faqSection)}>
        <DefaultLightheading id="sitemap-faq-heading" heading="Frequently Asked Questions" para="Answers about XML sitemaps, free downloads, priority and frequency tags, and search indexing." />
        <div {...stylex.props(styles.faqContainer)}>
          <dl {...stylex.props(styles.faqList)}>
            {faqs.map(({ q, a }, i) => (
              <div key={q} {...stylex.props(styles.faqItem)}>
                <dt><button type="button" aria-expanded={openFaq === i} onClick={() => setOpenFaq(openFaq === i ? null : i)} {...stylex.props(styles.faqTrigger)}><span>{q}</span><span {...stylex.props(styles.faqIcon)}>{openFaq === i ? "−" : "+"}</span></button></dt>
                {openFaq === i && <dd {...stylex.props(styles.faqAnswer)}>{a}</dd>}
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section aria-labelledby="yt-related-tools-heading" {...stylex.props(styles.tools)}>
        <h2 id="yt-related-tools-heading" {...stylex.props(styles.sectionHeading)}>More Free Tools</h2>
        <ToolsCard items={RELATED_TOOLS} />
      </section>
    </div>
  );
};
export default Sitemap;