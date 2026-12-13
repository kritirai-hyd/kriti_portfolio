"use client";
import { useEffect, useState } from "react";
import * as stylex from "@stylexjs/stylex";
import Link from "next/link";
import QRCode from "qrcode";
import { Breadcrumb } from "@/components/shared-components/breadcrumb/Breadcrumb";
const tools = [
  { id: 1, title: "llms.txt Generator", category: "AI & SEO Tools", slug: "llms-txt-generator", description: "Build and download structured llms.txt files for AI crawlers." },
  { id: 2, title: "XML Sitemap Generator", category: "SEO Tools", slug: "xml-sitemap-generator", description: "Create XML sitemaps for better search engine crawling." },
  { id: 3, title: "JSON Formatter & Viewer", category: "Developer Tools", slug: "json-formatter", description: "Validate, beautify, minify, and inspect JSON data in a tree view." },
];
const relatedTools = [
  { id: 1, title: "LLMs.txt Generator", category: "AI SEO Tools", slug: "llms-txt-generator", src: "/images/llms.svg", alt: "LLMs.txt generator", description: "Generate an llms.txt file for AI search optimization." },
  { id: 2, title: "XML Sitemap Generator", category: "SEO Tools", slug: "xml-sitemap-generator", src: "/images/sitemap.svg", alt: "XML sitemap generator", description: "Create XML sitemaps for better search engine crawling." },
  { id: 3, title: "Meta Tags Generator", category: "SEO Tools", slug: "meta-tags-generator", src: "/images/meta.svg", alt: "Meta tags generator", description: "Create SEO meta tags, Open Graph properties, and Twitter cards." },
];
const faqs = [
  { q: "How does this QR code generator work?", a: "Enter any URL, plain text, email, or Wi-Fi/contact string and the QR code renders locally in your browser using the qrcode library—giving you instant live previews, PNG downloads, and data-URL copying." },
  { q: "What do the error correction levels (L, M, Q, H) mean?", a: "Higher error correction lets scanners recover data even if part of the QR code is smudged, covered, or has a small logo nearby, at the cost of slightly denser modules: L (~7%), M (~15%), Q (~25%), and H (~30%)." },
  { q: "How can I make sure my QR code scans reliably?", a: "Keep strong contrast between dark foreground modules and a light background, leave a clean quiet zone (margin), test scanning with a phone camera before printing, and avoid putting too much text into a tiny print size." },
  { q: "Are generated QR codes static and free to use?", a: "Yes. The text or URL is encoded directly into the QR pattern client-side, so the generated image works without expiration or tracking redirects." },
  { q: "Which download and copy options are supported?", a: "You can download a high-resolution PNG image directly or copy the generated PNG data URL to your clipboard with one click." },
];
const DefaultLightheading = ({ id, heading, para }) => (
  <div style={{ textAlign: "center", maxWidth: "680px", margin: "0 auto 36px" }}>
    <h2 id={id} style={{ margin: "0 0 10px 0", fontSize: "28px", fontWeight: 700, color: "#ffffff" }}>{heading}</h2>
    {para && <p style={{ margin: 0, fontSize: "14px", lineHeight: 1.6, color: "rgba(255, 255, 255, 0.88)" }}>{para}</p>}
  </div>
);
const styles = stylex.create({
  page: { width: "100%", backgroundColor: "#f8fafc", color: "#0f172a", boxSizing: "border-box" },
  breadcrumbWrap: { maxWidth: "920px", margin: "0 auto", padding: "24px 20px 16px", boxSizing: "border-box" },
  toolSection: { maxWidth: "920px", margin: "0 auto", padding: "0 20px 56px", boxSizing: "border-box" },
  container: { width: "100%", padding: "24px", border: "1px solid #e2e8f0", borderRadius: "16px", backgroundColor: "#ffffff", boxShadow: "0 14px 34px rgba(15, 23, 42, 0.08)", boxSizing: "border-box" },
  header: { display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "12px", padding: "0 0 16px", margin: "0 0 20px", borderBottom: "1px solid #f1f5f9" },
  titleGroup: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px" },
  title: { margin: 0, fontSize: "20px", fontWeight: 700, color: "#0f172a" },
  statsBadge: { padding: "5px 12px", borderRadius: "999px", fontSize: "12px", fontWeight: 600, backgroundColor: "#eff6ff", color: "#1d4ed8" },
  btnGroup: { display: "flex", flexWrap: "wrap", gap: "8px" },
  primaryBtn: { padding: "9px 16px", border: "1px solid #2563eb", borderRadius: "9px", backgroundColor: { default: "#2563eb", ":hover": "#1d4ed8" }, color: "#ffffff", fontSize: "13.5px", fontWeight: 600, cursor: "pointer" },
  copiedBtn: { backgroundColor: "#15803d", borderColor: "#15803d", color: "#ffffff" },
  secondaryBtn: { padding: "9px 14px", border: "1px solid #cbd5e1", borderRadius: "9px", backgroundColor: { default: "#ffffff", ":hover": "#f8fafc" }, color: "#334155", fontSize: "13px", fontWeight: 500, cursor: "pointer" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px", alignItems: "start" },
  formColumn: { display: "flex", flexDirection: "column", gap: "14px" },
  field: { display: "flex", flexDirection: "column", gap: "6px" },
  label: { fontSize: "12px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", color: "#64748b" },
  input: { width: "100%", padding: "10px 14px", borderWidth: "1.5px", borderStyle: "solid", borderColor: { default: "#cbd5e1", ":focus": "#2563eb" }, borderRadius: "10px", fontSize: "14px", color: "#0f172a", backgroundColor: "#f8fafc", outline: "none", boxSizing: "border-box" },
  textarea: { width: "100%", minHeight: "96px", padding: "10px 14px", borderWidth: "1.5px", borderStyle: "solid", borderColor: { default: "#cbd5e1", ":focus": "#2563eb" }, borderRadius: "10px", fontSize: "14px", lineHeight: 1.5, color: "#0f172a", backgroundColor: "#f8fafc", resize: "vertical", outline: "none", boxSizing: "border-box" },
  rowTwo: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" },
  colorInput: { width: "100%", height: "40px", padding: "3px", border: "1.5px solid #cbd5e1", borderRadius: "10px", backgroundColor: "#f8fafc", cursor: "pointer", boxSizing: "border-box" },
  previewCard: { padding: "20px", border: "1px solid #e2e8f0", borderRadius: "12px", backgroundColor: "#f8fafc", display: "flex", flexDirection: "column", alignItems: "center", gap: "14px" },
  qrBox: { width: "100%", minHeight: "230px", padding: "16px", border: "1px solid #e2e8f0", borderRadius: "12px", backgroundColor: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box" },
  qrImage: { width: "210px", height: "210px", maxWidth: "100%", display: "block" },
  hint: { fontSize: "12.5px", color: "#64748b", textAlign: "center", margin: 0 },
  errorText: { fontSize: "12.5px", color: "#b91c1c", fontWeight: 600, textAlign: "center", margin: 0 },
  faqSection: { minHeight: "70vh", backgroundColor: "rgb(22 71 246)", color: "#F5F3FA", padding: "48px 24px" },
  faqContainer: { width: "100%", maxWidth: "850px", margin: "0 auto" },
  faqList: { display: "flex", flexDirection: "column", gap: "14px", margin: 0, padding: 0 },
  faqItem: { borderRadius: "8px", backgroundColor: "rgba(255, 255, 255, 0.92)", boxShadow: "0 15px 40px #0008", backdropFilter: "blur(18px) saturate(160%)", overflow: "hidden", ":hover": { backgroundColor: "rgba(255, 255, 255, 0.99)" } },
  faqTrigger: { width: "100%", padding: "18px 24px", backgroundColor: "transparent", border: "none", color: "#000000", fontSize: "13px", fontWeight: 500, lineHeight: 1.5, textAlign: "left", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px", cursor: "pointer" },
  faqIcon: { color: "#000000", fontSize: "18px", lineHeight: 1, flexShrink: 0 },
  faqAnswer: { padding: "0 24px 18px", margin: "10px 0 0", fontSize: "13px", lineHeight: 1.65, color: "#020202" },
  after: { maxWidth: "920px", margin: "0 auto", padding: "48px 20px 64px", boxSizing: "border-box" },
  tools: { maxWidth: "1100px", margin: "0 auto", padding: "48px 20px" },
  heading: { margin: "0 0 20px", fontSize: "20px", fontWeight: 700, color: "#0f172a" },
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
export default function QRCodeGenerator() {
  const [content, setContent] = useState("https://example.com");
  const [size, setSize] = useState(280);
  const [errorLevel, setErrorLevel] = useState("M");
  const [darkColor, setDarkColor] = useState("#0f172a");
  const [lightColor, setLightColor] = useState("#ffffff");
  const [qrDataUrl, setQrDataUrl] = useState("");
  const [qrError, setQrError] = useState("");
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  useEffect(() => {
    let active = true;
    const trimmed = content.trim();
    if (!trimmed) { setQrDataUrl(""); setQrError(""); return; }
    QRCode.toDataURL(trimmed, { width: Number(size) || 280, margin: 2, errorCorrectionLevel: errorLevel, color: { dark: darkColor, light: lightColor } })
      .then((url) => { if (active) { setQrDataUrl(url); setQrError(""); } })
      .catch(() => { if (active) { setQrDataUrl(""); setQrError("Could not encode QR code for the current input."); } });
    return () => { active = false; };
  }, [content, size, errorLevel, darkColor, lightColor]);
  const handleDownloadPng = () => {
    if (!qrDataUrl) return;
    const link = document.createElement("a");
    link.href = qrDataUrl;
    link.download = "qr-code.png";
    document.body.appendChild(link);
    link.click();
    link.remove();
  };
  const handleCopyDataUrl = async () => {
    if (!qrDataUrl) return;
    try { await navigator.clipboard.writeText(qrDataUrl); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch {}
  };
  const handleReset = () => { setContent("https://example.com"); setSize(280); setErrorLevel("M"); setDarkColor("#0f172a"); setLightColor("#ffffff"); };
  return (
    <div {...stylex.props(styles.page)}>
      <div {...stylex.props(styles.breadcrumbWrap)}>
        <Breadcrumb title="Free Online QR Code Generator" subtitle="Generate customizable QR codes for URLs, text, and links with live preview, PNG download, and error correction controls." breadcrumbs={[{ label: "Home", link: "/" }, { label: "Generator Tools", link: "/tools" }, { label: "QR Code Generator" }]} />
      </div>
      <section {...stylex.props(styles.toolSection)}>
        <div {...stylex.props(styles.container)}>
          <div {...stylex.props(styles.header)}>
            <div {...stylex.props(styles.titleGroup)}>
              <h2 {...stylex.props(styles.title)}>QR Code Generator</h2>
              <span {...stylex.props(styles.statsBadge)}>{size}×{size} px • ECC {errorLevel}</span>
            </div>
            <div {...stylex.props(styles.btnGroup)}>
              <button type="button" onClick={handleReset} {...stylex.props(styles.secondaryBtn)}>Reset</button>
              <button type="button" onClick={handleCopyDataUrl} disabled={!qrDataUrl} {...stylex.props(styles.secondaryBtn, copied && styles.copiedBtn)}>{copied ? "Copied ✓" : "Copy Data URL"}</button>
              <button type="button" onClick={handleDownloadPng} disabled={!qrDataUrl} {...stylex.props(styles.primaryBtn)}>Download PNG</button>
            </div>
          </div>
          <div {...stylex.props(styles.grid)}>
            <div {...stylex.props(styles.formColumn)}>
              <div {...stylex.props(styles.field)}>
                <label htmlFor="qr-content" {...stylex.props(styles.label)}>URL or Text Content</label>
                <textarea id="qr-content" value={content} onChange={(e) => setContent(e.target.value)} placeholder="https://example.com or any text..." {...stylex.props(styles.textarea)} />
              </div>
              <div {...stylex.props(styles.rowTwo)}>
                <div {...stylex.props(styles.field)}>
                  <label htmlFor="qr-size" {...stylex.props(styles.label)}>Image Size</label>
                  <select id="qr-size" value={size} onChange={(e) => setSize(Number(e.target.value))} {...stylex.props(styles.input)}>
                    {[200, 280, 400, 600].map((px) => <option key={px} value={px}>{px} × {px} px</option>)}
                  </select>
                </div>
                <div {...stylex.props(styles.field)}>
                  <label htmlFor="qr-ecc" {...stylex.props(styles.label)}>Error Correction</label>
                  <select id="qr-ecc" value={errorLevel} onChange={(e) => setErrorLevel(e.target.value)} {...stylex.props(styles.input)}>
                    <option value="L">L — Low (~7%)</option>
                    <option value="M">M — Medium (~15%)</option>
                    <option value="Q">Q — Quartile (~25%)</option>
                    <option value="H">H — High (~30%)</option>
                  </select>
                </div>
              </div>
              <div {...stylex.props(styles.rowTwo)}>
                <div {...stylex.props(styles.field)}>
                  <label htmlFor="qr-dark" {...stylex.props(styles.label)}>Foreground Color</label>
                  <input id="qr-dark" type="color" value={darkColor} onChange={(e) => setDarkColor(e.target.value)} {...stylex.props(styles.colorInput)} />
                </div>
                <div {...stylex.props(styles.field)}>
                  <label htmlFor="qr-light" {...stylex.props(styles.label)}>Background Color</label>
                  <input id="qr-light" type="color" value={lightColor} onChange={(e) => setLightColor(e.target.value)} {...stylex.props(styles.colorInput)} />
                </div>
              </div>
            </div>
            <div {...stylex.props(styles.previewCard)}>
              <span {...stylex.props(styles.label)}>Live QR Preview</span>
              <div {...stylex.props(styles.qrBox)}>
                {qrDataUrl ? <img src={qrDataUrl} alt="Generated QR code" {...stylex.props(styles.qrImage)} /> : <p {...stylex.props(styles.hint)}>Enter a URL or text to generate a QR code</p>}
              </div>
              {qrError ? <p {...stylex.props(styles.errorText)}>{qrError}</p> : <p {...stylex.props(styles.hint)}>{content.trim().length} characters encoded • Generated locally</p>}
            </div>
          </div>
        </div>
      </section>
      <section aria-labelledby="qr-faq-heading" {...stylex.props(styles.faqSection)}>
        <DefaultLightheading id="qr-faq-heading" heading="Frequently Asked Questions" para="Answers about QR code encoding, error correction levels, scanning reliability, and PNG downloads." />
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
        <h2 id="yt-related-tools-heading" {...stylex.props(styles.heading)}>More Free Tools</h2>
        <ToolsCard items={relatedTools} />
      </section>
    </div>
  );
}