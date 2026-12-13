"use client";
import { useMemo, useState } from "react";
import * as stylex from "@stylexjs/stylex";
import Link from "next/link";
import { Breadcrumb } from "@/components/shared-components/breadcrumb/Breadcrumb";
const DefaultLightheading = ({ id, heading, para }) => (
  <div style={{ textAlign: "center", maxWidth: "680px", margin: "0 auto 36px" }}>
    <h2 id={id} style={{ margin: "0 0 10px 0", fontSize: "28px", fontWeight: 700, color: "#ffffff" }}>{heading}</h2>
    {para && <p style={{ margin: 0, fontSize: "14px", lineHeight: 1.6, color: "rgba(255, 255, 255, 0.88)" }}>{para}</p>}
  </div>
);
const INITIAL_LINKS = [
  { id: 1, section: "Core Pages", title: "Home", path: "/", description: "Main landing page and overview" },
  { id: 2, section: "Core Pages", title: "Services", path: "/services", description: "Web and app development offerings" },
  { id: 3, section: "Documentation", title: "About", path: "/about", description: "Background, stack, and capabilities" },
  { id: 4, section: "Documentation", title: "Contact", path: "/contact", description: "Project inquiries and support details" },
];
const relatedTools = [
  { id: 1, title: "XML Sitemap Generator", category: "SEO Tools", slug: "xml-sitemap-generator", src: "/images/sitemap.svg", alt: "XML sitemap generator", description: "Create XML sitemaps for better search engine crawling." },
  { id: 2, title: "JSON Formatter & Viewer", category: "Developer Tools", slug: "json-formatter", src: "/images/json.svg", alt: "JSON formatter and viewer", description: "Validate, beautify, minify, and inspect JSON data in a tree view." },
  { id: 3, title: "QR Code Generator", category: "Generator Tools", slug: "free-qr-code-generator", src: "/images/qr.svg", alt: "QR code generator", description: "Create and download free QR codes instantly." },
];
const faqs = [
  { q: "What is an llms.txt file and why do websites use it?", a: "llms.txt is a structured Markdown file placed at the root of a website (such as https://example.com/llms.txt) to give large language models and AI assistants a concise summary of the site, its purpose, and key documentation or page links." },
  { q: "How does this generator build llms.txt from a website URL?", a: "Enter any website URL to automatically infer a clean site title, origin, and route URLs, then customize the summary blockquote, section groupings, descriptions, and optional full markdown links before copying or downloading llms.txt." },
  { q: "What is the difference between standard links and Optional links in llms.txt?", a: "Primary sections highlight core pages, guides, and resources an AI assistant should prioritize, while an Optional section holds secondary or supplemental pages that can be skipped when context space is tight." },
  { q: "Is this llms.txt generator free and where do I host the downloaded file?", a: "Yes, it is free to generate, copy, and download llms.txt directly in your browser. Upload the downloaded llms.txt file to your site's public root directory so it is accessible at /llms.txt." },
  { q: "Does browser-side URL parsing fetch external pages automatically?", a: "No. To avoid cross-origin network errors and keep everything instant in the browser, it parses the URL structure you enter and formats your metadata and links cleanly without requiring a backend proxy." },
];
function parseSiteUrl(rawUrl) {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(/^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`);
    const baseName = parsed.hostname.replace(/^www\./i, "").split(".")[0] || "Website";
    return { origin: `${parsed.protocol}//${parsed.host}`, hostname: parsed.hostname, inferredTitle: baseName.charAt(0).toUpperCase() + baseName.slice(1) };
  } catch {
    return null;
  }
}
const resolveFullUrl = (origin, pathOrUrl) => {
  const trimmed = pathOrUrl.trim();
  if (!trimmed) return origin;
  return /^https?:\/\//i.test(trimmed) ? trimmed : `${origin}${trimmed.startsWith("/") ? trimmed : `/${trimmed}`}`;
};
const styles = stylex.create({
  page: { width: "100%", backgroundColor: "#f8fafc", color: "#0f172a", boxSizing: "border-box" },
  breadcrumbWrap: { maxWidth: "1100px", margin: "0 auto", padding: "24px 20px 16px", boxSizing: "border-box" },
  toolSection: { maxWidth: "1100px", margin: "0 auto", padding: "0 20px 56px", boxSizing: "border-box" },
  card: { width: "100%", padding: "22px", border: "1px solid #e2e8f0", borderRadius: "14px", backgroundColor: "#ffffff", boxShadow: "0 10px 28px rgba(15, 23, 42, 0.06)", boxSizing: "border-box" },
  header: { display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "12px", padding: "0 0 16px", margin: "0 0 18px", borderBottom: "1px solid #f1f5f9" },
  titleGroup: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px" },
  title: { margin: 0, fontSize: "20px", fontWeight: 700, color: "#0f172a", letterSpacing: "-0.01em" },
  badgeFree: { padding: "4px 10px", borderRadius: "999px", fontSize: "12px", fontWeight: 600, backgroundColor: "#dcfce7", color: "#15803d" },
  badgeHost: { padding: "4px 10px", borderRadius: "999px", fontSize: "12px", fontWeight: 600, backgroundColor: "#eff6ff", color: "#1d4ed8" },
  toolbar: { display: "flex", flexWrap: "wrap", gap: "8px" },
  primaryBtn: { padding: "8px 14px", border: "1px solid #2563eb", borderRadius: "8px", backgroundColor: { default: "#2563eb", ":hover": "#1d4ed8" }, color: "#ffffff", fontSize: "13px", fontWeight: 600, cursor: "pointer" },
  secondaryBtn: { padding: "8px 12px", border: "1px solid #cbd5e1", borderRadius: "8px", backgroundColor: { default: "#ffffff", ":hover": "#f8fafc" }, color: "#334155", fontSize: "13px", fontWeight: 500, cursor: "pointer" },
  copiedBtn: { backgroundColor: "#dcfce7", borderColor: "#16a34a", color: "#15803d", fontWeight: 600 },
  metaFormGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "12px", margin: "0 0 14px" },
  fieldGroup: { display: "flex", flexDirection: "column", gap: "6px" },
  fieldLabel: { fontSize: "12px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.04em", color: "#64748b" },
  input: { width: "100%", padding: "9px 12px", border: "1.5px solid #cbd5e1", borderRadius: "8px", backgroundColor: "#f8fafc", color: "#0f172a", fontSize: "13px", boxSizing: "border-box", outline: "none" },
  textarea: { width: "100%", minHeight: "76px", padding: "9px 12px", border: "1.5px solid #cbd5e1", borderRadius: "8px", backgroundColor: "#f8fafc", color: "#0f172a", fontSize: "13px", lineHeight: 1.5, resize: "vertical", boxSizing: "border-box", outline: "none", margin: "0 0 16px" },
  workspaceGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(370px, 1fr))", gap: "18px" },
  panel: { display: "flex", flexDirection: "column", gap: "10px" },
  addLinkCard: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", padding: "12px", border: "1px solid #e2e8f0", borderRadius: "10px", backgroundColor: "#f8fafc" },
  addLinkFull: { gridColumn: "1 / -1" },
  linksList: { display: "flex", flexDirection: "column", gap: "8px", maxHeight: "320px", overflow: "auto" },
  linkRow: { display: "grid", gridTemplateColumns: "1fr 1fr auto", gap: "8px", alignItems: "center", padding: "10px", border: "1px solid #e2e8f0", borderRadius: "8px", backgroundColor: "#f8fafc" },
  linkTitle: { fontSize: "13px", fontWeight: 600 },
  linkSub: { fontSize: "12px", color: "#475569", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  removeBtn: { padding: "5px 9px", border: "1px solid #fecaca", borderRadius: "6px", backgroundColor: "#fef2f2", color: "#b91c1c", fontSize: "12px", fontWeight: 600, cursor: "pointer" },
  previewBox: { width: "100%", minHeight: "420px", maxHeight: "520px", overflow: "auto", padding: "16px", border: "1.5px solid #1e293b", borderRadius: "10px", backgroundColor: "#0f172a", color: "#e2e8f0", fontSize: "12.5px", lineHeight: 1.6, boxSizing: "border-box", margin: 0, whiteSpace: "pre-wrap", wordBreak: "break-word" },
  faqSection: { minHeight: "70vh", backgroundColor: "rgb(22 71 246)", color: "#F5F3FA", padding: "48px 24px" },
  faqContainer: { width: "100%", maxWidth: "850px", margin: "0 auto" },
  faqList: { display: "flex", flexDirection: "column", gap: "14px", margin: 0, padding: 0 },
  faqItem: { borderRadius: "8px", backgroundColor: "rgba(255, 255, 255, 0.92)", boxShadow: "0 15px 40px #0008", backdropFilter: "blur(18px) saturate(160%)", overflow: "hidden", ":hover": { backgroundColor: "rgba(255, 255, 255, 0.99)" } },
  faqTrigger: { width: "100%", padding: "18px 24px", backgroundColor: "transparent", border: "none", color: "#000000", fontSize: "13px", fontWeight: 500, lineHeight: 1.5, textAlign: "left", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px", cursor: "pointer" },
  faqIcon: { color: "#000000", fontSize: "18px", lineHeight: 1, flexShrink: 0 },
  faqAnswer: { padding: "0 24px 18px", margin: "10px 0 0", fontSize: "13px", lineHeight: 1.65, color: "#020202" },
  afterFaqSection: { maxWidth: "1100px", margin: "0 auto", padding: "48px 20px 64px", boxSizing: "border-box" },
  afterFaqHeading: { margin: "0 0 20px", fontSize: "20px", fontWeight: 700, color: "#0f172a" },
  toolsGrid: { display: "grid", gridTemplateColumns: { default: "repeat(3, minmax(0, 1fr))", "@media (max-width: 900px)": "repeat(2, minmax(0, 1fr))", "@media (max-width: 600px)": "1fr" }, gap: "24px" },
  toolsCols2: { gridTemplateColumns: { default: "repeat(2, minmax(0, 1fr))", "@media (max-width: 600px)": "1fr" } },
  toolsCols1: { gridTemplateColumns: "1fr" },
  toolCard: { display: "flex", flexDirection: "column", gap: "14px", padding: "24px", backgroundColor: "#ffffff", border: { default: "1px solid #e8eaf0", ":hover": "1px solid #7657ff" }, borderRadius: "16px", textDecoration: "none", transform: { default: "none", ":hover": "translateY(-5px)" }, boxShadow: { default: "none", ":hover": "0 12px 35px rgba(40, 30, 100, 0.09)" }, transition: "transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease", minWidth: 0 },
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
const DEFAULT_SUMMARY = "Official documentation, core pages, and key resources structured for AI assistants and LLM crawlers.";
const LlmsTxt = () => {
  const [websiteUrl, setWebsiteUrl] = useState("https://example.com");
  const [siteTitle, setSiteTitle] = useState("Example");
  const [summary, setSummary] = useState(DEFAULT_SUMMARY);
  const [links, setLinks] = useState(INITIAL_LINKS);
  const [newSection, setNewSection] = useState("Resources");
  const [newTitle, setNewTitle] = useState("");
  const [newPath, setNewPath] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const parsedSite = useMemo(() => parseSiteUrl(websiteUrl), [websiteUrl]);
  const activeOrigin = parsedSite ? parsedSite.origin : "https://example.com";
  const handleUrlChange = (value) => {
    setWebsiteUrl(value);
    const nextParsed = parseSiteUrl(value);
    if (nextParsed && (!siteTitle.trim() || siteTitle === "Example")) setSiteTitle(nextParsed.inferredTitle);
  };
  const llmsOutput = useMemo(() => {
    const cleanTitle = siteTitle.trim() || parsedSite?.inferredTitle || "Website";
    const cleanSummary = summary.trim();
    const grouped = new Map();
    for (const item of links) {
      const sec = item.section.trim() || "Pages";
      if (!grouped.has(sec)) grouped.set(sec, []);
      grouped.get(sec).push(item);
    }
    const lines = [`# ${cleanTitle}`, "", ...(cleanSummary ? [`> ${cleanSummary}`, ""] : []), `- Website: ${activeOrigin}`, ""];
    for (const [sectionName, sectionLinks] of grouped.entries()) {
      lines.push(`## ${sectionName}`, "");
      for (const linkItem of sectionLinks) {
        const fullUrl = resolveFullUrl(activeOrigin, linkItem.path);
        const label = linkItem.title.trim() || fullUrl;
        const desc = linkItem.description.trim();
        lines.push(desc ? `- [${label}](${fullUrl}): ${desc}` : `- [${label}](${fullUrl})`);
      }
      lines.push("");
    }
    return lines.join("\n").trim();
  }, [siteTitle, parsedSite, summary, links, activeOrigin]);
  const handleAddLink = (e) => {
    e.preventDefault();
    if (!newTitle.trim() && !newPath.trim()) return;
    setLinks((prev) => [...prev, { id: `${Date.now()}-${Math.random()}`, section: newSection.trim() || "Pages", title: newTitle.trim() || "Page", path: newPath.trim() || "/", description: newDesc.trim() }]);
    setNewTitle("");
    setNewPath("");
    setNewDesc("");
  };
  const handleRemoveLink = (id) => setLinks((prev) => prev.filter((item) => item.id !== id));
  const handleDownload = () => {
    const blob = new Blob([llmsOutput], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "llms.txt";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };
  const handleCopy = async () => {
    try { await navigator.clipboard.writeText(llmsOutput); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch {}
  };
  const handleResetSample = () => { setWebsiteUrl("https://example.com"); setSiteTitle("Example"); setSummary(DEFAULT_SUMMARY); setLinks(INITIAL_LINKS); };
  return (
    <div {...stylex.props(styles.page)}>
      <div {...stylex.props(styles.breadcrumbWrap)}>
        <Breadcrumb title="Free Online llms.txt Generator from Website URL" subtitle="Generate, customize, preview, copy, and download a clean llms.txt file for your website URL to help AI assistants discover key pages." breadcrumbs={[{ label: "Home", link: "/" }, { label: "AI & SEO Tools", link: "/tools" }, { label: "llms.txt Generator" }]} />
      </div>
      <section {...stylex.props(styles.toolSection)}>
        <div {...stylex.props(styles.card)}>
          <div {...stylex.props(styles.header)}>
            <div {...stylex.props(styles.titleGroup)}>
              <h2 {...stylex.props(styles.title)}>llms.txt Generator</h2>
              <span {...stylex.props(styles.badgeFree)}>100% Free</span>
              <span {...stylex.props(styles.badgeHost)}>{parsedSite ? parsedSite.hostname : "example.com"}</span>
            </div>
            <div {...stylex.props(styles.toolbar)}>
              <button type="button" onClick={handleDownload} {...stylex.props(styles.primaryBtn)}>Download llms.txt</button>
              <button type="button" onClick={handleCopy} {...stylex.props(styles.secondaryBtn, copied && styles.copiedBtn)}>{copied ? "Copied ✓" : "Copy llms.txt"}</button>
              <button type="button" onClick={handleResetSample} {...stylex.props(styles.secondaryBtn)}>Sample</button>
            </div>
          </div>
          <div {...stylex.props(styles.metaFormGrid)}>
            <div {...stylex.props(styles.fieldGroup)}>
              <label htmlFor="llms-site-url" {...stylex.props(styles.fieldLabel)}>Website URL</label>
              <input id="llms-site-url" type="text" value={websiteUrl} onChange={(e) => handleUrlChange(e.target.value)} placeholder="https://example.com" {...stylex.props(styles.input)} />
            </div>
            <div {...stylex.props(styles.fieldGroup)}>
              <label htmlFor="llms-site-title" {...stylex.props(styles.fieldLabel)}>Site Title</label>
              <input id="llms-site-title" type="text" value={siteTitle} onChange={(e) => setSiteTitle(e.target.value)} placeholder="Example" {...stylex.props(styles.input)} />
            </div>
          </div>
          <div {...stylex.props(styles.fieldGroup)}>
            <label htmlFor="llms-summary" {...stylex.props(styles.fieldLabel)}>Summary Blockquote</label>
            <textarea id="llms-summary" value={summary} onChange={(e) => setSummary(e.target.value)} placeholder="Short summary of what this website offers..." {...stylex.props(styles.textarea)} />
          </div>
          <div {...stylex.props(styles.workspaceGrid)}>
            <div {...stylex.props(styles.panel)}>
              <span {...stylex.props(styles.fieldLabel)}>Add Route or Link</span>
              <form onSubmit={handleAddLink} {...stylex.props(styles.addLinkCard)}>
                <input type="text" aria-label="Section name" value={newSection} onChange={(e) => setNewSection(e.target.value)} placeholder="Section (e.g., Docs)" {...stylex.props(styles.input)} />
                <input type="text" aria-label="Page title" value={newTitle} onChange={(e) => setNewTitle(e.target.value)} placeholder="Title (e.g., Pricing)" {...stylex.props(styles.input)} />
                <input type="text" aria-label="Path or URL" value={newPath} onChange={(e) => setNewPath(e.target.value)} placeholder="Path or URL (e.g., /pricing)" {...stylex.props(styles.input)} />
                <input type="text" aria-label="Short description" value={newDesc} onChange={(e) => setNewDesc(e.target.value)} placeholder="Description (optional)" {...stylex.props(styles.input)} />
                <div {...stylex.props(styles.addLinkFull)}><button type="submit" {...stylex.props(styles.primaryBtn)}>+ Add to llms.txt</button></div>
              </form>
              <span {...stylex.props(styles.fieldLabel)}>Configured Links ({links.length})</span>
              <div {...stylex.props(styles.linksList)}>
                {links.map((item) => (
                  <div key={item.id} {...stylex.props(styles.linkRow)}>
                    <div>
                      <div {...stylex.props(styles.linkTitle)}>{item.title}</div>
                      <div {...stylex.props(styles.linkSub)}>{item.section} · {resolveFullUrl(activeOrigin, item.path)}</div>
                    </div>
                    <div {...stylex.props(styles.linkSub)}>{item.description || "—"}</div>
                    <button type="button" aria-label={`Remove ${item.title}`} onClick={() => handleRemoveLink(item.id)} {...stylex.props(styles.removeBtn)}>×</button>
                  </div>
                ))}
              </div>
            </div>
            <div {...stylex.props(styles.panel)}>
              <span {...stylex.props(styles.fieldLabel)}>Live llms.txt Preview</span>
              <pre {...stylex.props(styles.previewBox)}>{llmsOutput}</pre>
            </div>
          </div>
        </div>
      </section>
      <section aria-labelledby="llms-faq-heading" {...stylex.props(styles.faqSection)}>
        <DefaultLightheading id="llms-faq-heading" heading="Frequently Asked Questions" para="Answers about llms.txt formatting, website URL generation, hosting, and free downloads." />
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
      <section aria-labelledby="related-tools-heading" {...stylex.props(styles.afterFaqSection)}>
        <h2 id="related-tools-heading" {...stylex.props(styles.afterFaqHeading)}>More Free Tools</h2>
        <ToolsCard items={relatedTools} />
      </section>
    </div>
  );
};
export default LlmsTxt;