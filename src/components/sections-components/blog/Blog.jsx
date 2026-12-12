import React from "react";
import * as stylex from "@stylexjs/stylex";
import Image from "next/image";
import Link from "next/link";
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
  page: {
    minHeight: "80vh",
    paddingBlock: "65px",
    paddingInline: "20px",
    backgroundColor: "#1647f6",
  },
  container: {
    maxWidth: "1220px",
    marginInline: "auto",
  },
  dashboard: {
    display: "grid",
    gridTemplateColumns: {
      default: "repeat(3, 1fr)",
      "@media (max-width: 900px)": "repeat(2, 1fr)",
      "@media (max-width: 650px)": "1fr",
    },
    gridAutoRows: "minmax(300px, auto)",
    gap: "16px",
    marginTop: "35px",
  },
  panel: {
    position: "relative",
    overflow: "hidden",
    minHeight: "300px",
    borderRadius: "10px",
    backgroundColor: "#fff",
    display: "flex",
    flexDirection: "column",
  },
  image: {
    objectFit: "contain",
    width: "100%",
    height: "220px",
    display: "block",
  },
  projectInfo: {
    flex: 1,
    padding: "14px 20px",
    backgroundColor: "rgba(255, 255, 255, 0.92)",
    boxShadow: "0 15px 40px #0008",
    backdropFilter: "blur(18px) saturate(160%)",
    zIndex: 2,
  },
  link: {
    textDecoration: "none",
    display: "block",
  },
  title: {
    fontSize: "1rem",
    fontWeight: 700,
    marginTop: 0,
    marginBottom: "6px",
    color: "rgb(22, 71, 246)",
    lineHeight: 1.35,
  },
  category: {
    color: "#334155",
    fontSize: "0.75rem",
    display: "block",
    textTransform: "capitalize",
  },
});

const blog = [
  {
    id: 1,
    title: "How to Build a Scalable Full-Stack Web Application Using Next.js, Node.js and PostgreSQL",
    category: "full stack development",
    slug: "build-scalable-full-stack-web-application",
    src: a,
    alt: "Full stack web application architecture using Next.js Node.js and PostgreSQL",
  },
  {
    id: 2,
    title: "How to Improve Website Performance and Core Web Vitals",
    category: "web performance optimization",
    slug: "improve-website-performance-core-web-vitals",
    src: b,
    alt: "Website performance optimization and Core Web Vitals",
  },
  {
    id: 3,
    title: "Common Full-Stack Development Problems and How to Solve Them",
    category: "full stack development",
    slug: "common-full-stack-development-problems-solutions",
    src: c,
    alt: "Full stack developer debugging and solving programming problems",
  },
  {
    id: 4,
    title: "How to Deploy a Full-Stack Application to Production",
    category: "deployment and devops",
    slug: "deploy-full-stack-application-to-production",
    src: d,
    alt: "Full stack application production deployment and server configuration",
  },
  {
    id: 5,
    title: "Building an Admin Dashboard with React, Node.js and PostgreSQL",
    category: "full stack project development",
    slug: "build-admin-dashboard-react-nodejs-postgresql",
    src:e,
    alt: "Admin dashboard development using React Node.js and PostgreSQL",
  },
  {
    id: 6,
    title: "Secure Authentication Using Node.js, JWT and HTTP-Only Cookies",
    category: "backend development and authentication",
    slug: "secure-authentication-nodejs-jwt-http-only-cookies",
    src: f,
    alt: "Secure Node.js authentication using JWT and HTTP-only cookies",
  },
  {
    id: 7,
    title: "Essential Web Application Security Practices Every Full-Stack Developer Should Know",
    category: "web application security",
    slug: "essential-web-application-security-practices",
    src: g,
    alt: "Full stack web application security and protection practices",
  },
  {
    id: 8,
    title: "Designing Scalable REST APIs with Node.js and Express.js",
    category: "backend development and rest api",
    slug: "designing-scalable-rest-apis-nodejs-expressjs",
    src: h,
    alt: "Scalable REST API development using Node.js and Express.js",
  },
];

const Blogs = () => (
  <>
    <Breadcrumb
      title="Blogs"
      subtitle="Read practical guides, development insights, and step-by-step tutorials on web and app development."
      breadcrumbs={[{ label: "Home", link: "/" }, { label: "Blogs" }]}
    />
    <main {...stylex.props(styles.page)}>
      <div {...stylex.props(styles.container)}>
        <Lightheading
          heading="Featured blogs"
          para="Explore some of the blogs I've built, combining creative ideas, modern technologies, and clean development practices to create meaningful digital experiences."
        />
        <section aria-label="Featured blogs" {...stylex.props(styles.dashboard)}>
          {blog.map((blog) => (
            <article key={blog.id} {...stylex.props(styles.panel)}>
              <Image src={blog.src} alt={blog.alt} {...stylex.props(styles.image)} />
              <div {...stylex.props(styles.projectInfo)}>
                <Link href={`/blog/${blog.slug}`} {...stylex.props(styles.link)}>
                  <h3 {...stylex.props(styles.title)}>{blog.title}</h3>
                  <span {...stylex.props(styles.category)}>{blog.category}</span>
                </Link>
              </div>
            </article>
          ))}
        </section>
      </div>
    </main>
    <Contact />
  </>
);

export default Blogs;