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

const relatedTools = [
  { id: 1, title: "LLMs.txt Generator", category: "AI SEO Tools", slug: "llms-txt-generator", src: "/images/llms.svg", alt: "LLMs.txt generator", description: "Generate an llms.txt file for AI search optimization." },
  { id: 2, title: "XML Sitemap Generator", category: "SEO Tools", slug: "xml-sitemap-generator", src: "/images/sitemap.svg", alt: "XML sitemap generator", description: "Create XML sitemaps for better search engine crawling." },
  { id: 3, title: "JSON Formatter & Viewer", category: "Developer Tools", slug: "json-formatter", src: "/images/json.svg", alt: "JSON formatter and viewer", description: "Validate, beautify, minify, and inspect JSON data in a tree view." },
];

const faqs = [
  { q: "Which meta tags matter most for SEO and link sharing?", a: "A clear, unique <title> tag and a descriptive <meta name=\"description\"> help search engines understand page relevance and encourage clicks, while Open Graph (og:*) and Twitter card tags control how links preview when shared on social platforms and messaging apps." },
  { q: "What is the ideal character length for a title and meta description?", a: "Aim for roughly 30 to 60 characters for page titles and 70 to 160 characters for meta descriptions so key words stay visible without awkward truncation across desktop and mobile search results." },
  { q: "What does the canonical URL tag do?", a: "A <link rel=\"canonical\"> tag tells search engines which URL is the primary version of a page when similar or parameterized URLs exist, helping consolidate ranking signals and avoid duplicate-content issues." },
  { q: "When should I change the robots meta directive?", a: "Use index, follow for public pages you want indexed. Switch to noindex if a page should not appear in search results—such as staging, thank-you, or internal utility pages—while keeping your sitewide crawl rules clear." },
  { q: "Where in my HTML should I paste the generated meta tags?", a: "Paste the generated tags inside the <head> section of your HTML document or inside your framework's head/metadata configuration (such as Next.js metadata or root layout head)." },
];

const escapeHtmlAttr = (str) => String(str || "").replace(/&/g, "&").replace(/</g, "<").replace(/>/g, ">");

const styles = stylex.create({
  page: { width: "100%", backgroundColor: "#f8fafc", color: "#0f172a", boxSizing: "border-box" },
  breadcrumbWrap: { maxWidth: "1080px", margin: "0 auto", padding: "24px 20px 16px", boxSizing: "border-box" },
  toolSection: { maxWidth: "1080px", margin: "0 auto", padding: "0 20px 56px", boxSizing: "border-box" },
  container: { width: "100%", padding: "24px", border: "1px solid #e2e8f0", borderRadius: "16px", backgroundColor: "#ffffff", boxShadow: "0 14px 34px rgba(15, 23, 42, 0.08)", boxSizing: "border-box" },
  header: { display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "12px", padding: "0 0 16px", margin: "0 0 20px", borderBottom: "1px solid #f1f5f9" },
  title: { margin: 0, fontSize: "20px", fontWeight: 700, color: "#0f172a", letterSpacing: "-0.01em" },
  primaryBtn: { padding: "9px 16px", border: "1px solid #2563eb", borderRadius: "9px", backgroundColor: { default: "#2563eb", ":hover": "#1d4ed8" }, color: "#ffffff", fontSize: "13px", fontWeight: 600, cursor: "pointer" },
  copiedBtn: { backgroundColor: "#15803d", borderColor: "#15803d", color: "#ffffff" },
  secondaryBtn: { padding: "9px 14px", border: "1px solid #cbd5e1", borderRadius: "9px", backgroundColor: { default: "#ffffff", ":hover": "#f8fafc" }, color: "#334155", fontSize: "13px", fontWeight: 500, cursor: "pointer" },
  btnRow: { display: "flex", flexWrap: "wrap", gap: "8px" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(360px, 1fr))", gap: "22px" },
  formColumn: { display: "flex", flexDirection: "column", gap: "14px" },
  field: { display: "flex", flexDirection: "column", gap: "6px" },
  labelRow: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" },
  label: { fontSize: "12px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", color: "#64748b" },
  counterOk: { fontSize: "12px", color: "#15803d", fontWeight: 600 },
  counterWarn: { fontSize: "12px", color: "#b45309", fontWeight: 600 },
  input: { padding: "10px 12px", borderWidth: "1.5px", borderStyle: "solid", borderColor: { default: "#cbd5e1", ":focus": "#2563eb" }, borderRadius: "9px", fontSize: "14px", color: "#0f172a", backgroundColor: "#f8fafc", outline: "none" },
  textarea: { minHeight: "82px", padding: "10px 12px", borderWidth: "1.5px", borderStyle: "solid", borderColor: { default: "#cbd5e1", ":focus": "#2563eb" }, borderRadius: "9px", fontSize: "14px", lineHeight: 1.5, color: "#0f172a", backgroundColor: "#f8fafc", resize: "vertical", outline: "none" },
  rowTwo: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" },
  previewColumn: { display: "flex", flexDirection: "column", gap: "16px" },
  serpCard: { padding: "16px", border: "1px solid #e2e8f0", borderRadius: "12px", backgroundColor: "#f8fafc" },
  serpUrl: { fontSize: "12px", color: "#475569", margin: "0 0 4px", wordBreak: "break-all" },
  serpTitle: { fontSize: "18px", fontWeight: 600, color: "#1d4ed8", margin: "0 0 6px", lineHeight: 1.3 },
  serpDesc: { fontSize: "13.5px", color: "#334155", lineHeight: 1.5, margin: 0 },
  socialCard: { border: "1px solid #e2e8f0", borderRadius: "12px", backgroundColor: "#ffffff", overflow: "hidden" },
  socialBanner: { padding: "12px 16px", backgroundColor: "#f1f5f9", borderBottom: "1px solid #e2e8f0", fontSize: "12px", color: "#475569", wordBreak: "break-all" },
  socialBody: { padding: "14px 16px" },
  socialTitle: { fontSize: "15px", fontWeight: 700, color: "#0f172a", margin: "0 0 4px" },
  socialDesc: { fontSize: "13px", color: "#475569", lineHeight: 1.45, margin: 0 },
  codeBox: { width: "100%", minHeight: "230px", maxHeight: "340px", overflow: "auto", padding: "14px", border: "1.5px solid #1e293b", borderRadius: "12px", backgroundColor: "#0f172a", color: "#e2e8f0", fontSize: "12.5px", lineHeight: 1.55, boxSizing: "border-box", margin: 0 },
  faqSection: { minHeight: "70vh", backgroundColor: "rgb(22 71 246)", color: "#F5F3FA", padding: "48px 24px" },
  faqContainer: { width: "100%", maxWidth: "850px", margin: "0 auto" },
  faqList: { display: "flex", flexDirection: "column", gap: "14px", margin: 0, padding: 0 },
  faqItem: { borderRadius: "8px", backgroundColor: "rgba(255, 255, 255, 0.92)", boxShadow: "0 15px 40px #0008", backdropFilter: "blur(18px) saturate(160%)", overflow: "hidden", ":hover": { backgroundColor: "rgba(255, 255, 255, 0.99)" } },
  faqTrigger: { width: "100%", padding: "18px 24px", backgroundColor: "transparent", border: "none", color: "#000000", fontSize: "13px", fontWeight: 500, lineHeight: 1.5, textAlign: "left", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px", cursor: "pointer" },
  faqIcon: { color: "#000000", fontSize: "18px", lineHeight: 1, flexShrink: 0 },
  faqAnswer: { padding: "0 24px 18px", margin: "10px 0 0", fontSize: "13px", lineHeight: 1.65, color: "#020202" },
  afterFaqSection: { maxWidth: "1080px", margin: "0 auto", padding: "48px 20px 64px", boxSizing: "border-box" },
  afterFaqHeading: { margin: "0 0 20px", fontSize: "20px", fontWeight: 700, color: "#0f172a" },
  toolsGrid: { display: "grid", gridTemplateColumns: { default: "repeat(3, minmax(0, 1fr))", "@media (max-width: 900px)": "repeat(2, minmax(0, 1fr))", "@media (max-width: 600px)": "1fr" }, gap: "24px" },
  toolCard: { display: "flex", flexDirection: "column", gap: "14px", padding: "24px", backgroundColor: "#ffffff", borderWidth: "1px", borderStyle: "solid", borderColor: { default: "#e8eaf0", ":hover": "#7657ff" }, borderRadius: "16px", textDecoration: "none", transform: { default: "none", ":hover": "translateY(-5px)" }, boxShadow: { default: "none", ":hover": "0 12px 35px rgba(40, 30, 100, 0.09)" }, transition: "transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease", minWidth: 0 },
  toolImage: { width: "52px", height: "52px", objectFit: "contain", borderRadius: "12px" },
  toolCategory: { fontSize: "12px", fontWeight: 700, color: "#7657ff", textTransform: "uppercase", letterSpacing: "0.7px" },
  toolTitle: { fontSize: "19px", fontWeight: 700, color: "#171923", margin: 0 },
  toolDescription: { fontSize: "14px", lineHeight: 1.7, color: "#6b7280", margin: 0 },
  toolFooter: { display: "flex", alignItems: "center", justifyContent: "space-between", margin: "auto 0 0", padding: "8px 0 0" },
  toolLink: { fontSize: "14px", fontWeight: 700, color: "#7657ff" },
});

function ToolsCard({ items = [], basePath = "/tools", showCategory = true, showDescription = true, linkText = "Explore Tool" }) {
  const cleanBase = basePath.replace(/\/+$/, "");
  return (
    <div {...stylex.props(styles.toolsGrid)}>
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

const Metatag = () => {
  const [title, setTitle] = useState("JSON Formatter & Viewer Online - Fast & Free");
  const [description, setDescription] = useState("Format, beautify, validate, and inspect JSON data in a clean tree or raw view with instant copy support.");
  const [keywords, setKeywords] = useState("json formatter, json viewer, json beautifier, json validator");
  const [url, setUrl] = useState("https://www.kritirai.com/json-formatter");
  const [image, setImage] = useState("https://www.kritirai.com/og-json-tool.png");
  const [robots, setRobots] = useState("index, follow");
  const [twitterCard, setTwitterCard] = useState("summary_large_image");
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const generatedTags = useMemo(() => {
    const t = escapeHtmlAttr(title.trim()), d = escapeHtmlAttr(description.trim()), k = escapeHtmlAttr(keywords.trim());
    const u = escapeHtmlAttr(url.trim()), img = escapeHtmlAttr(image.trim()), r = escapeHtmlAttr(robots), tc = escapeHtmlAttr(twitterCard);
    const lines = [
      t && `<title>${t}</title>`,
      d && `<meta name="description" content="${d}" />`,
      k && `<meta name="keywords" content="${k}" />`,
      r && `<meta name="robots" content="${r}" />`,
      u && `<link rel="canonical" href="${u}" />`,
      "", "<!-- Open Graph -->", `<meta property="og:type" content="website" />`,
      u && `<meta property="og:url" content="${u}" />`, t && `<meta property="og:title" content="${t}" />`,
      d && `<meta property="og:description" content="${d}" />`, img && `<meta property="og:image" content="${img}" />`,
      "", "<!-- Twitter -->", `<meta name="twitter:card" content="${tc}" />`,
      u && `<meta name="twitter:url" content="${u}" />`, t && `<meta name="twitter:title" content="${t}" />`,
      d && `<meta name="twitter:description" content="${d}" />`, img && `<meta name="twitter:image" content="${img}" />`,
    ].filter((line) => line !== false && line !== "");
    return lines.join("\n").trim();
  }, [title, description, keywords, url, image, robots, twitterCard]);

  const handleCopy = async () => {
    if (!generatedTags) return;
    try { await navigator.clipboard.writeText(generatedTags); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch {}
  };

  const handleReset = () => { setTitle(""); setDescription(""); setKeywords(""); setUrl(""); setImage(""); };

  return (
    <div {...stylex.props(styles.page)}>
      <div {...stylex.props(styles.breadcrumbWrap)}>
        <Breadcrumb title="Free Online Meta Tags Generator & SEO Preview Tool" subtitle="Generate clean SEO meta tags, Open Graph properties, and Twitter cards with live search snippet and social share previews." breadcrumbs={[{ label: "Home", link: "/" }, { label: "SEO Tools", link: "/tools" }, { label: "Meta Tags Generator" }]} />
      </div>
      <section {...stylex.props(styles.toolSection)}>
        <div {...stylex.props(styles.container)}>
          <div {...stylex.props(styles.header)}>
            <h2 {...stylex.props(styles.title)}>Meta Tags Generator & SEO Tool</h2>
            <div {...stylex.props(styles.btnRow)}>
              <button type="button" onClick={handleReset} {...stylex.props(styles.secondaryBtn)}>Clear Fields</button>
              <button type="button" onClick={handleCopy} {...stylex.props(styles.primaryBtn, copied && styles.copiedBtn)}>{copied ? "Copied HTML ✓" : "Copy Meta Tags"}</button>
            </div>
          </div>
          <div {...stylex.props(styles.grid)}>
            <div {...stylex.props(styles.formColumn)}>
              <div {...stylex.props(styles.field)}>
                <div {...stylex.props(styles.labelRow)}>
                  <label htmlFor="seo-title" {...stylex.props(styles.label)}>Page Title</label>
                  <span {...stylex.props(title.length >= 30 && title.length <= 60 ? styles.counterOk : styles.counterWarn)}>{title.length} / 60 chars</span>
                </div>
                <input id="seo-title" type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Enter page title..." {...stylex.props(styles.input)} />
              </div>
              <div {...stylex.props(styles.field)}>
                <div {...stylex.props(styles.labelRow)}>
                  <label htmlFor="seo-desc" {...stylex.props(styles.label)}>Meta Description</label>
                  <span {...stylex.props(description.length >= 70 && description.length <= 160 ? styles.counterOk : styles.counterWarn)}>{description.length} / 160 chars</span>
                </div>
                <textarea id="seo-desc" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Write a concise summary for search snippets..." {...stylex.props(styles.textarea)} />
              </div>
              <div {...stylex.props(styles.field)}>
                <label htmlFor="seo-keywords" {...stylex.props(styles.label)}>Keywords (Comma-separated)</label>
                <input id="seo-keywords" type="text" value={keywords} onChange={(e) => setKeywords(e.target.value)} placeholder="keyword one, keyword two" {...stylex.props(styles.input)} />
              </div>
              <div {...stylex.props(styles.field)}>
                <label htmlFor="seo-url" {...stylex.props(styles.label)}>Canonical URL</label>
                <input id="seo-url" type="url" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://www.kritirai.com/page" {...stylex.props(styles.input)} />
              </div>
              <div {...stylex.props(styles.field)}>
                <label htmlFor="seo-image" {...stylex.props(styles.label)}>Social Share Image URL (OG / Twitter)</label>
                <input id="seo-image" type="url" value={image} onChange={(e) => setImage(e.target.value)} placeholder="https://www.kritirai.com/share-image.png" {...stylex.props(styles.input)} />
              </div>
              <div {...stylex.props(styles.rowTwo)}>
                <div {...stylex.props(styles.field)}>
                  <label htmlFor="seo-robots" {...stylex.props(styles.label)}>Robots Directive</label>
                  <select id="seo-robots" value={robots} onChange={(e) => setRobots(e.target.value)} {...stylex.props(styles.input)}>
                    {["index, follow", "noindex, follow", "index, nofollow", "noindex, nofollow"].map((opt) => <option key={opt} value={opt}>{opt}</option>)}
                  </select>
                </div>
                <div {...stylex.props(styles.field)}>
                  <label htmlFor="seo-twitter" {...stylex.props(styles.label)}>Twitter Card Type</label>
                  <select id="seo-twitter" value={twitterCard} onChange={(e) => setTwitterCard(e.target.value)} {...stylex.props(styles.input)}>
                    <option value="summary_large_image">summary_large_image</option>
                    <option value="summary">summary</option>
                  </select>
                </div>
              </div>
            </div>
            <div {...stylex.props(styles.previewColumn)}>
              <div {...stylex.props(styles.field)}>
                <span {...stylex.props(styles.label)}>Search Snippet Preview</span>
                <div {...stylex.props(styles.serpCard)}>
                  <div {...stylex.props(styles.serpUrl)}>{url || "https://www.kritirai.com/page"}</div>
                  <div {...stylex.props(styles.serpTitle)}>{title || "Your Page Title Appears Here"}</div>
                  <p {...stylex.props(styles.serpDesc)}>{description || "Your meta description summary will render here in search results."}</p>
                </div>
              </div>
              <div {...stylex.props(styles.field)}>
                <span {...stylex.props(styles.label)}>Social Share Card Preview ({twitterCard})</span>
                <div {...stylex.props(styles.socialCard)}>
                  <div {...stylex.props(styles.socialBanner)}>Image: {image || "https://www.kritirai.com/share-image.png"}</div>
                  <div {...stylex.props(styles.socialBody)}>
                    <div {...stylex.props(styles.socialTitle)}>{title || "Your Page Title Appears Here"}</div>
                    <p {...stylex.props(styles.socialDesc)}>{description || "Your social share description appears here when shared."}</p>
                  </div>
                </div>
              </div>
              <div {...stylex.props(styles.field)}>
                <span {...stylex.props(styles.label)}>Generated HTML Head Tags</span>
                <pre {...stylex.props(styles.codeBox)}>{generatedTags}</pre>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section aria-labelledby="metatag-faq-heading" {...stylex.props(styles.faqSection)}>
        <DefaultLightheading id="metatag-faq-heading" heading="Frequently Asked Questions" para="Answers about meta tags, character limits, canonical links, robots directives, and social previews." />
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
      <section aria-labelledby="metatag-related-tools" {...stylex.props(styles.afterFaqSection)}>
        <h2 id="metatag-related-tools" {...stylex.props(styles.afterFaqHeading)}>More Free Tools</h2>
        <ToolsCard items={relatedTools} />
      </section>
    </div>
  );
};

export default Metatag;