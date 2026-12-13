import React from "react";
import * as stylex from "@stylexjs/stylex";
import Image from "next/image";
import Link from "next/link";
import Animation from "@/components/global-components/Animation";
import full from "../../../assets/images/full-stack-developer-node.png";
import res from "../../../assets/images/responsive.png";
import post from "../../../assets/images/postman.png";
import fd from "../../../assets/images/frontend-developer.png";
import js from "../../../assets/images/javascript.png";
import sql from "../../../assets/images/sql.png";
import csharp from "../../../assets/images/c.png";
import nodeImg from "../../../assets/images/node.png";
import css from "../../../assets/images/css.png";
import html from "../../../assets/images/html.png";
import a from "../../../assets/images/react.png";
import b from "../../../assets/images/mysql.png";
import c from "../../../assets/images/mongo.png";
import Heading from "@/components/shared-components/heading/Heading";
import { Breadcrumb } from "@/components/shared-components/breadcrumb/Breadcrumb";
const styles = stylex.create({
  container: { backgroundColor: "rgb(255, 255, 255)", margin: "0 auto", padding: "6rem 2rem" },
  certificate: { display: "grid", maxWidth: "1220px", margin: "0 auto", gap: "12px", gridTemplateColumns: { default: "repeat(3, 1fr)", "@media (max-width: 768px)": "repeat(2, 1fr)", "@media (max-width: 480px)": "1fr" } },
  image: { width: "100%", objectFit: "contain", height: { default: "290px", "@media (max-width: 768px)": "260px", "@media (max-width: 480px)": "260px" }, borderRadius: "8px", display: "block", ":hover": { transform: "translateY(-5px)" } },
});
const certificate = [
  { id: "responsive-web-design-fcc", src: full, alt: "Full Stack Developer in India", link: "https://www.freecodecamp.org/certification/fcc0eff59a2-6ba3-4acc-923c-f68ff0f8c431/responsive-web-design" },
  { id: "postman-api-w3schools", src: post, alt: "Full Stack Developer Certifications", link: "https://verify.w3schools.com/1RO9QVGNHC" },
  { id: "full-stack-node-w3schools", src: res, alt: "Full Stack Web Development Skills", link: "https://verify.w3schools.com/1ROXP4ZZ1C" },
  { id: "frontend-developer-w3schools", src: fd, alt: "Web Development Certifications India", link: "https://verify.w3schools.com/1RO9QVGNHC" },
  { id: "javascript-algorithms-fcc", src: js, alt: "Full Stack Developer India", link: "https://www.freecodecamp.org/certification/fcc0eff59a2-6ba3-4acc-923c-f68ff0f8c431/javascript-algorithms-and-data-structures-v8" },
  { id: "sql-hackerrank", src: sql, alt: "Full Stack Developer Certifications", link: "https://www.hackerrank.com/certificates/22f1961a6cff" },
  { id: "foundational-csharp-microsoft", src: csharp, alt: "Foundational C# with Microsoft certificate", link: "https://www.freecodecamp.org/certification/fcc0eff59a2-6ba3-4acc-923c-f68ff0f8c431/foundational-c-sharp-with-microsoft" },
  { id: "node-w3schools", src: nodeImg, alt: "Web Development Skills", link: "https://verify.w3schools.com/1ROXP576PM" },
  { id: "css-w3schools", src: css, alt: "Full stack developer in India", link: "https://verify.w3schools.com/1RNY0OPMEN" },
  { id: "html-w3schools", src: html, alt: "Full Stack Developer Certifications in India", link: "https://verify.w3schools.com/1RNPPGIK09" },
  { id: "react-w3schools", src: a, alt: "Professional Development Certifications", link: "https://verify.w3schools.com/1ROOS1ZZWF" },
  { id: "mysql-w3schools", src: b, alt: "full stack development", link: "https://verify.w3schools.com/1ROHMP8QOP" },
  { id: "mongo-w3schools", src: c, alt: "Full Stack Developer in India", link: "https://verify.w3schools.com/1ROAFBR0QL" },
];
const Certificate = () => (
  <>
    <Breadcrumb title="Certificates" subtitle="Verified credentials in responsive web design, frontend development, and full-stack Node.js development." breadcrumbs={[{ label: "Home", link: "/" }, { label: "Certificates" }]} />
    <section aria-labelledby="cert-heading" {...stylex.props(styles.container)}>
      <Animation y={20} delay={0.05}>
        <header id="cert-heading">
          <Heading heading="Certificates" para="Verified certifications showcasing practical skills across responsive design, frontend interfaces, and Node.js full-stack development." />
        </header>
      </Animation>
      <div {...stylex.props(styles.certificate)}>
        {certificate.map(({ id, src, link, alt }, i) => (
          <Animation key={id} delay={i * 0.06} y={24}>
            <figure style={{ margin: 0, boxShadow: "rgba(0, 0, 0, 0.24) 0px 3px 8px", borderRadius: "8px" }}>
              <Link href={link} target="_blank" rel="noopener noreferrer">
                <Image src={src} alt={alt} {...stylex.props(styles.image)} />
              </Link>
            </figure>
          </Animation>
        ))}
      </div>
    </section>
  </>
);
export default Certificate;