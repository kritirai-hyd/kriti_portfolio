import { useMemo, useState } from "react";
import * as stylex from "@stylexjs/stylex";
import { Breadcrumb } from "@/components/shared-components/breadcrumb/Breadcrumb";
const DefaultLightheading = ({ id, heading, para }) => (
  <div style={{ textAlign: "center", maxWidth: "680px", margin: "0 auto 36px" }}>
    <h2 id={id} style={{ margin: "0 0 10px 0", fontSize: "28px", fontWeight: 700, color: "#ffffff" }}>{heading}</h2>
    {para && <p style={{ margin: 0, fontSize: "14px", lineHeight: 1.6, color: "rgba(255, 255, 255, 0.88)" }}>{para}</p>}
  </div>
);
const SAMPLE_JSON = JSON.stringify({ tool: "JSON Formatter & Viewer", keywords: ["json formatter", "json viewer", "json beautifier"], metrics: { maxVolume: ">100K", difficulty: "Hard", active: true }, tags: ["developer", "utilities", "react"] }, null, 2);
const faqs = [
  { q: "What does a JSON Formatter & Viewer do?", a: "It validates JSON syntax, formats compact or messy payloads with consistent indentation, minifies JSON for smaller payloads, and lets you inspect nested objects and arrays in an interactive tree view." },
  { q: "How do I find and fix JSON syntax errors?", a: "Whenever your input contains invalid syntax—such as a missing comma, trailing comma, single quotes instead of double quotes, or an unclosed bracket—the status badge switches to Invalid JSON and displays the parser error message below the workspace." },
  { q: "What is the difference between Beautify and Minify?", a: "Beautify expands JSON with readable line breaks and two-space indentation for debugging and inspection, while Minify strips unnecessary whitespace to produce a compact single-line string suitable for APIs, query params, or logs." },
  { q: "How does the Tree View help with large or deeply nested JSON?", a: "Tree View breaks objects and arrays into a structured hierarchy with color-coded types and collapsible branches so you can quickly navigate nested keys and array indices without scanning raw braces." },
  { q: "Is my JSON data sent to an external server?", a: "No. Parsing, formatting, minifying, and tree rendering happen directly in your browser using client-side JavaScript, keeping your payloads local." },
];
function countStats(value) {
  let keys = 0, arrays = 0, objects = 0;
  const walk = (node) => {
    if (Array.isArray(node)) { arrays += 1; node.forEach(walk); }
    else if (node !== null && typeof node === "object") { objects += 1; const entries = Object.entries(node); keys += entries.length; entries.forEach(([, v]) => walk(v)); }
  };
  if (value !== null && typeof value === "object") walk(value);
  return { keys, objects, arrays };
}
const styles = stylex.create({
  page: { width: "100%", backgroundColor: "#f8fafc", color: "#0f172a", boxSizing: "border-box" },
  breadcrumbWrap: { maxWidth: "1040px", margin: "0 auto", padding: "24px 20px 16px", boxSizing: "border-box" },
  toolSection: { maxWidth: "1040px", margin: "0 auto", padding: "0 20px 56px", boxSizing: "border-box" },
  container: { width: "100%", padding: "22px", border: "1px solid #e2e8f0", borderRadius: "14px", backgroundColor: "#fff", boxShadow: "0 10px 28px rgba(15,23,42,.06)", boxSizing: "border-box" },
  header: { display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "12px", padding: "0 0 16px", margin: "0 0 16px", borderBottom: "1px solid #f1f5f9" },
  titleGroup: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px" },
  title: { margin: 0, fontSize: "20px", fontWeight: 700, color: "#0f172a", letterSpacing: "-.01em" },
  statusValid: { padding: "4px 10px", borderRadius: "999px", fontSize: "12px", fontWeight: 600, backgroundColor: "#dcfce7", color: "#15803d" },
  statusInvalid: { padding: "4px 10px", borderRadius: "999px", fontSize: "12px", fontWeight: 600, backgroundColor: "#fee2e2", color: "#b91c1c" },
  metaRow: { display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "12px", margin: "0 0 14px", padding: "8px 12px", border: "1px solid #e2e8f0", borderRadius: "8px", backgroundColor: "#f8fafc", fontSize: "12px", color: "#475569" },
  metaGroup: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: "14px" },
  metaStat: { fontWeight: 600, color: "#0f172a" },
  toolbar: { display: "flex", flexWrap: "wrap", gap: "8px" },
  primaryBtn: { padding: "8px 14px", border: "1px solid #2563eb", borderRadius: "8px", backgroundColor: { default: "#2563eb", ":hover": "#1d4ed8" }, color: "#fff", fontSize: "13px", fontWeight: 600, cursor: "pointer", transition: "background-color 140ms ease" },
  secondaryBtn: { padding: "8px 12px", border: "1px solid #cbd5e1", borderRadius: "8px", backgroundColor: { default: "#fff", ":hover": "#f8fafc" }, color: "#334155", fontSize: "13px", fontWeight: 500, cursor: "pointer", transition: "background-color 140ms ease, border-color 140ms ease" },
  activeTabBtn: { backgroundColor: "#eff6ff", borderColor: "#2563eb", color: "#1d4ed8", fontWeight: 600 },
  copiedBtn: { backgroundColor: "#dcfce7", borderColor: "#16a34a", color: "#15803d", fontWeight: 600 },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(340px,1fr))", gap: "16px" },
  panel: { display: "flex", flexDirection: "column", gap: "8px" },
  panelHeader: { display: "flex", alignItems: "center", justifyContent: "space-between" },
  panelLabel: { fontSize: "12px", fontWeight: 700, textTransform: "uppercase", letterSpacing: ".05em", color: "#64748b" },
  textarea: { width: "100%", minHeight: "340px", maxHeight: "480px", padding: "14px", border: "1.5px solid #cbd5e1", borderRadius: "10px", backgroundColor: "#f8fafc", color: "#0f172a", fontSize: "13.5px", lineHeight: 1.55, resize: "vertical", boxSizing: "border-box", outline: "none" },
  textareaFocused: { borderColor: "#2563eb", backgroundColor: "#fff", boxShadow: "0 0 0 3px rgba(37,99,235,.12)" },
  outputBox: { width: "100%", minHeight: "340px", maxHeight: "480px", overflow: "auto", padding: "14px", border: "1.5px solid #1e293b", borderRadius: "10px", backgroundColor: "#0f172a", color: "#e2e8f0", fontSize: "13.5px", lineHeight: 1.55, boxSizing: "border-box", margin: 0, whiteSpace: "pre-wrap", wordBreak: "break-word" },
  treeBox: { width: "100%", minHeight: "340px", maxHeight: "480px", overflow: "auto", padding: "14px", border: "1.5px solid #e2e8f0", borderRadius: "10px", backgroundColor: "#fff", color: "#0f172a", fontSize: "13.5px", lineHeight: 1.6, boxSizing: "border-box" },
  treeRow: { display: "flex", alignItems: "center", gap: "6px", padding: "1px 0" },
  toggleBtn: { display: "inline-flex", alignItems: "center", justifyContent: "center", width: "18px", height: "18px", flexShrink: 0, padding: 0, border: "none", borderRadius: "4px", backgroundColor: { default: "transparent", ":hover": "#f1f5f9" }, color: "#475569", fontSize: "11px", fontWeight: 700, cursor: "pointer" },
  errorBanner: { margin: "14px 0 0", padding: "10px 14px", border: "1px solid #fecaca", borderRadius: "8px", backgroundColor: "#fef2f2", color: "#991b1b", fontSize: "13px" },
  keySpan: { color: "#1d4ed8", fontWeight: 600 },
  stringSpan: { color: "#15803d" },
  numberSpan: { color: "#b45309" },
  boolSpan: { color: "#7e22ce", fontWeight: 600 },
  nullSpan: { color: "#64748b", fontStyle: "italic" },
  darkKey: { color: "#93c5fd" },
  darkString: { color: "#86efac" },
  darkNumber: { color: "#fcd34d" },
  darkBool: { color: "#d8b4fe" },
  darkNull: { color: "#94a3b8", fontStyle: "italic" },
  faqSection: { minHeight: "70vh", padding: "48px 24px", backgroundColor: "rgb(22 71 246)", color: "#F5F3FA" },
  faqContainer: { width: "100%", maxWidth: "850px", margin: "0 auto" },
  faqList: { display: "flex", flexDirection: "column", gap: "14px", margin: 0, padding: 0 },
  faqItem: { overflow: "hidden", borderRadius: "8px", backgroundColor: { default: "rgba(255,255,255,.92)", ":hover": "rgba(255,255,255,.99)" }, boxShadow: "0 15px 40px #0008", backdropFilter: "blur(18px) saturate(160%)" },
  faqTrigger: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px", width: "100%", padding: "18px 24px", border: "none", backgroundColor: "transparent", color: "#000", fontSize: "13px", fontWeight: 500, lineHeight: 1.5, textAlign: "left", cursor: "pointer" },
  faqIcon: { flexShrink: 0, color: "#000", fontSize: "18px", lineHeight: 1 },
  faqAnswer: { margin: "10px 0 0", padding: "0 24px 18px", fontSize: "13px", lineHeight: 1.65, color: "#020202" },
});
const TOKEN_REGEX = /("(?:\\.|[^"\\])*")(\s*:)?|\b(true|false)\b|\b(null)\b|(-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/g;
function HighlightedJson({ text }) {
  const nodes = [];
  let lastIndex = 0, match;
  TOKEN_REGEX.lastIndex = 0;
  while ((match = TOKEN_REGEX.exec(text)) !== null) {
    if (match.index > lastIndex) nodes.push(text.slice(lastIndex, match.index));
    if (match[1] !== undefined) {
      if (match[2] !== undefined) { nodes.push(<span key={`${match.index}-k`} {...stylex.props(styles.darkKey)}>{match[1]}</span>, match[2]); }
      else { nodes.push(<span key={`${match.index}-s`} {...stylex.props(styles.darkString)}>{match[1]}</span>); }
    } else if (match[3] !== undefined) nodes.push(<span key={`${match.index}-b`} {...stylex.props(styles.darkBool)}>{match[3]}</span>);
    else if (match[4] !== undefined) nodes.push(<span key={`${match.index}-n`} {...stylex.props(styles.darkNull)}>{match[4]}</span>);
    else if (match[5] !== undefined) nodes.push(<span key={`${match.index}-num`} {...stylex.props(styles.darkNumber)}>{match[5]}</span>);
    lastIndex = TOKEN_REGEX.lastIndex;
  }
  if (lastIndex < text.length) nodes.push(text.slice(lastIndex));
  return <>{nodes}</>;
}
const KeyLabel = ({ label }) => label !== undefined ? <span {...stylex.props(styles.keySpan)}>"{label}": </span> : null;
function JsonTreeNode({ label, value, depth = 0 }) {
  const [collapsed, setCollapsed] = useState(false);
  const indent = { paddingLeft: `${depth * 16}px` };
  if (value === null || typeof value === "boolean" || typeof value === "number" || typeof value === "string") {
    const valStyle = value === null ? styles.nullSpan : typeof value === "boolean" ? styles.boolSpan : typeof value === "number" ? styles.numberSpan : styles.stringSpan;
    const display = typeof value === "string" ? `"${value}"` : String(value);
    return <div style={indent} {...stylex.props(styles.treeRow)}><KeyLabel label={label} /><span {...stylex.props(valStyle)}>{display}</span></div>;
  }
  const isArr = Array.isArray(value);
  const entries = isArr ? value.map((v, i) => [i, v]) : Object.entries(value);
  const [openCh, closeCh, summary] = isArr ? ["[", "]", `[… ${entries.length} items]`] : ["{", "}", `{… ${entries.length} keys}`];
  if (entries.length === 0) return <div style={indent} {...stylex.props(styles.treeRow)}><KeyLabel label={label} /><span>{openCh + closeCh}</span></div>;
  return (
    <div>
      <div style={indent} {...stylex.props(styles.treeRow)}>
        <button type="button" aria-label={collapsed ? `Expand ${isArr ? "array" : "object"}` : `Collapse ${isArr ? "array" : "object"}`} onClick={() => setCollapsed((c) => !c)} {...stylex.props(styles.toggleBtn)}>{collapsed ? "+" : "−"}</button>
        <KeyLabel label={label} />
        <span>{collapsed ? summary : openCh}</span>
      </div>
      {!collapsed && entries.map(([k, v]) => <JsonTreeNode key={k} label={k} value={v} depth={depth + 1} />)}
      {!collapsed && <div style={indent}>{closeCh}</div>}
    </div>
  );
}
const Json = () => {
  const [rawInput, setRawInput] = useState(SAMPLE_JSON);
  const [viewMode, setViewMode] = useState("formatted");
  const [isFocused, setIsFocused] = useState(false);
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const { parsed, errorMessage, formattedText } = useMemo(() => {
    if (!rawInput.trim()) return { parsed: null, errorMessage: "Input is empty.", formattedText: "" };
    try {
      const data = JSON.parse(rawInput);
      return { parsed: data, errorMessage: "", formattedText: JSON.stringify(data, null, 2) };
    } catch (err) {
      return { parsed: null, errorMessage: err instanceof Error ? err.message : "Invalid JSON", formattedText: "" };
    }
  }, [rawInput]);
  const isValid = !errorMessage && parsed !== null;
  const stats = useMemo(() => {
    const lineCount = rawInput ? rawInput.split("\n").length : 0;
    const byteSize = new Blob([rawInput]).size;
    return { lineCount, byteSize, ...(isValid ? countStats(parsed) : { keys: 0, objects: 0, arrays: 0 }) };
  }, [rawInput, isValid, parsed]);
  const handleTransform = (indent) => {
    if (parsed === null) return;
    setRawInput(JSON.stringify(parsed, null, indent));
    setViewMode("formatted");
  };
  const handleCopy = async () => {
    const textToCopy = formattedText || rawInput;
    if (!textToCopy) return;
    try { await navigator.clipboard.writeText(textToCopy); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch {}
  };
  return (
    <div {...stylex.props(styles.page)}>
      <div {...stylex.props(styles.breadcrumbWrap)}>
        <Breadcrumb title="Online JSON Formatter, Validator & Tree Viewer" subtitle="Format, beautify, minify, validate, and inspect JSON payloads in a clean syntax-highlighted code view or interactive tree viewer." breadcrumbs={[{ label: "Home", link: "/" }, { label: "Developer Tools", link: "/tools" }, { label: "JSON Formatter" }]} />
      </div>
      <section {...stylex.props(styles.toolSection)}>
        <div {...stylex.props(styles.container)}>
          <div {...stylex.props(styles.header)}>
            <div {...stylex.props(styles.titleGroup)}>
              <h2 {...stylex.props(styles.title)}>JSON Formatter & Viewer</h2>
              <span {...stylex.props(isValid ? styles.statusValid : styles.statusInvalid)}>{isValid ? "Valid JSON" : "Invalid JSON"}</span>
            </div>
            <div {...stylex.props(styles.toolbar)}>
              <button type="button" onClick={() => handleTransform(2)} disabled={!isValid} {...stylex.props(styles.primaryBtn)}>Beautify</button>
              <button type="button" onClick={() => handleTransform(0)} disabled={!isValid} {...stylex.props(styles.secondaryBtn)}>Minify</button>
              <button type="button" onClick={() => setViewMode("formatted")} {...stylex.props(styles.secondaryBtn, viewMode === "formatted" && styles.activeTabBtn)}>Formatted</button>
              <button type="button" onClick={() => setViewMode("tree")} {...stylex.props(styles.secondaryBtn, viewMode === "tree" && styles.activeTabBtn)}>Tree View</button>
              <button type="button" onClick={handleCopy} {...stylex.props(styles.secondaryBtn, copied && styles.copiedBtn)}>{copied ? "Copied ✓" : "Copy"}</button>
              <button type="button" onClick={() => setRawInput(SAMPLE_JSON)} {...stylex.props(styles.secondaryBtn)}>Sample</button>
              <button type="button" onClick={() => setRawInput("")} {...stylex.props(styles.secondaryBtn)}>Clear</button>
            </div>
          </div>
          <div {...stylex.props(styles.metaRow)}>
            <div {...stylex.props(styles.metaGroup)}>
              <span>Lines: <span {...stylex.props(styles.metaStat)}>{stats.lineCount}</span></span>
              <span>Size: <span {...stylex.props(styles.metaStat)}>{stats.byteSize} B</span></span>
              {isValid && <>
                <span>Keys: <span {...stylex.props(styles.metaStat)}>{stats.keys}</span></span>
                <span>Objects: <span {...stylex.props(styles.metaStat)}>{stats.objects}</span></span>
                <span>Arrays: <span {...stylex.props(styles.metaStat)}>{stats.arrays}</span></span>
              </>}
            </div>
            <span>Client-side JSON parser</span>
          </div>
          <div {...stylex.props(styles.grid)}>
            <div {...stylex.props(styles.panel)}>
              <div {...stylex.props(styles.panelHeader)}><span {...stylex.props(styles.panelLabel)}>Input JSON</span></div>
              <textarea aria-label="Input JSON" value={rawInput} onFocus={() => setIsFocused(true)} onBlur={() => setIsFocused(false)} onChange={(e) => setRawInput(e.target.value)} placeholder="Paste or type JSON here..." {...stylex.props(styles.textarea, isFocused && styles.textareaFocused)} />
            </div>
            <div {...stylex.props(styles.panel)}>
              <div {...stylex.props(styles.panelHeader)}><span {...stylex.props(styles.panelLabel)}>{viewMode === "tree" ? "JSON Tree Viewer" : "Formatted Output"}</span></div>
              {!isValid ? <pre {...stylex.props(styles.outputBox)}>Fix JSON syntax errors to preview output.</pre>
                : viewMode === "tree" ? <div {...stylex.props(styles.treeBox)}><JsonTreeNode value={parsed} /></div>
                : <pre {...stylex.props(styles.outputBox)}><HighlightedJson text={formattedText} /></pre>}
            </div>
          </div>
          {errorMessage && <div role="alert" {...stylex.props(styles.errorBanner)}>{errorMessage}</div>}
        </div>
      </section>
      <section aria-labelledby="json-faq-heading" {...stylex.props(styles.faqSection)}>
        <DefaultLightheading id="json-faq-heading" heading="Frequently Asked Questions" para="Answers about JSON validation, formatting, minifying, tree inspection, and browser privacy." />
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
    </div>
  );
};
export default Json;