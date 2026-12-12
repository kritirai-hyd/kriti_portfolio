import React from "react";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import * as stylex from "@stylexjs/stylex";
import b from "../../assets/images/github.svg";
import a from "../../assets/images/linkedin.svg";
import c from "../../assets/images/x-icon.svg";
import d from "../../assets/images/facebook.svg";
import data from "../../assets/data/data";
import { Breadcrumb } from "@/components/shared-components/breadcrumb/Breadcrumb";

const M1100 = "@media (max-width: 1100px)",
  M900 = "@media (max-width: 900px)",
  M650 = "@media (max-width: 650px)",
  M380 = "@media (max-width: 380px)";

const styles = stylex.create({
  blogs: { minHeight: "100vh", backgroundColor: "#ffffff", color: "#111111", overflow: "hidden" },
  container: { width: "100%", maxWidth: "1200px", marginInline: "auto", paddingInline: "24px", boxSizing: "border-box", [M650]: { paddingInline: "15px" } },
  hero: { paddingTop: "45px", paddingBottom: "115px", [M900]: { paddingBottom: "90px" }, [M650]: { paddingTop: "20px", paddingBottom: "65px" } },
  text: { maxWidth: "1000px", marginTop: "100px", marginInline: "auto", textAlign: "center", [M900]: { marginTop: "75px" }, [M650]: { marginTop: "65px" } },
  top: { display: "inline-block", color: "#1647f6", fontSize: "11px", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase" },
  h1: { maxWidth: "950px", marginTop: "10px", marginBottom: "10px", marginInline: "auto", fontSize: "42px", lineHeight: 1.08, fontWeight: 800, letterSpacing: "-0.055em", color: "#1647f6", [M650]: { fontSize: "28px", lineHeight: 1.12, letterSpacing: "-0.045em" }, [M380]: { fontSize: "27px" } },
  para: { maxWidth: "780px", marginTop: "25px", marginInline: "auto", marginBottom: 0, color: "#686868", fontSize: "16px", lineHeight: 1.8, [M650]: { marginTop: "18px", fontSize: "14px", lineHeight: 1.7 } },
  images: { position: "relative", zIndex: 2, marginTop: "-70px", [M650]: { marginTop: "-35px" } },
  wrap: { position: "relative", height: "580px", overflow: "hidden", borderRadius: "20px", backgroundColor: "#f5f5f5", boxShadow: "0 25px 70px rgba(0, 0, 0, 0.09)", [M1100]: { height: "480px" }, [M900]: { height: "400px" }, [M650]: { height: "270px",boxShadow:"rgba(0, 0, 0, 0.24) 0px 3px 8px", borderRadius: "8px" }, [M380]: { height: "220px" } },
  image: { display: "block", width: "100%", height: "100%", objectFit: "cover", transitionProperty: "transform", transitionDuration: "0.7s", transitionTimingFunction: "ease", ":hover": { transform: "scale(1.025)" } },
  articlesSection: { paddingTop: "130px", paddingBottom: "120px", [M1100]: { paddingTop: "100px", paddingBottom: "100px" }, [M900]: { paddingTop: "90px", paddingBottom: "90px" }, [M650]: { paddingTop: "70px", paddingBottom: "70px" } },
  layout: { width: "100%", maxWidth: "1200px", marginInline: "auto", paddingInline: "24px", boxSizing: "border-box", display: "grid", gridTemplateColumns: "240px minmax(0, 760px)", justifyContent: "space-between", gap: "80px", [M1100]: { gridTemplateColumns: "200px minmax(0, 1fr)", gap: "45px" }, [M900]: { gridTemplateColumns: "1fr", gap: "0px", maxWidth: "760px" }, [M650]: { paddingInline: "15px" } },
  sidebar: { position: "relative", [M900]: { display: "none" } },
  top: { position: "sticky", top: "40px" },
  label: { display: "block", marginBottom: "25px", color: "#999999", fontSize: "10px", fontWeight: 800, letterSpacing: "0.15em" },
  toc: { display: "flex", flexDirection: "column", borderLeftWidth: "1px", borderLeftStyle: "solid", borderLeftColor: "#e6e8ef" },
  tocLink: { paddingTop: "13px", paddingRight: "10px", paddingBottom: "13px", paddingLeft: "18px", color: "#777777", fontSize: "12px", lineHeight: 1.6, fontWeight: 500, textDecoration: "none", ":hover": { color: "#1c4bf3" } },
  social: { marginTop: "60px", paddingTop: "25px", borderTopWidth: "1px", borderTopStyle: "solid", borderTopColor: "#e6e8ef" },
  share: { display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "18px" },
  shareLink: { display: "inline-flex", alignItems: "center", justifyContent: "center", width: "38px", height: "38px", borderWidth: "1px", borderStyle: "solid", borderColor: "#e6e8ef", borderRadius: "8px", textDecoration: "none", transitionProperty: "all", transitionDuration: "0.25s", ":hover": { backgroundColor: "#151515", borderColor: "#151515", transform: "translateY(-3px)" } },
  shareIcon: { backgroundColor: "#ffffff", borderRadius: "5px" },
  main: { minWidth: 0 },
  introduction: { paddingBottom: "55px", borderBottomWidth: "1px", borderBottomStyle: "solid", borderBottomColor: "#e6e8ef", [M650]: { paddingBottom: "35px" } },
  description: { paddingTop: "65px", scrollMarginTop: "50px", [M650]: { paddingTop: "50px", scrollMarginTop: "25px" } },
  sectionHeading: { maxWidth: "720px", marginTop: 0, marginBottom: "28px", color: "#111111", fontSize: "36px", lineHeight: 1.15, fontWeight: 750, letterSpacing: "-0.045em", [M650]: { marginBottom: "20px", fontSize: "29px" }, [M380]: { fontSize: "26px" } },
  paragraph: { marginTop: 0, marginBottom: "22px", color: "#555555", fontSize: "15px", lineHeight: 1.9, letterSpacing: "-0.01em", [M650]: { fontSize: "14px", lineHeight: 1.8 }, [M650]:{marginBottom: "12px", } },
  highlight: { marginTop: "85px", marginBottom: "15px", padding: "55px", backgroundColor: "#dee4f8", backgroundImage: "radial-gradient(circle at 100% 0%, rgba(28, 75, 243, 0.15), transparent 45%)", borderRadius: "16px", overflow: "hidden", [M650]: { marginTop: "55px", padding: "30px 25px", borderRadius: "12px" }, [M380]: { padding: "25px 20px" } },
  quotes: { display: "block", color: "#1c4bf3", fontFamily: "Georgia, serif", fontSize: "75px", lineHeight: 0.7, [M650]: { fontSize: "60px" } },
  blockquote: { maxWidth: "650px", marginTop: "25px", marginRight: 0, marginBottom: "30px", marginLeft: 0, color: "#202020", fontSize: "26px", lineHeight: 1.5, fontWeight: 650, letterSpacing: "-0.03em", [M650]: { marginTop: "20px", marginBottom: "25px", fontSize: "21px", lineHeight: 1.45 } },
  line: { width: "48px", height: "3px", borderRadius: "10px", backgroundImage: "linear-gradient(90deg, #1c4bf3, #a2b6ff)" },
  tags: { display: "flex", alignItems: "flex-start", gap: "22px", marginTop: "75px", paddingTop: "30px", borderTopWidth: "1px", borderTopStyle: "solid", borderTopColor: "#e6e8ef", [M650]: { flexDirection: "column", gap: "15px", marginTop: "55px" } },
  tagsLabel: { paddingTop: "9px", color: "#999999", fontSize: "10px", fontWeight: 800, letterSpacing: "0.13em", textTransform: "uppercase" },
  tagsList: { display: "flex", flexWrap: "wrap", gap: "9px", [M650]: { gap: "8px" } },
  tagItem: { display: "inline-flex", alignItems: "center", padding: "9px 15px", borderWidth: "1px", borderStyle: "solid", borderColor: "rgba(26, 73, 237, 0.14)", borderRadius: "50px", backgroundColor: "#ffffff", color: "#555555", fontSize: "11px", fontWeight: 500, ":hover": { borderColor: "#1c4bf3", color: "#1c4bf3", backgroundColor: "#faf7ff" }, [M650]: { padding: "8px 12px", fontSize: "10px" } },
  backLink: { display: "inline-flex", alignItems: "center", gap: "8px", marginTop: "45px", color: "#1c4bf3", fontSize: "13px", fontWeight: 700, textDecoration: "none", transitionProperty: "gap", transitionDuration: "0.25s", ":hover": { gap: "14px" } },
});

const shareIcons = [
  { href: "https://www.linkedin.com/in/dev-kritirai", src: a, alt: "LinkedIn" },
  { href: "https://github.com/kritirai-hyd", src: b, alt: "GitHub" },
  { href: "https://x.com/dev_kritirai", src: c, alt: "X" },
  { href: "https://www.facebook.com/dev.kriti", src: d, alt: "Facebook" },
];

export const getStaticPaths = () => ({
  paths: data.map((blog) => ({ params: { slug: blog.slug } })),
  fallback: false,
});

export const getStaticProps = ({ params }) => {
  const blog = data.find((item) => item.slug === params?.slug);
  return blog ? { props: { blog } } : { notFound: true };
};

const renderParagraph = (paragraph, index) =>
  typeof paragraph === "string" ? (
    <p key={index} {...stylex.props(styles.paragraph)}>
      {paragraph}
    </p>
  ) : (
    <p
      key={index}
      {...stylex.props(styles.paragraph)}
      dangerouslySetInnerHTML={{ __html: paragraph.html }}
    />
  );

const BlogPostPage = ({ blog }) => {
  if (!blog) return null;

  const hasConclusion = Array.isArray(blog.conclusion) && blog.conclusion.length > 0;
  const tags = Array.isArray(blog.tags) ? blog.tags : [];
  const plainDescription = String(blog.description || "").replace(/<[^>]*>/g, "");

  return (
    <>
      <Head>
        <title>{`${blog.title} | Kriti Rai`}</title>
        <meta name="description" content={plainDescription} />
        <link rel="canonical" href={`https://www.kritirai.com/blog/${blog.slug}`} />
      </Head>

      <Breadcrumb
        title={blog.top}
        subtitle={plainDescription}
        breadcrumbs={[{ label: "Home", link: "/" }, { label: "Blog", link: "/blog" }, { label: blog.title }]}
      />

      <main {...stylex.props(styles.blogs)}>
        <section {...stylex.props(styles.hero)}>
          <div {...stylex.props(styles.container)}>
            <div {...stylex.props(styles.text)}>
              <span {...stylex.props(styles.top)}>FEATURED ARTICLE</span>
              <h1 {...stylex.props(styles.h1)}>{blog.title}</h1>
              <div {...stylex.props(styles.para)} dangerouslySetInnerHTML={{ __html: blog.description }} />
            </div>
          </div>
        </section>

        <section {...stylex.props(styles.images)}>
          <div {...stylex.props(styles.container)}>
            <div {...stylex.props(styles.wrap)}>
              {blog.image && (
                <Image
                  src={blog.image}
                  alt={blog.alt || blog.title}
                  width={1200}
                  height={630}
                  {...stylex.props(styles.image)}
                />
              )}
            </div>
          </div>
        </section>

        <section {...stylex.props(styles.articlesSection)}>
          <div {...stylex.props(styles.layout)}>
            <aside {...stylex.props(styles.sidebar)}>
              <div {...stylex.props(styles.top)}>
                <span {...stylex.props(styles.label)}>TABLE OF CONTENTS</span>
                <nav {...stylex.props(styles.toc)}>
                  {(blog.sections || []).map((section, index) => (
                    <a key={section.id} href={`#${section.id}`} {...stylex.props(styles.tocLink)}>
                      {String(index + 1).padStart(2, "0")} — {section.title}
                    </a>
                  ))}
                  {hasConclusion && (
                    <a href="#conclusion" {...stylex.props(styles.tocLink)}>
                      {String((blog.sections || []).length + 1).padStart(2, "0")} — Conclusion
                    </a>
                  )}
                </nav>

                <div {...stylex.props(styles.social)}>
                  <span {...stylex.props(styles.label)}>SHARE ARTICLE</span>
                  <div {...stylex.props(styles.share)}>
                    {shareIcons.map((item) => (
                      <Link
                        key={item.alt}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        {...stylex.props(styles.shareLink)}
                      >
                        <Image width={32} height={32} src={item.src} alt={item.alt} {...stylex.props(styles.shareIcon)} />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </aside>

            <article {...stylex.props(styles.main)}>
              <div {...stylex.props(styles.introduction)}>
                <span {...stylex.props(styles.label)}>INTRODUCTION</span>
                {(blog.intro || []).map(renderParagraph)}
              </div>

              {(blog.sections || []).map((section) => (
                <section id={section.id} key={section.id} {...stylex.props(styles.description)}>
                  <h2 {...stylex.props(styles.sectionHeading)}>{section.title}</h2>
                  {(section.paragraphs || []).map(renderParagraph)}
                </section>
              ))}

              {blog.quote && (
                <div {...stylex.props(styles.highlight)}>
                  <span {...stylex.props(styles.quotes)}>“</span>
                  <blockquote {...stylex.props(styles.blockquote)}>{blog.quote}</blockquote>
                  <div {...stylex.props(styles.line)} />
                </div>
              )}

              {hasConclusion && (
                <section id="conclusion" {...stylex.props(styles.description)}>
                  <h2 {...stylex.props(styles.sectionHeading)}>Conclusion Summary</h2>
                  {blog.conclusion.map(renderParagraph)}
                </section>
              )}

              {tags.length > 0 && (
                <div {...stylex.props(styles.tags)}>
                  <span {...stylex.props(styles.tagsLabel)}>Tags</span>
                  <div {...stylex.props(styles.tagsList)}>
                    {tags.map((tag) => (
                      <span key={tag} {...stylex.props(styles.tagItem)}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <Link href="/blog" {...stylex.props(styles.backLink)}>
                ← Back to all blogs
              </Link>
            </article>
          </div>
        </section>
      </main>
    </>
  );
};

export default BlogPostPage;