import { useEffect, useState } from "react";
import * as stylex from "@stylexjs/stylex";
import { Breadcrumb } from "@/components/shared-components/breadcrumb/Breadcrumb";
import ToolsCard from "@/components/shared-components/tcard/Cards";
const DefaultLightheading = ({ id, heading, para }) => (
  <div style={{ textAlign: "center", maxWidth: "680px", margin: "0 auto 36px" }}>
    <h2 id={id} style={{ margin: "0 0 10px 0", fontSize: "28px", fontWeight: 700, color: "#ffffff" }}>{heading}</h2>
    {para && <p style={{ margin: 0, fontSize: "14px", lineHeight: 1.6, color: "rgba(255, 255, 255, 0.88)" }}>{para}</p>}
  </div>
);
const LANGUAGES = [
  { code: "hi-t-i0-und", label: "Hindi (हिन्दी)" },
  { code: "te-t-i0-und", label: "Telugu (తెలుగు)" },
  { code: "ta-t-i0-und", label: "Tamil (தமிழ்)" },
  { code: "kn-t-i0-und", label: "Kannada (ಕನ್ನಡ)" },
  { code: "ml-t-i0-und", label: "Malayalam (മലയാളം)" },
  { code: "mr-t-i0-und", label: "Marathi (मराठी)" },
  { code: "bn-t-i0-und", label: "Bengali (বাংলা)" },
  { code: "gu-t-i0-und", label: "Gujarati (ગુજરાતી)" },
  { code: "pa-t-i0-und", label: "Punjabi (ਪੰਜਾਬੀ)" },
];
const tools = [
  { id: 1, title: "LLMs.txt Generator", category: "AI SEO Tools", slug: "llms-txt-generator", src: "/images/llms.svg", alt: "LLMs.txt generator", description: "Generate an llms.txt file for AI search optimization." },
  { id: 2, title: "XML Sitemap Generator", category: "SEO Tools", slug: "xml-sitemap-generator", src: "/images/sitemap.svg", alt: "XML sitemap generator", description: "Create XML sitemaps for better search engine crawling." },
  { id: 3, title: "QR Code Generator", category: "Generator Tools", slug: "free-qr-code-generator", src: "/images/qr.svg", alt: "QR code generator", description: "Create and download free QR codes instantly." },
];
const faqs = [
  { q: "How does phonetic transliteration work in this input box?", a: "Type words phonetically using English letters—such as namaste or bharat—and live script suggestions appear for your selected Indian language. Press Space or Enter, or click a suggestion, to insert the script word." },
  { q: "What is the difference between transliteration and translation?", a: "Transliteration converts the pronunciation (phonetics) of a word from Latin/English letters into the target script—for example, typing namaste to get नमस्ते or నమస్తే—rather than translating the meaning into another language." },
  { q: "How do I type normal English words when transliteration is turned on?", a: "Press Esc to dismiss the suggestion list or toggle Transliteration: OFF in the toolbar whenever you want standard unassisted English typing." },
  { q: "Which languages are supported in the language selector?", a: "The selector includes Hindi, Telugu, Tamil, Kannada, Malayalam, Marathi, Bengali, Gujarati, and Punjabi, and you can switch languages at any time while editing your text." },
  { q: "Why might suggestions not appear when offline or behind a strict network?", a: "Live candidate lookup requests suggestions from Google Input Tools over the network, so intermittent connectivity, ad blockers, or network restrictions can temporarily pause suggestions while your text editor remains usable." },
];
const styles = stylex.create({
  page: { width: "100%", padding: "4rem 0", backgroundColor: "#f8fafc", color: "#0f172a" },
  toolSection: { width: "100%", maxWidth: "960px", margin: "0 auto", padding: "0 20px 40px", boxSizing: "border-box" },
  wrapper: { position: "relative", width: "100%", padding: "28px", border: "1px solid #e2e8f0", borderRadius: "18px", backgroundColor: "#fff", boxShadow: "0 12px 40px rgba(15,23,42,.06)", boxSizing: "border-box" },
  cardHeader: { display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "12px", paddingBottom: "18px", marginBottom: "20px", borderBottom: "1px solid #f1f5f9" },
  titleGroup: { display: "flex", alignItems: "center", gap: "12px" },
  title: { margin: 0, color: "#0f172a", fontSize: "21px", fontWeight: 750, letterSpacing: "-.5px" },
  statusPillOn: { padding: "6px 12px", borderRadius: "999px", backgroundColor: "#ecfdf5", color: "#047857", fontSize: "12px", fontWeight: 700 },
  statusPillOff: { padding: "6px 12px", borderRadius: "999px", backgroundColor: "#f1f5f9", color: "#64748b", fontSize: "12px", fontWeight: 600 },
  toolbar: { display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "14px", marginBottom: "16px" },
  controls: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px" },
  langSelect: { padding: "10px 14px", border: { default: "1px solid #e2e8f0", ":focus": "1px solid #6366f1" }, borderRadius: "10px", backgroundColor: "#f8fafc", color: "#334155", fontSize: "14px", fontWeight: 500, cursor: "pointer", outline: "none" },
  toggleBtn: { padding: "10px 16px", border: "1px solid #4f46e5", borderRadius: "10px", backgroundColor: { default: "#4f46e5", ":hover": "#4338ca" }, color: "#fff", fontSize: "14px", fontWeight: 650, cursor: "pointer", transition: "background-color .2s ease" },
  toggleBtnOff: { backgroundColor: { default: "#f1f5f9", ":hover": "#e2e8f0" }, borderColor: "#e2e8f0", color: "#334155" },
  actionBtn: { padding: "10px 14px", border: { default: "1px solid #e2e8f0", ":hover": "1px solid #c7d2fe" }, borderRadius: "10px", backgroundColor: { default: "#fff", ":hover": "#eef2ff" }, color: "#334155", fontSize: "13px", fontWeight: 600, cursor: "pointer", transition: "all .2s ease" },
  copiedBtn: { backgroundColor: "#ecfdf5", borderColor: "#86efac", color: "#047857", fontWeight: 700 },
  editorContainer: { position: "relative" },
  textarea: { width: "100%", minHeight: "240px", padding: "20px", border: "1.5px solid #e2e8f0", borderRadius: "14px", backgroundColor: "#f8fafc", color: "#0f172a", fontSize: "18px", lineHeight: 1.7, resize: "vertical", boxSizing: "border-box", outline: "none", transition: "all .2s ease", "::placeholder": { color: "#94a3b8" } },
  textareaFocused: { borderColor: "#6366f1", backgroundColor: "#fff", boxShadow: "0 0 0 4px rgba(99,102,241,.1)" },
  footer: { display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "8px", marginTop: "14px", color: "#64748b", fontSize: "13px" },
  hint: { color: "#64748b" },
  suggestionBox: { position: "absolute", top: "68px", left: "16px", zIndex: 20, minWidth: "260px", margin: 0, padding: "6px", border: "1px solid #e2e8f0", borderRadius: "14px", backgroundColor: "#fff", boxShadow: "0 16px 40px rgba(15,23,42,.12)", listStyle: "none" },
  suggestionItem: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "11px 14px", borderRadius: "9px", backgroundColor: { default: "transparent", ":hover": "#eef2ff" }, color: "#334155", fontSize: "15px", fontWeight: { default: 450, ":hover": 650 }, cursor: "pointer", transition: "all .15s ease" },
  activeSuggestion: { backgroundColor: "#eef2ff", color: "#4338ca", fontWeight: 700 },
  keyBadge: { color: "#94a3b8", fontSize: "12px", fontWeight: 500 },
  faqSection: { minHeight: "70vh", padding: "64px 24px", backgroundColor: "#f8fafc", color: "#0f172a" },
  faqContainer: { width: "100%", maxWidth: "850px", margin: "0 auto" },
  faqList: { display: "flex", flexDirection: "column", gap: "14px", margin: 0, padding: 0 },
  faqItem: { overflow: "hidden", border: "1px solid #e2e8f0", borderRadius: "14px", backgroundColor: { default: "#fff", ":hover": "#fafaff" }, boxShadow: "0 4px 16px rgba(15,23,42,.035)", transition: "all .2s ease" },
  faqTrigger: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px", width: "100%", padding: "19px 22px", border: "none", backgroundColor: "transparent", color: "#172033", fontSize: "15px", fontWeight: 650, lineHeight: 1.6, textAlign: "left", cursor: "pointer" },
  faqIcon: { flexShrink: 0, color: "#6366f1", fontSize: "20px", fontWeight: 600, lineHeight: 1 },
  faqAnswer: { margin: 0, padding: "0 22px 20px", color: "#64748b", fontSize: "14px", lineHeight: 1.8 },
  afterFaqSection: { maxWidth: "960px", margin: "0 auto", padding: "48px 20px 64px", boxSizing: "border-box" },
});
const getActiveWord = (text) => text.match(/([A-Za-z]+)$/)?.[1] || "";
const GoogleInput = () => {
  const [text, setText] = useState("");
  const [lang, setLang] = useState(LANGUAGES[0].code);
  const [enabled, setEnabled] = useState(true);
  const [suggestions, setSuggestions] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isFocused, setIsFocused] = useState(false);
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const activeWord = getActiveWord(text);
  useEffect(() => {
    if (!enabled || !activeWord) { setSuggestions([]); setActiveIndex(0); return; }
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const url = `https://inputtools.google.com/request?text=${encodeURIComponent(activeWord)}&itc=${encodeURIComponent(lang)}&num=5&cp=0&cs=1&ie=utf-8&oe=utf-8&app=test`;
        const data = await (await fetch(url, { signal: controller.signal })).json();
        if (data[0] === "SUCCESS" && Array.isArray(data[1]?.[0]?.[1])) { setSuggestions(data[1][0][1]); setActiveIndex(0); }
        else setSuggestions([]);
      } catch (err) { if (err.name !== "AbortError") setSuggestions([]); }
    }, 120);
    return () => { clearTimeout(timer); controller.abort(); };
  }, [activeWord, lang, enabled]);
  const commitSuggestion = (chosenWord, trailingChar = " ") => {
    if (!activeWord) return;
    setText(text.replace(/([A-Za-z]+)$/, `${chosenWord}${trailingChar}`));
    setSuggestions([]);
    setActiveIndex(0);
  };
  const handleKeyDown = (e) => {
    if (!enabled || suggestions.length === 0) return;
    if (e.key === "ArrowDown") { e.preventDefault(); setActiveIndex((prev) => (prev + 1) % suggestions.length); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActiveIndex((prev) => (prev - 1 + suggestions.length) % suggestions.length); }
    else if (e.key === " " || e.key === "Enter") { e.preventDefault(); commitSuggestion(suggestions[activeIndex] || activeWord, e.key === "Enter" ? "\n" : " "); }
    else if (e.key === "Escape") setSuggestions([]);
  };
  const handleCopy = async () => {
    if (!text) return;
    try { await navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch {}
  };
  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;
  return (
  <>
        <Breadcrumb title="Free Phonetic Transliteration & Indic Typing Tool" subtitle="Type phonetically in English to write in Hindi, Telugu, Tamil, Kannada, Malayalam, Marathi, Bengali, Gujarati, and Punjabi with live suggestions." breadcrumbs={[{ label: "Home", link: "/" }, { label: "Language Tools", link: "/tools" }, { label: "Indic Transliteration" }]} />
    <div {...stylex.props(styles.page)}>
      <section {...stylex.props(styles.toolSection)}>
        <div {...stylex.props(styles.wrapper)}>
          <div {...stylex.props(styles.cardHeader)}>
            <div {...stylex.props(styles.titleGroup)}>
              <h2 {...stylex.props(styles.title)}>Phonetic Input Editor</h2>
              <span {...stylex.props(enabled ? styles.statusPillOn : styles.statusPillOff)}>{enabled ? "Live Suggestions" : "Paused"}</span>
            </div>
          </div>
          <div {...stylex.props(styles.toolbar)}>
            <div {...stylex.props(styles.controls)}>
              <select aria-label="Target language" value={lang} onChange={(e) => setLang(e.target.value)} {...stylex.props(styles.langSelect)}>
                {LANGUAGES.map((item) => <option key={item.code} value={item.code}>{item.label}</option>)}
              </select>
              <button type="button" onClick={() => { setEnabled((prev) => !prev); setSuggestions([]); }} {...stylex.props(styles.toggleBtn, !enabled && styles.toggleBtnOff)}>
                {enabled ? "Transliteration: ON" : "Transliteration: OFF"}
              </button>
            </div>
            <div {...stylex.props(styles.controls)}>
              <button type="button" onClick={handleCopy} {...stylex.props(styles.actionBtn, copied && styles.copiedBtn)}>{copied ? "Copied ✓" : "Copy Text"}</button>
              <button type="button" onClick={() => { setText(""); setSuggestions([]); }} {...stylex.props(styles.actionBtn)}>Clear</button>
            </div>
          </div>
          <div {...stylex.props(styles.editorContainer)}>
            <textarea
              {...stylex.props(styles.textarea, isFocused && styles.textareaFocused)}
              value={text}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={enabled ? "Type phonetically in English (e.g., namaste, bharat) and press Space or Enter..." : "Standard English typing mode"}
            />
            {enabled && suggestions.length > 0 && (
              <ul {...stylex.props(styles.suggestionBox)} role="listbox">
                {suggestions.map((word, idx) => (
                  <li key={`${word}-${idx}`} role="option" aria-selected={idx === activeIndex} {...stylex.props(styles.suggestionItem, idx === activeIndex && styles.activeSuggestion)} onMouseDown={(e) => { e.preventDefault(); commitSuggestion(word, " "); }}>
                    <span>{word}</span>
                    {idx === activeIndex && <span {...stylex.props(styles.keyBadge)}>Space / Enter</span>}
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div {...stylex.props(styles.footer)}>
            <span {...stylex.props(styles.hint)}>{enabled ? "Use ↑ / ↓ to cycle suggestions • Space inserts • Esc dismisses" : "Transliteration is paused"}</span>
            <span>{wordCount} {wordCount === 1 ? "word" : "words"} • {text.length} chars</span>
          </div>
        </div>
      </section>
      <section aria-labelledby="transliteration-faq-heading" {...stylex.props(styles.faqSection)}>
        <DefaultLightheading id="transliteration-faq-heading" heading="Frequently Asked Questions" para="Answers about phonetic transliteration, supported languages, keyboard shortcuts, and typing modes." />
        <div {...stylex.props(styles.faqContainer)}>
          <dl {...stylex.props(styles.faqList)}>
            {faqs.map(({ q, a }, i) => (
              <div key={q} {...stylex.props(styles.faqItem)}>
                <dt>
                  <button type="button" aria-expanded={openFaq === i} onClick={() => setOpenFaq(openFaq === i ? null : i)} {...stylex.props(styles.faqTrigger)}>
                    <span>{q}</span>
                    <span {...stylex.props(styles.faqIcon)}>{openFaq === i ? "−" : "+"}</span>
                  </button>
                </dt>
                {openFaq === i && <dd {...stylex.props(styles.faqAnswer)}>{a}</dd>}
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section aria-label="Related tools" {...stylex.props(styles.afterFaqSection)}>
        <ToolsCard items={tools} />
      </section>
    </div></>
  );
}
export default GoogleInput;