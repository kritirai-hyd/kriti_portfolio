import { useEffect, useMemo, useRef, useState } from "react";
import * as stylex from "@stylexjs/stylex";
import { Breadcrumb } from "@/components/shared-components/breadcrumb/Breadcrumb";
import Heading from "@/components/shared-components/heading/Lightheading";
import ToolsCard from "@/components/shared-components/tcard/Cards";
const tools = [
  { id: 1, title: "llms.txt Generator", category: "AI & SEO Tools", slug: "llms-txt-generator", description: "Build and download structured llms.txt files for AI crawlers." },
  { id: 2, title: "XML Sitemap Generator", category: "SEO Tools", slug: "xml-sitemap-generator", description: "Create XML sitemaps for better search engine crawling." },
  { id: 3, title: "JSON Formatter & Viewer", category: "Developer Tools", slug: "json-formatter", description: "Validate, beautify, minify, and inspect JSON data in a tree view." },
];
const faqs = [
  { q: "How do I pick or enter a specific color in the Color Picker?", a: "You can drag across the two-dimensional saturation and brightness canvas, slide the hue bar below it to shift the base hue, click any shade in the top bar or harmony strip, or type a 6-digit HEX code (or comma-separated RGB values) directly into the input field to update the swatch and readouts in real time." },
  { q: "What is the difference between HEX, RGB, HSL, and OKLCH color formats?", a: "HEX is a compact six-character hexadecimal code widely used in web stylesheets and design handoffs, while RGB represents red, green, and blue channels from 0 to 255. HSL expresses color through hue, saturation, and lightness for intuitive adjustments, and OKLCH uses perceptually uniform lightness, chroma, and hue so shades at similar lightness look balanced across different hues." },
  { q: "How do Analogous, Complementary, Split Complementary, and Triadic harmonies work?", a: "Analogous colors sit next to each other on the color wheel for smooth, low-tension palettes, whereas Complementary pairs sit directly opposite (180 degrees apart) for high contrast. Split Complementary combines a base color with the two hues adjacent to its complement for strong contrast with less harshness, and Triadic spaces three hues evenly around the wheel (120 degrees apart) for vibrant, balanced combinations." },
  { q: "How can I choose colors with strong text contrast and readability?", a: "High-contrast pairings—such as dark text over very light tints or light text over deep, saturated shades—keep headings, labels, and body copy legible across screens. Use the shade strip and large swatch preview to test lighter and darker steps of your chosen hue, and verify foreground-to-background contrast ratios before locking in UI text or buttons." },
  { q: "What do Random palette and Export colors do?", a: "Random palette generates a fresh, high-clarity color so you can quickly explore new directions when starting a design or theme. Export colors copies structured JSON with the selected palette name and color list to your clipboard so you can paste the values straight into your code, design tokens, or notes." },
  { q: "Why might the eyedropper or clipboard copy behave differently across browsers?", a: "The screen eyedropper relies on the browser's EyeDropper API and clipboard copying requires a secure context (HTTPS or localhost) and browser permissions. If either feature is restricted by your browser or an embedded preview frame, you can still select colors manually and highlight or copy the displayed values directly." },
];
const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
const toHexByte = (n) => clamp(Math.round(n), 0, 255).toString(16).padStart(2, "0").toUpperCase();
const normalizeHex = (input) => { const h = input.trim().startsWith("#") ? input.trim() : `#${input.trim()}`; return /^#[0-9A-Fa-f]{6}$/.test(h) ? h.toUpperCase() : null; };
const hexToRgb = (hex) => { const c = hex.replace("#", ""); if (!/^[0-9A-Fa-f]{6}$/.test(c)) return { r: 245, g: 73, b: 39 }; const n = parseInt(c, 16); return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 }; };
const rgbToHex = (r, g, b) => `#${toHexByte(r)}${toHexByte(g)}${toHexByte(b)}`;
function calcHue(rN, gN, bN, max, d) {
  if (d === 0) return 0;
  const raw = max === rN ? ((gN - bN) / d) % 6 : max === gN ? (bN - rN) / d + 2 : (rN - gN) / d + 4;
  return (Math.round(raw * 60) + 360) % 360;
}
function rgbToHsv(r, g, b) {
  const rN = r / 255, gN = g / 255, bN = b / 255, max = Math.max(rN, gN, bN), d = max - Math.min(rN, gN, bN);
  return { h: calcHue(rN, gN, bN, max, d), s: Math.round((max === 0 ? 0 : d / max) * 100), v: Math.round(max * 100) };
}
function hsvToRgb(h, s, v) {
  const hue = ((h % 360) + 360) % 360, sat = clamp(s, 0, 100) / 100, val = clamp(v, 0, 100) / 100;
  const c = val * sat, x = c * (1 - Math.abs(((hue / 60) % 2) - 1)), m = val - c;
  const sectors = [[c, x, 0], [x, c, 0], [0, c, x], [0, x, c], [x, 0, c], [c, 0, x]];
  const [rP, gP, bP] = sectors[Math.floor(hue / 60) % 6];
  return { r: Math.round((rP + m) * 255), g: Math.round((gP + m) * 255), b: Math.round((bP + m) * 255) };
}
function rgbToHsl(r, g, b) {
  const rN = r / 255, gN = g / 255, bN = b / 255, max = Math.max(rN, gN, bN), d = max - Math.min(rN, gN, bN), l = (max + Math.min(rN, gN, bN)) / 2;
  return { h: calcHue(rN, gN, bN, max, d), s: Math.round((d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1))) * 100), l: Math.round(l * 100) };
}
function rgbToOklch(r, g, b) {
  const lin = (c) => { const v = c / 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
  const lr = lin(r), lg = lin(g), lb = lin(b);
  const l_ = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb);
  const m_ = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb);
  const s_ = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb);
  const L = 0.2104542553 * l_ + 0.793617785 * m_ - 0.0040720468 * s_;
  const a = 1.9779984951 * l_ - 2.428592205 * m_ + 0.4505937099 * s_;
  const bVal = 0.0259040371 * l_ + 0.7827717662 * m_ - 0.808675766 * s_;
  const C = Math.sqrt(a * a + bVal * bVal);
  return { l: Number(L.toFixed(2)), c: Number(C.toFixed(2)), h: C < 0.004 ? 0 : (Math.round((Math.atan2(bVal, a) * 180) / Math.PI) + 360) % 360 };
}
function getRelativeLuminance(r, g, b) {
  const ch = (v) => { const n = v / 255; return n <= 0.03928 ? n / 12.92 : Math.pow((n + 0.055) / 1.055, 2.4); };
  return 0.2126 * ch(r) + 0.7152 * ch(g) + 0.0722 * ch(b);
}

const styles = stylex.create({
  page: { width: "100%", backgroundColor: "#fff", padding: "4rem 0", color: "#111827" },
  studioSection: { maxWidth: "1120px", margin: "0 auto", padding: "0 20px 56px", boxSizing: "border-box" },
  studioShell: { backgroundColor: "#fff",borderRadius: "8px", boxShadow: "rgba(0, 0, 0, 0.24) 0px 3px 8px", overflow: "hidden" },
  topBar: { display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "12px", padding: "12px 18px", borderBottom: "1px solid #e5e7eb", backgroundColor: "#fff" },
  topBarLeft: { display: "flex", alignItems: "center", flexWrap: "wrap", gap: "14px" },
  miniSwatchGroup: { display: "inline-flex", alignItems: "center", gap: "6px" },
  miniDot: { width: "22px", height: "22px", borderRadius: "999px", border: "1px solid rgba(0,0,0,0.08)" },
  dropperBtn: { width: "26px", height: "26px", borderRadius: "999px", border: "1px solid #e5e7eb", backgroundColor: "#fff", color: "#374151", fontSize: "12px", cursor: "pointer", display: "inline-flex", alignItems: "center", justifyContent: "center" },
  topMetaItem: { display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "12px", color: "#6b7280" },
  topMetaStrong: { fontWeight: 600, color: "#111827" },
  topBarRight: { display: "flex", alignItems: "center", gap: "10px" },
  shadeStrip: { display: "flex", alignItems: "center", gap: "2px" },
  shadeCell: { width: "16px", height: "18px", border: "none", padding: 0, cursor: "pointer", position: "relative" },
  shadeDot: { width: "4px", height: "4px", borderRadius: "999px", margin: "0 auto" },
  iconAction: { width: "28px", height: "28px", borderRadius: "6px", border: "none", backgroundColor: "transparent", color: "#4b5563", fontSize: "13px", cursor: "pointer", display: "inline-flex", alignItems: "center", justifyContent: "center" },
  mainArea: { padding: "24px 24px 28px" },
  pickerRow: { display: "grid", gridTemplateColumns: "340px 1fr", gap: "22px", alignItems: "stretch" },
  leftPickerCard: { border: "1px solid #e5e7eb", borderRadius: "12px", padding: "14px", backgroundColor: "#fff", display: "flex", flexDirection: "column", gap: "14px" },
  svCanvas: { position: "relative", width: "100%", height: "175px", borderRadius: "8px", cursor: "crosshair", touchAction: "none", overflow: "hidden" },
  whiteGrad: { position: "absolute", inset: 0, background: "linear-gradient(to right,#fff,rgba(255,255,255,0))", pointerEvents: "none" },
  blackGrad: { position: "absolute", inset: 0, background: "linear-gradient(to top,#000,rgba(0,0,0,0))", pointerEvents: "none" },
  svThumb: { position: "absolute", width: "16px", height: "16px", borderRadius: "999px", boxShadow: "rgba(0, 0, 0, 0.24) 0px 3px 8px", transform: "translate(-50%,-50%)", pointerEvents: "none" },
  hueBar: { position: "relative", height: "8px", borderRadius: "999px", background: "linear-gradient(to right,#f00 0%,#ff0 17%,#0f0 33%,#0ff 50%,#00f 67%,#f0f 83%,#f00 100%)", cursor: "pointer", touchAction: "none" },
  hueKnob: { position: "absolute", top: "50%", width: "14px", height: "14px", borderRadius: "999px", border: "2px solid #fff", boxShadow: "0 0 0 1px rgba(0,0,0,0.25),0 1px 3px rgba(0,0,0,0.35)", transform: "translate(-50%,-50%)", pointerEvents: "none" },
  inputBar: { display: "flex", alignItems: "center", gap: "8px", border: "1px solid #e5e7eb", borderRadius: "8px", padding: "6px 8px" },
  inputSwatch: { width: "18px", height: "18px", borderRadius: "999px", flexShrink: 0 },
  valueInput: { flex: 1, minWidth: 0, border: "none", outline: "none", fontSize: "12px", fontWeight: 600, color: "#111827", backgroundColor: "transparent" },
  smallBtn: { border: "1px solid #e5e7eb", borderRadius: "6px", backgroundColor: "#fff", color: "#374151", fontSize: "11px", fontWeight: 500, padding: "4px 8px", cursor: "pointer" },
  actionsGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" },
  secondaryBtn: { height: "36px", borderRadius: "8px", border: "1px solid #e5e7eb", backgroundColor: "#fff", color: "#111827", fontSize: "12px", fontWeight: 600, cursor: "pointer" },
  primaryBtn: { height: "36px", borderRadius: "8px", border: "none", backgroundColor: "#111827", color: "#fff", fontSize: "12px", fontWeight: 600, cursor: "pointer" },
  rightColumn: { display: "flex", flexDirection: "column", gap: "14px" },
  harmonySelect: { width: "100%", height: "38px", borderRadius: "8px", border: "1px solid #e5e7eb", backgroundColor: "#fff", padding: "0 12px", fontSize: "12px", fontWeight: 500, color: "#111827", cursor: "pointer" },
  heroSwatch: { flex: 1, minHeight: "235px", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "16px", fontWeight: 600, letterSpacing: "0.02em", transition: "background-color 120ms ease" },
  harmoniesWrap: { marginTop: "28px" },
  harmoniesHeading: { margin: "0 0 16px", fontSize: "16px", fontWeight: 700, color: "#111827" },
  harmoniesGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px 24px" },
  harmonyCard: { display: "flex", flexDirection: "column", gap: "8px" },
  harmonyCardHeader: { display: "flex", alignItems: "center", justifyContent: "space-between" },
  harmonyTitle: { fontSize: "12px", fontWeight: 600, color: "#374151" },
  harmonyExportBtn: { border: "none", backgroundColor: "transparent", color: "#6b7280", fontSize: "11px", fontWeight: 500, cursor: "pointer", padding: 0 },
  harmonyStrip: { display: "grid", gridTemplateColumns: "repeat(3,1fr)", height: "52px", borderRadius: "8px", overflow: "hidden" },
  harmonySlice: { border: "none", padding: 0, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px", lineHeight: 1 },
  faqSection: { minHeight: "80vh", backgroundColor: "rgb(22 71 246)", color: "#F5F3FA", padding: "48px 24px" },
  faqContainer: { width: "100%", maxWidth: "850px", gap: "48px", margin: "0 auto" },
  faqList: { display: "flex", flexDirection: "column", gap: "14px", margin: 0, padding: 0 },
  faqItem: { borderRadius: "8px", backgroundColor: "rgba(255,255,255,0.92)", boxShadow: "0 5px 20px #0008", backdropFilter: "blur(18px) saturate(160%)", overflow: "hidden", ":hover": { backgroundColor: "rgba(255,255,255,0.99)", boxShadow: "0 15px 40px #0008" } },
  faqTrigger: { width: "100%", padding: "18px 24px", backgroundColor: "transparent", border: "none", color: "#000", fontSize: "13px", fontWeight: 500, lineHeight: 1.5, textAlign: "left", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px", cursor: "pointer" },
  faqIcon: { color: "#000", fontSize: "18px", lineHeight: 1, flexShrink: 0 },
  tools: { maxWidth: "1100px", margin: "0 auto", padding: "48px 20px" },
  heading: { margin: "0 0 20px", fontSize: "20px", fontWeight: 700, color: "#0f172a" },
  faqAnswer: { padding: "0 24px 18px", margin: "10px 0 0", fontSize: "13px", lineHeight: 1.65, color: "#020202" },
});

const Color = () => {
  const [hex, setHex] = useState("#F54927");
  const [draft, setDraft] = useState("#F54927");
  const [format, setFormat] = useState("Hex");
  const [harmonyMode, setHarmonyMode] = useState("Choose harmony...");
  const [copiedLabel, setCopiedLabel] = useState("");
  const [openFaq, setOpenFaq] = useState(0);
  const svRef = useRef(null), hueRef = useRef(null), dragTypeRef = useRef(null);
  const applyHsv = (h, s, v) => { const { r, g, b } = hsvToRgb(h, s, v); setHex(rgbToHex(r, g, b)); };
  const colorInfo = useMemo(() => {
    const { r, g, b } = hexToRgb(hex), hsv = rgbToHsv(r, g, b), hsl = rgbToHsl(r, g, b), oklch = rgbToOklch(r, g, b);
    const contrastTextColor = getRelativeLuminance(r, g, b) > 0.35 ? "#111827" : "#ffffff";
    const shades = [95, 86, 76, 66, 56, 48, 40, 32, 24, 16, 10].map((l) => { const c = hsvToRgb(hsv.h, hsv.s, l); return rgbToHex(c.r, c.g, c.b); });
    const offset = (deg) => { const c = hsvToRgb((hsv.h + deg + 360) % 360, hsv.s || 80, hsv.v || 90); return rgbToHex(c.r, c.g, c.b); };
    const harmonies = { Analogous: [offset(-32), hex, offset(32)], Complementary: [hex, offset(180)], "Split Complementary": [offset(150), hex, offset(210)], Triadic: [hex, offset(120), offset(240)] };
    return { r, g, b, hsv, hsl, oklch, contrastTextColor, shades, harmonies, rgbText: `${r}, ${g}, ${b}`, hslText: `${hsl.h}, ${hsl.s}, ${hsl.l}`, oklchText: `${oklch.l}, ${oklch.c}, ${oklch.h}` };
  }, [hex]);
  const activeFormattedValue = useMemo(() => ({ RGB: colorInfo.rgbText, HSL: colorInfo.hslText, OKLCH: colorInfo.oklchText }[format] || hex), [format, hex, colorInfo]);
  useEffect(() => { setDraft(activeFormattedValue); }, [activeFormattedValue]);
  const setFromSv = (clientX, clientY) => {
    const el = svRef.current; if (!el) return;
    const rect = el.getBoundingClientRect();
    applyHsv(colorInfo.hsv.h, Math.round(clamp((clientX - rect.left) / rect.width, 0, 1) * 100), Math.round((1 - clamp((clientY - rect.top) / rect.height, 0, 1)) * 100));
  };
  const setFromHue = (clientX) => {
    const el = hueRef.current; if (!el) return;
    const rect = el.getBoundingClientRect();
    applyHsv(Math.round(clamp((clientX - rect.left) / rect.width, 0, 1) * 360), colorInfo.hsv.s || 90, colorInfo.hsv.v || 95);
  };
  useEffect(() => {
    const onMove = (e) => { if (!dragTypeRef.current) return; dragTypeRef.current === "sv" ? setFromSv(e.clientX, e.clientY) : setFromHue(e.clientX); };
    const onUp = () => { dragTypeRef.current = null; };
    window.addEventListener("pointermove", onMove); window.addEventListener("pointerup", onUp);
    return () => { window.removeEventListener("pointermove", onMove); window.removeEventListener("pointerup", onUp); };
  });
  const handleDraftChange = (e) => {
    const val = e.target.value; setDraft(val);
    if (format === "Hex") { const parsed = normalizeHex(val); if (parsed) setHex(parsed); }
    else if (format === "RGB") { const p = val.split(",").map((n) => Number(n.trim())); if (p.length === 3 && p.every((n) => Number.isFinite(n) && n >= 0 && n <= 255)) setHex(rgbToHex(p[0], p[1], p[2])); }
  };
  const handleCopy = async (label, text) => { try { await navigator.clipboard.writeText(text); setCopiedLabel(label); setTimeout(() => setCopiedLabel(""), 1300); } catch {} };
  const handleRandomPalette = () => applyHsv(Math.floor(Math.random() * 360), 68 + Math.floor(Math.random() * 28), 78 + Math.floor(Math.random() * 20));
  const handleExportColors = (listName = "Selected Color", list = [hex]) => handleCopy(listName, JSON.stringify({ palette: listName, colors: list }, null, 2));
  const handleEyeDropper = async () => { if (typeof window !== "undefined" && "EyeDropper" in window) { try { const res = await new window.EyeDropper().open(); if (res?.sRGBHex) setHex(res.sRGBHex.toUpperCase()); } catch {} } };
  const pureHueRgb = hsvToRgb(colorInfo.hsv.h, 100, 100);
  const pureHueHex = rgbToHex(pureHueRgb.r, pureHueRgb.g, pureHueRgb.b);
  const displayedHarmonies = harmonyMode === "Choose harmony..." ? Object.entries(colorInfo.harmonies) : Object.entries(colorInfo.harmonies).filter(([k]) => k === harmonyMode);
  return (
    <>
      <Breadcrumb title="Online Color Picker & Converter" subtitle="Pick any color from an interactive palette, inspect live swatches, and convert or copy HEX, RGB, CMYK, HSV, and HSL codes instantly." breadcrumbs={[{ label: "Home", link: "/" }, { label: "Color Tools", link: "/tools" }, { label: "Color Picker" }]} />
      <div {...stylex.props(styles.page)}>
        <section {...stylex.props(styles.studioSection)}>
          <div {...stylex.props(styles.studioShell)}>
            <div {...stylex.props(styles.topBar)}>
              <div {...stylex.props(styles.topBarLeft)}>
                <div {...stylex.props(styles.miniSwatchGroup)}>
                  <span style={{ backgroundColor: hex }} {...stylex.props(styles.miniDot)} />
                  <button type="button" aria-label="Pick color from screen" onClick={handleEyeDropper} {...stylex.props(styles.dropperBtn)}>✎</button>
                </div>
                {[["Hex", hex], ["RGB", colorInfo.rgbText], ["HSL", colorInfo.hslText], ["OKLCH", colorInfo.oklchText]].map(([label, val]) => (
                  <span key={label} {...stylex.props(styles.topMetaItem)}><span>{label}</span><span {...stylex.props(styles.topMetaStrong)}>{val}</span></span>
                ))}
              </div>
              <div {...stylex.props(styles.topBarRight)}>
                <div {...stylex.props(styles.shadeStrip)}>
                  {colorInfo.shades.map((shadeHex, idx) => (
                    <button key={`${shadeHex}-${idx}`} type="button" aria-label={`Select shade ${shadeHex}`} onClick={() => setHex(shadeHex)} style={{ backgroundColor: shadeHex }} {...stylex.props(styles.shadeCell)}>
                      {idx === 5 && <span style={{ backgroundColor: colorInfo.contrastTextColor }} {...stylex.props(styles.shadeDot)} />}
                    </button>
                  ))}
                </div>
                <button type="button" aria-label="Randomize shade" onClick={handleRandomPalette} {...stylex.props(styles.iconAction)}>⇅</button>
                <button type="button" aria-label="Export active color" onClick={() => handleExportColors("Active Color", [hex])} {...stylex.props(styles.iconAction)}>⇪</button>
              </div>
            </div>
            <div {...stylex.props(styles.mainArea)}>
              <div {...stylex.props(styles.pickerRow)}>
                <div {...stylex.props(styles.leftPickerCard)}>
                  <div ref={svRef} style={{ backgroundColor: pureHueHex }} onPointerDown={(e) => { dragTypeRef.current = "sv"; setFromSv(e.clientX, e.clientY); }} {...stylex.props(styles.svCanvas)}>
                    <div {...stylex.props(styles.whiteGrad)} /><div {...stylex.props(styles.blackGrad)} />
                    <div style={{ left: `${colorInfo.hsv.s}%`, top: `${100 - colorInfo.hsv.v}%`, backgroundColor: hex }} {...stylex.props(styles.svThumb)} />
                  </div>
                  <div ref={hueRef} role="slider" aria-label="Hue" aria-valuemin={0} aria-valuemax={360} aria-valuenow={colorInfo.hsv.h} tabIndex={0} onPointerDown={(e) => { dragTypeRef.current = "hue"; setFromHue(e.clientX); }} {...stylex.props(styles.hueBar)}>
                    <div style={{ left: `${(colorInfo.hsv.h / 360) * 100}%`, backgroundColor: pureHueHex }} {...stylex.props(styles.hueKnob)} />
                  </div>
                  <div {...stylex.props(styles.inputBar)}>
                    <span style={{ backgroundColor: hex }} {...stylex.props(styles.inputSwatch)} />
                    <input type="text" aria-label="Color value" value={draft} onChange={handleDraftChange} {...stylex.props(styles.valueInput)} />
                    <button type="button" aria-label="Copy color value" onClick={() => handleCopy("value", activeFormattedValue)} {...stylex.props(styles.smallBtn)}>{copiedLabel === "value" ? "✓" : "⧉"}</button>
                    <select aria-label="Color format" value={format} onChange={(e) => setFormat(e.target.value)} {...stylex.props(styles.smallBtn)}>
                      {["Hex", "RGB", "HSL", "OKLCH"].map((fmt) => <option key={fmt} value={fmt}>{fmt}</option>)}
                    </select>
                  </div>
                  <div {...stylex.props(styles.actionsGrid)}>
                    <button type="button" onClick={handleRandomPalette} {...stylex.props(styles.secondaryBtn)}>Random palette</button>
                    <button type="button" onClick={() => handleExportColors("Palette", [hex])} {...stylex.props(styles.primaryBtn)}>{copiedLabel === "Palette" ? "Copied JSON ✓" : "Export colors ⇪"}</button>
                  </div>
                </div>
                <div {...stylex.props(styles.rightColumn)}>
                  <select aria-label="Choose harmony" value={harmonyMode} onChange={(e) => setHarmonyMode(e.target.value)} {...stylex.props(styles.harmonySelect)}>
                    {["Choose harmony...", "Analogous", "Complementary", "Split Complementary", "Triadic"].map((m) => <option key={m} value={m}>{m}</option>)}
                  </select>
                  <div style={{ backgroundColor: hex, color: colorInfo.contrastTextColor }} {...stylex.props(styles.heroSwatch)}>{hex.replace("#", "")}</div>
                </div>
              </div>
              <div {...stylex.props(styles.harmoniesWrap)}>
                <h3 {...stylex.props(styles.harmoniesHeading)}>Color Harmonies</h3>
                <div {...stylex.props(styles.harmoniesGrid)}>
                  {displayedHarmonies.map(([name, swatches]) => (
                    <div key={name} {...stylex.props(styles.harmonyCard)}>
                      <div {...stylex.props(styles.harmonyCardHeader)}>
                        <span {...stylex.props(styles.harmonyTitle)}>{name}</span>
                        <button type="button" onClick={() => handleExportColors(name, swatches)} {...stylex.props(styles.harmonyExportBtn)}>{copiedLabel === name ? "Copied ✓" : "Export ⇪"}</button>
                      </div>
                      <div style={{ gridTemplateColumns: `repeat(${swatches.length}, 1fr)` }} {...stylex.props(styles.harmonyStrip)}>
                        {swatches.map((swatchHex, index) => (
                          <button key={`${name}-${swatchHex}-${index}`} type="button" aria-label={`Use harmony color ${swatchHex}`} onClick={() => setHex(swatchHex)} style={{ backgroundColor: swatchHex, color: colorInfo.contrastTextColor }} {...stylex.props(styles.harmonySlice)}>
                            {swatchHex.toUpperCase() === hex.toUpperCase() && index === Math.floor(swatches.length / 2) ? "•" : ""}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
        <section aria-labelledby="faq-heading" {...stylex.props(styles.faqSection)}>
          <Heading heading="Frequently Asked Questions" para="Clear answers about timelines, responsiveness, redesigns, maintenance, and pricing before we get started." />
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
          <ToolsCard items={tools} />
        </section>
      </div>
    </>
  );
};
export default Color;