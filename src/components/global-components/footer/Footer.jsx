import React from "react";
import * as stylex from "@stylexjs/stylex";
import { SquareArrowUpRightEnter } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import a from "../../../assets/images/logo.png";
import b from "../../../assets/images/github.svg";
import c from "../../../assets/images/linkedin.svg";
import d from "../../../assets/images/x-icon.svg";
import e from "../../../assets/images/location.svg";
import f from "../../../assets/images/email.svg";
import g from "../../../assets/images/hackerrank.png";
const quick = [{ name: "Home", link: "/" }, { name: "About", link: "about" }, { name: "Services", link: "services" }];
const useful = [{ name: "blogs", link: "blogs" }, { name: "Contact", link: "contact" }, { name: "Certificate", link: "certificate" }];
const socials = [
  { href: "https://www.linkedin.com/in/dev-kritirai", src: b, size: 20, alt: "Full Stack Developer" },
  { href: "https://www.hackerrank.com/profile/kritirai_hyd", src: c, size: 20, alt: "Full Stack Developer in india" },
  { href: "https://www.hackerrank.com/profile/kritirai_hyd", src: g, size: 30, alt: "Fullstack Developer" },
  { href: "https://www.facebook.com/dev.kriti", src: d, size: 20, alt: "Full Stack Web Developer" },
];
const s = stylex.create({
  footer: { width: "100%", padding: "32px 30px 15px", backgroundColor: "rgb(22 71 246)", color: "#25252d", boxSizing: "border-box", "@media (max-width: 768px)": { padding: 16 }, "@media (max-width: 480px)": { padding: 12 } },
  container: { maxWidth: 1200, marginInline: "auto" },
  contact: { minHeight: 122, padding: "22px 9%", display: "flex", alignItems: "center", gap: 35, color: "#000000", backgroundColor: "rgba(255, 255, 255, 0.9)", boxShadow: "0 15px 40px #0008", backdropFilter: "blur(18px) saturate(160%)", borderRadius: 7, marginTop: "-4.3rem", marginBottom: 20, boxSizing: "border-box", "@media (max-width: 768px)": { padding: "16px 20px", gap: 16 }, "@media (max-width: 480px)": { padding: "16px 14px", gap: 11, flexWrap: "wrap" } },
  kriti: { width: 40, height: 40, flexShrink: 0, borderRadius: "5px", border: "1px solid #0000002a", display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: "#fffdfd", color: "rgb(22 71 246)", "@media (max-width: 480px)": { width: 35, height: 35 } },
  left: { flex: 1, minWidth: 0 },
  para: { margin: "0 0 3px", fontSize: 20, fontWeight: 700, lineHeight: 1.3, "@media (max-width: 768px)": { fontSize: 18 }, "@media (max-width: 480px)": { fontSize: 18 } },
  desc: { margin: 0, fontSize: 12, color: "#000000", lineHeight: 1.5 },
  hire: { display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 7, padding: "10px 12px", flexShrink: 0, backgroundColor: "#ffffff", color: "rgb(22 71 246)", textDecoration: "none", borderRadius: 5, fontSize: 12, fontWeight: 700, ":hover": { backgroundColor: "#f0eaff", transform: "translateY(-2px)" }, "@media (max-width: 480px)": { marginLeft: 46, padding: "9px 12px" } },
  navbar: { display: "grid", gridTemplateColumns: "1.65fr 0.85fr 0.9fr 1.3fr", gap: 28, padding: "0 7px 15px", "@media (max-width: 768px)": { gridTemplateColumns: "repeat(1, minmax(0, 1fr))", gap: "28px 20px", padding: "5px 4px 22px" }, "@media (max-width: 480px)": { gap: "25px 14px", paddingTop: 8 } },
  brand: { minWidth: 0 },
  services: { minWidth: 0 },
  logo: { display: "inline-flex", alignItems: "center", gap: 6, color: "#25252d", textDecoration: "none", fontSize: 14, fontWeight: 800, letterSpacing: "-0.5px" },
  socials: { display: "flex", marginTop: "15px", alignItems: "center", gap: 12, "@media (max-width: 480px)": { gap: 10 } },
  heading: { margin: "10px 0", color: "#ffffff", fontSize: "0.95rem", fontWeight: 800, "@media (max-width: 768px)": { fontSize: 16 }, "@media (max-width: 480px)": { fontSize: 9 } },
  list: { listStyle: "none", padding: 0, margin: 0 },
  links: { marginBottom: 5, color: "#fff", fontSize: "0.85rem", lineHeight: 1.3, whiteSpace: "nowrap", borderRadius: 5, overflowWrap: "anywhere", "@media (max-width: 768px)": { fontSize: 11 }, "@media (max-width: 480px)": { fontSize: 10 } },
  slink: { width: "28px", height: "28px", display: "flex", justifyContent: "center", alignItems: "center", color: "#fff", backgroundColor: "#fff", fontSize: "0.85rem", lineHeight: 1.3, whiteSpace: "nowrap", borderRadius: 5, overflowWrap: "anywhere", "@media (max-width: 768px)": { fontSize: 11 }, "@media (max-width: 480px)": { fontSize: 10 } },
  link: { color: "inherit", textDecoration: "none", ":hover": { color: "rgb(201, 255, 150)" } },
  us: { listStyle: "none", padding: 0, margin: 0 },
  details: { display: "flex", alignItems: "flex-start", gap: 8, marginBottom: 5, color: "#fff", fontSize: "0.85rem", lineHeight: 1.3, whiteSpace: "nowrap" },
  copyright: { textAlign: "center", color: "#ffffff", fontSize: 12, paddingBottom: 2, "@media (max-width: 480px)": { paddingTop: 3 } },
});
const Nav = (title, items) => (
  <div {...stylex.props(s.services)}>
    <h3 {...stylex.props(s.heading)}>{title}</h3>
    <ul {...stylex.props(s.list)}>{items.map((item) => <li key={item.link} {...stylex.props(s.links)}><Link href={`./${item.link}`} {...stylex.props(s.link)}>{item.name}</Link></li>)}</ul>
  </div>
);
const Footer = () => (
  <footer {...stylex.props(s.footer)}><div {...stylex.props(s.container)}>
    <div {...stylex.props(s.contact)}>
      <div {...stylex.props(s.kriti)}><Image {...stylex.props(s.logo)} width={30} height={30} src={a} alt="Logo" /></div>
      <div {...stylex.props(s.left)}><h2 {...stylex.props(s.para)}>Let's Work Together</h2><p {...stylex.props(s.desc)}>I help startups, founders, and growing businesses build fast, scalable, and high-performing websites, web applications, and mobile apps.</p></div>
      <a href="mailto:kritirai.hyd@gmail.com" {...stylex.props(s.hire)}><SquareArrowUpRightEnter /></a>
    </div>
    <div {...stylex.props(s.navbar)}>
      <div {...stylex.props(s.brand)}>
        <a href="/" {...stylex.props(s.logo)}><Image {...stylex.props(s.logo)} style={{ backgroundColor: "#fff", borderRadius: "5px" }} width={40} height={40} src={a} alt="Logo" /></a><br />
        <div {...stylex.props(s.socials)}>{socials.map(({ href, src, size, alt }, i) => <div key={i} {...stylex.props(s.slink)}><a href={href}><Image width={size} height={size} src={src} alt={alt} /></a></div>)}</div>
      </div>
      {Nav("QUICK LINKS", quick)}
      {Nav("SERVICES", useful)}
      <div {...stylex.props(s.services)}>
        <h3 {...stylex.props(s.heading)}>CONTACT INFO</h3>
        <ul {...stylex.props(s.us)}>
          <li {...stylex.props(s.details)}><Image width={20} height={20} src={f} alt="Email" /><a href="mailto:kritirai.hyd@gmail.com" {...stylex.props(s.link)}>kritirai.hyd@gmail.com</a></li>
          <li {...stylex.props(s.details)}><Image width={20} height={20} src={e} alt="Location" /><span>Hyderabad, India</span></li>
        </ul>
      </div>
    </div>
    <hr /><br />
    <div {...stylex.props(s.copyright)}><div>© {new Date().getFullYear()} kritirai.com. All rights reserved.</div><div><Link href="https://www.kritirai.com/sitemap.xml">Sitemap</Link></div><div><Link href="https://www.kritirai.com/llms.txt">llms.txt</Link></div></div>
  </div></footer>
);
export default Footer;