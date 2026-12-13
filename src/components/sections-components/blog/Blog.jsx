import React from "react";
import * as stylex from "@stylexjs/stylex";
import Image from "next/image";
import Link from "next/link";
import Animation from "@/components/global-components/Animation";
import Lightheading from "@/components/shared-components/heading/Lightheading";
import { Breadcrumb } from "@/components/shared-components/breadcrumb/Breadcrumb";
import Contact from "@/components/global-components/contact/Contact";
import a from "../../../assets/images/build-scalable-full-stack-web-application.png";
import b from "../../../assets/images/improve-website-performance.png";
import c from "../../../assets/images/full-stack-common.png";
import d from "../../../assets/images/production.png";
import e from "../../../assets/images/build-admin.png";
import f from "../../../assets/images/jwt.png";
import g from "../../../assets/images/web-application.png";
import h from "../../../assets/images/design-rest-api.png";
const styles = stylex.create({
  blogs: { minHeight: "80vh", paddingBlock: "65px", paddingInline: "20px", backgroundColor: "#1647f6" },
  container: { maxWidth: "1220px", marginInline: "auto" },
  blog: { display: "grid", gridTemplateColumns: { default: "repeat(3, 1fr)", "@media (max-width: 900px)": "repeat(2, 1fr)", "@media (max-width: 650px)": "1fr" }, gridAutoRows: "minmax(300px, auto)", gap: "16px", marginTop: "35px" },
  card: { position: "relative", overflow: "hidden", minHeight: "300px", borderRadius: "10px", backgroundColor: "#fff", display: "flex", flexDirection: "column" },
  image: { objectFit: "contain", width: "100%", height: "220px", display: "block" },
  bottom: { flex: 1, padding: "14px 20px", backgroundColor: "rgba(255, 255, 255, 0.92)", boxShadow: "0 15px 40px #0008", backdropFilter: "blur(18px) saturate(160%)", zIndex: 2 },
  link: { textDecoration: "none", display: "block" },
  title: { fontSize: "1rem", fontWeight: 700, marginTop: 0, marginBottom: "6px", color: "rgb(22, 71, 246)", lineHeight: 1.35 },
  type: { color: "#334155", fontSize: "0.75rem", display: "block", textTransform: "capitalize" },
});
const blog = [
  { id: 1, title: "How to Build a Scalable Full-Stack Web Application Using Next.js, Node.js and PostgreSQL", type: "full stack development", slug: "build-scalable-full-stack-web-application", src: a, alt: "Full Stack Web Application" },
  { id: 2, title: "How to Improve Website Performance and Core Web Vitals", type: "web performance optimization", slug: "improve-website-performance-core-web-vitals", src: b, alt: "Website performance optimization and Core Web Vitals" },
  { id: 3, title: "Common Full-Stack Development Problems and How to Solve Them", type: "full stack development", slug: "common-full-stack-development-problems-solution", src: c, alt: "Full stack developer" },
  { id: 4, title: "How to Deploy a Full-Stack Application to Production", type: "deployment and devops", slug: "deploy-full-stack-application-to-production", src: d, alt: "Full Stack Development" },
  { id: 5, title: "Building an Admin blog with React, Node.js and PostgreSQL", type: "full stack project development", slug: "build-admin-blog-react-nodejs-postgresql", src: e, alt: "	Full Stack DeploymentL" },
  { id: 6, title: "Secure Authentication Using Node.js, JWT and HTTP-Only Cookies", type: "backend development and authentication", slug: "secure-authentication-nodejs-jwt-http-only-cookies", src: f, alt: "Web Application" },
  { id: 7, title: "Essential Web Application Security Practices Every Full-Stack Developer Should Know", type: "web application security", slug: "essential-web-application-security-practices", src: g, alt: "Full stack web application security and protection practices" },
  { id: 8, title: "Designing Scalable REST APIs with Node.js and Express.js", type: "backend development and rest api", slug: "designing-scalable-rest-apis-nodejs-expressjs", src: h, alt: "REST API Development" },
];
const Blogs = () => (
  <>
    <Breadcrumb title="Blogs" subtitle="Read practical guides, development insights, and step-by-step tutorials on web and app development." breadcrumbs={[{ label: "Home", link: "/" }, { label: "Blogs" }]} />
    <main {...stylex.props(styles.blogs)}>
      <div {...stylex.props(styles.container)}>
        <Animation y={20} delay={0.05}>
          <Lightheading heading="Featured blogs" para="Explore some of the blogs I've built, combining creative ideas, modern technologies, and clean development practices to create meaningful digital experiences." />
        </Animation>
        <section aria-label="Featured blogs" {...stylex.props(styles.blog)}>
          {blog.map((post, i) => (
            <Animation key={post.id} delay={i * 0.08} y={24}>
              <article {...stylex.props(styles.card)}>
                <Image src={post.src} alt={post.alt} {...stylex.props(styles.image)} />
                <div {...stylex.props(styles.bottom)}>
                  <Link href={`/blog/${post.slug}`} {...stylex.props(styles.link)}>
                    <h3 {...stylex.props(styles.title)}>{post.title}</h3>
                    <span {...stylex.props(styles.type)}>{post.type}</span>
                  </Link>
                </div>
              </article>
            </Animation>
          ))}
        </section>
      </div>
    </main>
    <Contact />
  </>
);
export default Blogs;