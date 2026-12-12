import React, { useEffect, useState } from "react";
import * as stylex from "@stylexjs/stylex";
import Button from "@/components/shared-components/button/Button";
import { File } from "lucide-react";
import Image from "next/image";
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
  hero: { minHeight: "100vh", width: "100%", position: "relative", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "120px 24px 80px", boxSizing: "border-box", overflow: "hidden", isolation: "isolate", "@media (max-width: 600px)": { minHeight: "90vh", padding: "110px 20px 80px" } },
  animate: { position: "absolute", display: "block", objectFit: "contain", height: "auto", pointerEvents: "none", filter: "drop-shadow(0 12px 24px rgba(102, 55, 226, 0.2))", animationName: icons, animationDuration: "4s", animationTimingFunction: "ease-in-out", animationIterationCount: "infinite", willChange: "transform, opacity", "@media (prefers-reduced-motion: reduce)": { animationName: "none", opacity: 1 } },
  w: { width: "40px", top: "5%", left: "18%", animationDelay: "0s", animationDuration: "4s", "@media (max-width: 768px)": { width: "60px", top: "3%", left: "1%" }, "@media (max-width: 480px)": { width: "50px", top: "16%", left: "7%" } },
  r: { width: "40px", top: "18%", right: "12%", animationDelay: "0.8s", animationDuration: "5s", "@media (max-width: 768px)": { width: "60px", top: "7%", right: "4%" }, "@media (max-width: 480px)": { width: "42px", top: "7%", right: "6%" } },
  l: { width: "40px", bottom: "13%", right: "12%", animationDelay: "1.6s", animationDuration: "4.5s", "@media (max-width: 768px)": { width: "65px", bottom: "1%", right: "0%" }, "@media (max-width: 480px)": { width: "45px", bottom: "10%", right: "14%" } },
  m: { width: "40px", bottom: "13%", left: "14%", animationDelay: "2.4s", animationDuration: "5.5s", "@media (max-width: 768px)": { width: "40px", bottom: "1%", left: "1%" }, "@media (max-width: 480px)": { width: "50px", bottom: "11%", left: "11%" } },
  container: { position: "relative", zIndex: 2, width: "100%", maxWidth: "900px", marginTop: "6rem" },
  heading: { fontSize: "clamp(28px, 5.5vw, 56px)", lineHeight: 1.15, fontWeight: 800, letterSpacing: "-2px", margin: "0 auto 24px", color: "#11111b", textWrap: "balance", "@media (max-width: 600px)": { fontSize: "clamp(27px, 7vw, 38px)", letterSpacing: "-1px", lineHeight: 1.2, marginBottom: "18px" } },
  span: { color: "#1647f6" },
  about: { maxWidth: "760px", margin: "0 auto 34px", fontSize: "clamp(14px, 2vw, 17px)", lineHeight: 1.75, color: "#55566b", "@media (max-width: 600px)": { fontSize: "14px", lineHeight: 1.65, marginBottom: "26px" } },
  connect: { display: "flex", alignItems: "center", justifyContent: "center", flexWrap: "wrap", gap: "16px", "@media (max-width: 480px)": { gap: "12px" } },
});
const coding = [[a, "Express.js", s.w], [b, "Next.js", s.r], [c, "Node.js", s.l], [d, "Visual Studio Code", s.m]];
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
    {coding.map(([src, alt, pos]) => <Image key={alt} src={src} alt={alt} width={40} height={40} {...stylex.props(s.animate, pos)} />)}
    <div {...stylex.props(s.container)}>
      <h1 id="hero-heading" {...stylex.props(s.heading)}>Turn Your Vision Into Fast,<br /> Scalable <span {...stylex.props(s.span)}><Typing /></span></h1>
      <p {...stylex.props(s.about)}>I help startups, founders, and growing businesses design, build, and launch high-performance websites, web applications, and mobile apps that drive growth, improve user experiences, and scale seamlessly with your business.</p>
      <div {...stylex.props(s.connect)}><a href="/resume.pdf" download="kriti-rai-resume.pdf" style={{ textDecoration: "none" }}><Button clr="view">Download CV <File size={18} /></Button></a></div>
    </div>
  </section>
);
export default Hero;