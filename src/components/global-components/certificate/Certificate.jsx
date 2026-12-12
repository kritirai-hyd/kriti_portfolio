import * as stylex from "@stylexjs/stylex";
import Image from "next/image";
import a from "../../../assets/images/full-stack-developer-node.png";
import b from "../../../assets/images/responsive.png";
import c from "../../../assets/images/postman.png";
import Heading from "@/components/shared-components/heading/Heading";
import Button from "@/components/shared-components/button/Button";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
const styles = stylex.create({
  container: { backgroundColor: "rgb(255, 255, 255)", margin: "0 auto", padding: "6rem 2rem" },
  certificate: {
    display: "grid", maxWidth: "1220px", margin: "0 auto", gap: "6px",
    gridTemplateColumns: { default: "repeat(3, 1fr)", "@media (max-width: 768px)": "repeat(2, 1fr)", "@media (max-width: 480px)": "1fr" },
  },
  image: {
    width: "100%", objectFit: "contain", height:{ default: "290px", "@media (max-width: 768px)": "260px", "@media (max-width: 480px)": "260px" }, borderRadius: "8px", display: "block",
   
    ":hover": { transform: "translateY(-5px)" },
  },
  actions: { margin: "20px auto", display: "flex", alignItems: "center", justifyContent: "center" },
});
const items = [
  { id: "responsive", src: a, alt: "Responsive web design certificate" },
  { id: "frontend", src: c, alt: "Frontend developer certificate" },
  { id: "fullstack", src: b, alt: "Full-stack developer Node.js certificate" },
];
const Certificate = () => (
  <section aria-labelledby="cert-heading" {...stylex.props(styles.container)}>
    <header id="cert-heading"><Heading heading="Featured Projects" para="Explore some of the projects I've built, combining creative ideas, modern technologies, and clean development practices to create meaningful digital experiences." /></header>
    <div {...stylex.props(styles.certificate)}>
      {items.map(({ id, src, alt }) => <figure key={id} style={{ margin: 0, boxShadow:"rgba(0, 0, 0, 0.24) 0px 3px 8px",borderRadius:"8px" }}><Image src={src} alt={alt} {...stylex.props(styles.image)} /></figure>)}
    </div>
    <footer {...stylex.props(styles.actions)}><Link href="/certificate"><Button clr="view">View More Certificate <ChevronRight size={18} /></Button></Link></footer>
  </section>
);
export default Certificate;