"use client";
import React, { useEffect, useState } from "react";
import * as stylex from "@stylexjs/stylex";
import Button from "@/components/shared-components/button/Button";
import { File } from "lucide-react";
import Image from "next/image";
import Animation from "../Animation";
import a from "../../../assets/images/express.png";
import b from "../../../assets/images/next-js.svg";
import c from "../../../assets/images/node-js.svg";
import d from "../../../assets/images/visual.svg";

const services = ["Web Development", "App Development"];
const icons = stylex.keyframes({
  "0%, 100%": { transform: "translate3d(0, 0, 0) rotate(-6deg)", opacity: 0.75 },
  "25%": { transform: "translate3d(0, -12px, 0) rotate(2deg)", opacity: 0.9 },
  "50%": { transform: "translate3d(0, -20px, 0) rotate(6deg)", opacity: 1 },
  "75%": { transform: "translate3d(0, -10px, 0) rotate(-2deg)", opacity: 0.9 },
});
const s = stylex.create({
  hero: { minHeight: "100vh", height: "100dvh", width: "100%", position: "relative", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "120px 24px 80px", boxSizing: "border-box", overflow: "hidden", isolation: "isolate", "@media (max-width: 600px)": { minHeight: "100dvh", padding: "110px 20px 80px" } },
  animate: { position: "absolute", display: "block", objectFit: "contain", height: "auto", pointerEvents: "none", filter: "drop-shadow(0 12px 24px rgba(102, 55, 226, 0.2))", animationName: icons, animationDuration: "4s", animationTimingFunction: "ease-in-out", animationIterationCount: "infinite", willChange: "transform, opacity", "@media (prefers-reduced-motion: reduce)": { animationName: "none", opacity: 1 } },
  w: { width: "clamp(38px, 4vw, 66px)", top: "8%", left: "6%", animationDelay: "0s", animationDuration: "4s", "@media (max-width: 768px)": { top: "6%", left: "4%" }, "@media (max-width: 480px)": { top: "14%", left: "5%" } },
  r: { width: "clamp(38px, 4vw, 66px)", top: "10%", right: "7%", animationDelay: "0.8s", animationDuration: "5s", "@media (max-width: 768px)": { top: "8%", right: "4%" }, "@media (max-width: 480px)": { top: "16%", right: "5%" } },
  l: { width: "clamp(38px, 4vw, 66px)", bottom: "10%", right: "7%", animationDelay: "1.6s", animationDuration: "4.5s", "@media (max-width: 768px)": { bottom: "6%", right: "4%" }, "@media (max-width: 480px)": { bottom: "12%", right: "5%" } },
  m: { width: "clamp(38px, 4vw, 66px)", bottom: "10%", left: "7%", animationDelay: "2.4s", animationDuration: "5.5s", "@media (max-width: 768px)": { bottom: "6%", left: "4%" }, "@media (max-width: 480px)": { bottom: "12%", left: "5%" } },
  container: { position: "relative", zIndex: 2, width: "100%", maxWidth: "900px" },
  heading: { fontSize: "clamp(28px, 5.5vw, 56px)", lineHeight: 1.15, fontWeight: 800, letterSpacing: "-2px", margin: "0 auto 24px", color: "#11111b", textWrap: "balance", "@media (max-width: 600px)": { fontSize: "clamp(27px, 7vw, 38px)", letterSpacing: "-1px", lineHeight: 1.2, marginBottom: "18px" } },
  span: { color: "#1647f6" },
  about: { maxWidth: "760px", margin: "0 auto 34px", fontSize: "clamp(14px, 2vw, 17px)", lineHeight: 1.75, color: "#55566b", "@media (max-width: 600px)": { fontSize: "14px", lineHeight: 1.65, marginBottom: "26px" } },
  connect: { display: "flex", alignItems: "center", justifyContent: "center", flexWrap: "wrap", gap: "16px", "@media (max-width: 480px)": { gap: "12px" } },
});
const coding = [{ src: a, label: "Express.js", pos: s.w }, { src: b, label: "Next.js", pos: s.r }, { src: c, label: "Node.js", pos: s.l }, { src: d, label: "Visual Studio Code", pos: s.m }];

function Typing({ texts = services, type = 60, removing = 35, pause = 1400 }) {
  const [show, setShow] = useState(""), [index, setIndex] = useState(0), [remove, setRemove] = useState(false);
  useEffect(() => {
    let active = true;
    const current = texts[index] ?? "", delay = !remove && show === current ? pause : remove && show === "" ? 300 : remove ? removing : type;
    const timer = setTimeout(() => {
      if (!active) return;
      if (!remove && show === current) setRemove(true);
      else if (remove && show === "") { setRemove(false); setIndex((prev) => (prev + 1) % texts.length); }
      else setShow(remove ? current.slice(0, show.length - 1) : current.slice(0, show.length + 1));
    }, delay);
    return () => { active = false; clearTimeout(timer); };
  }, [show, index, remove, texts, type, removing, pause]);
  return <span>{show}</span>;
}

const Hero = () => (
  <section aria-labelledby="hero-heading" {...stylex.props(s.hero)}>
    {coding.map(({ src, label, pos }, i) => (
      <Animation key={label} white={false} delay={i * 0.1} y={16} duration={0.5}>
        <Image src={src} alt={label} width={60} height={60} {...stylex.props(s.animate, pos)} />
      </Animation>
    ))}
    <div {...stylex.props(s.container)}>
      <Animation white={false} y={24} delay={0.05}>
        <h1 id="hero-heading" {...stylex.props(s.heading)}>Turn Your Vision Into Fast,<br />Scalable <span {...stylex.props(s.span)}><Typing /></span></h1>
      </Animation>
      <Animation white={false} y={24} delay={0.15}>
        <p {...stylex.props(s.about)}>I help startups, founders, and growing businesses design, build, and launch high-performance websites, web applications, and mobile apps that drive growth, improve user experiences, and scale seamlessly with your business.</p>
      </Animation>
      <Animation white={false} y={20} delay={0.25}>
        <div {...stylex.props(s.connect)}><a href="/resume.pdf" download="kriti-rai-resume.pdf" style={{ textDecoration: "none" }}><Button clr="view">Download CV <File size={18} /></Button></a></div>
      </Animation>
    </div>
  </section>
);
export default Hero;