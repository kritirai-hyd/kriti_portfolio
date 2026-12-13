import React from "react";
import * as stylex from "@stylexjs/stylex";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import Lightheading from "@/components/shared-components/heading/Lightheading";
import { Breadcrumb } from "@/components/shared-components/breadcrumb/Breadcrumb";
import Contact from "@/components/global-components/contact/Contact";
import a from "../../../assets/images/color-picker.png";
import b from "../../../assets/images/google-input.png";
import c from "../../../assets/images/meta-tag.png";
import d from "../../../assets/images/json.png";
import e from "../../../assets/images/qrcode.png";
import f from "../../../assets/images/youtube.png";
import g from "../../../assets/images/llms.png";
import h from "../../../assets/images/sitemap.png";
import Animation from "@/components/global-components/Animation";
const styles = stylex.create({
  tools: { minHeight: "80vh", paddingBlock: "65px", paddingInline: "20px", backgroundColor: "#1647f6" },
  container: { maxWidth: "1220px", marginInline: "auto" },
  tool: { display: "grid", gridTemplateColumns: { default: "repeat(3, 1fr)", "@media (max-width: 900px)": "repeat(2, 1fr)", "@media (max-width: 650px)": "1fr" }, gridAutoRows: "minmax(300px, auto)", gap: "16px", marginTop: "35px" },
  card: { position: "relative", overflow: "hidden", minHeight: "300px", borderRadius: "10px", backgroundColor: "#fff", display: "flex", flexDirection: "column", transition: "transform 0.25s ease, box-shadow 0.25s ease", ":hover": { transform: "translateY(-4px)", boxShadow: "0 18px 36px rgba(0, 0, 0, 0.18)" } },
  wrap: { width: "100%", height: "220px", overflow: "hidden", backgroundColor: "#f8fafc", display: "flex", alignItems: "center", justifyContent: "center" },
  image: { objectFit: "cover", width: "100%", height: "100%", display: "block" },
  bottom: { flex: 1, padding: "14px 20px", backgroundColor: "rgba(255, 255, 255, 0.92)", boxShadow: "0 15px 40px #0008", backdropFilter: "blur(18px) saturate(160%)", zIndex: 2 },
  link: { textDecoration: "none", display: "block", height: "100%" },
  title: { fontSize: "1rem", fontWeight: 700, marginTop: 0, marginBottom: "6px", color: "rgb(22, 71, 246)", lineHeight: 1.35 },
  category: { color: "#334155", fontSize: "0.75rem", display: "block", textTransform: "capitalize" },
});
const tools = [
  { id: 1, title: "Color Picker", category: "Design Tools", slug: "online-color-picker", src: a, alt: "Free online color picker tool" },
  { id: 2, title: "Google Input", category: "Text and Input Tools", slug: "google-input-tools", src: b, alt: "Google input tools for typing in different languages" },
  { id: 3, title: "Meta Tag Generator", category: "SEO Tools", slug: "meta-tag-generator", src: c, alt: "Free SEO meta tag generator tool" },
  { id: 4, title: "JSON Viewer", category: "Developer Tools", slug: "online-json-viewer", src: d, alt: "Online JSON viewer and formatter tool" },
  { id: 5, title: "QR Code Generator", category: "Generator Tools", slug: "free-qr-code-generator", src: e, alt: "Free online QR code generator" },
  { id: 6, title: "YouTube Tag Generator", category: "YouTube Tools", slug: "youtube-tag-generator", src: f, alt: "Free YouTube tag generator for SEO" },
  { id: 7, title: "LLMs.txt Generator", category: "SEO Tools", slug: "llms-txt-generator", src: g, alt: "Free LLMs.txt generator for AI SEO and website optimization" },
{ id: 8, title: "XML Sitemap Generator", category: "SEO Tools", slug: "xml-sitemap-generator", src: h, alt: "Free XML sitemap generator for website SEO and search engine indexing" },
];
const Tools = () => (
  <>
    <Breadcrumb title="Tools" subtitle="Explore free online tools designed to simplify everyday tasks, boost productivity, and make your workflow easier." breadcrumbs={[{ label: "Home", link: "/" }, { label: "Tools" }]} />
    <main {...stylex.props(styles.tools)}>
      <div {...stylex.props(styles.container)}>
        <Animation y={20} delay={0.05}>
          <Lightheading heading="Explore Our Tools" para="Discover useful online tools for developers, designers, creators, and everyday tasks. Simple, practical, and easy-to-use solutions." />
        </Animation>
        <section aria-label="Featured tools" {...stylex.props(styles.tool)}>
          {tools.map((tool, i) => (
            <Animation key={tool.id} delay={i * 0.08} y={24}>
              <article {...stylex.props(styles.card)}>
                <Link href={`/tools/${tool.slug}`} {...stylex.props(styles.link)}>
                  <div {...stylex.props(styles.wrap)}><Image src={tool.src} alt={tool.alt} {...stylex.props(styles.image)} /></div>
                  <div {...stylex.props(styles.bottom)}><h3 {...stylex.props(styles.title)}>{tool.title}</h3><span {...stylex.props(styles.category)}>{tool.category}</span></div>
                </Link>
              </article>
            </Animation>
          ))}
        </section>
      </div>
    </main>
    <Contact />
  </>
);
export default Tools;