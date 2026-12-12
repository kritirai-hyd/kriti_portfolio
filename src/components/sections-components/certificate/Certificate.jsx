import * as stylex from "@stylexjs/stylex";
import Image from "next/image";
import fullStackNodeImg from "../../../assets/images/full-stack-developer-node.png";
import responsiveImg from "../../../assets/images/responsive.png";
import postmanImg from "../../../assets/images/postman.png";
import frontendDevImg from "../../../assets/images/frontend-developer.png";
import javascriptImg from "../../../assets/images/javascript.png";
import sqlImg from "../../../assets/images/sql.png";
import cSharpImg from "../../../assets/images/c.png";
import nodeImg from "../../../assets/images/node.png";
import cssImg from "../../../assets/images/css.png";
import htmlImg from "../../../assets/images/html.png";
import a from "../../../assets/images/react.png";
import b from "../../../assets/images/mysql.png";
import c from "../../../assets/images/mongo.png";

import Heading from "@/components/shared-components/heading/Heading";
import { Breadcrumb } from "@/components/shared-components/breadcrumb/Breadcrumb";

import Link from "next/link";

const styles = stylex.create({
  container: { backgroundColor: "rgb(255, 255, 255)", margin: "0 auto", padding: "6rem 2rem" },
  certificate: {
    display: "grid",
    maxWidth: "1220px",
    margin: "0 auto",
    gap: "6px",
    gridTemplateColumns: {
      default: "repeat(3, 1fr)",
      "@media (max-width: 768px)": "repeat(2, 1fr)",
      "@media (max-width: 480px)": "1fr",
    },
  },
  image: {
    width: "100%",
    objectFit: "contain",
    height: {
      default: "290px",
      "@media (max-width: 768px)": "260px",
      "@media (max-width: 480px)": "260px",
    },
    borderRadius: "8px",
    display: "block",
    ":hover": { transform: "translateY(-5px)" },
  },
  actions: { margin: "20px auto", display: "flex", alignItems: "center", justifyContent: "center" },
});

const items = [
  {
    id: "responsive-web-design-fcc",
    src: fullStackNodeImg,
    alt: "Responsive web design certificate",
    link: "https://www.freecodecamp.org/certification/fcc0eff59a2-6ba3-4acc-923c-f68ff0f8c431/responsive-web-design",
  },
  {
    id: "postman-api-w3schools",
    src: postmanImg,
    alt: "Postman and API certificate",
    link: "https://verify.w3schools.com/1RO9QVGNHC",
  },
  {
    id: "full-stack-node-w3schools",
    src: responsiveImg,
    alt: "Full-stack developer Node.js certificate",
    link: "https://verify.w3schools.com/1ROXP4ZZ1C",
  },
  {
    id: "frontend-developer-w3schools",
    src: frontendDevImg,
    alt: "Frontend developer certificate",
    link: "https://verify.w3schools.com/1RO9QVGNHC",
  },
  {
    id: "javascript-algorithms-fcc",
    src: javascriptImg,
    alt: "JavaScript algorithms and data structures certificate",
    link: "https://www.freecodecamp.org/certification/fcc0eff59a2-6ba3-4acc-923c-f68ff0f8c431/javascript-algorithms-and-data-structures-v8",
  },
  {
    id: "sql-hackerrank",
    src: sqlImg,
    alt: "SQL certificate",
    link: "https://www.hackerrank.com/certificates/22f1961a6cff",
  },
  {
    id: "foundational-csharp-microsoft",
    src: cSharpImg,
    alt: "Foundational C# with Microsoft certificate",
    link: "https://www.freecodecamp.org/certification/fcc0eff59a2-6ba3-4acc-923c-f68ff0f8c431/foundational-c-sharp-with-microsoft",
  },
  {
    id: "node-w3schools",
    src: nodeImg,
    alt: "Node.js certificate",
    link: "https://verify.w3schools.com/1ROXP576PM",
  },
  {
    id: "css-w3schools",
    src: cssImg,
    alt: "CSS certificate",
    link: "https://verify.w3schools.com/1RNY0OPMEN",
  },
  {
    id: "html-w3schools",
    src: htmlImg,
    alt: "HTML certificate",
    link: "https://verify.w3schools.com/1RNPPGIK09",
  },,
  {
    id: "node-w3schools",
    src: a,
    alt: "Node.js certificate",
    link: "https://verify.w3schools.com/1ROOS1ZZWF",
  },
  {
    id: "css-w3schools",
    src: b,
    alt: "CSS certificate",
    link: "https://verify.w3schools.com/1ROHMP8QOP",
  },
  {
    id: "html-w3schools",
    src: c,
    alt: "HTML certificate",
    link: "https://verify.w3schools.com/1ROAFBR0QL",
  },
];

const Certificate = () => {
  return (
      <>
    <Breadcrumb
      title="Certificates"
      subtitle="Verified credentials in responsive web design, frontend development, and full-stack Node.js development."
      breadcrumbs={[
        { label: "Home", link: "/" },
        { label: "Certificates" },
      ]}
    />

    <section aria-labelledby="cert-heading" {...stylex.props(styles.container)}>
      <header id="cert-heading">
        <Heading
          heading="Certificates"
          para="Verified certifications showcasing practical skills across responsive design, frontend interfaces, and Node.js full-stack development."
        />
      </header>
      <div {...stylex.props(styles.certificate)}>
        {items.map(({ id, src, link, alt }) => (
          <figure
            key={id}
            style={{ margin: 0, boxShadow: "rgba(0, 0, 0, 0.24) 0px 3px 8px", borderRadius: "8px" }}
          >
            <Link href={link} target="_blank" rel="noopener noreferrer">
              <Image src={src} alt={alt} {...stylex.props(styles.image)} />
            </Link>
          </figure>
        ))}
      </div>
   
    </section>
  </>
  )
}

export default Certificate;