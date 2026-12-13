import React from "react";
import * as stylex from "@stylexjs/stylex";
import Image from "next/image";
import a from "../../../assets/images/car-rental.svg";
import b from "../../../assets/images/careers-flow.svg";
import c from "../../../assets/images/coupons-zone.svg";
import Lightheading from "@/components/shared-components/heading/Lightheading";
import Animation from "../Animation";
const styles = stylex.create({
  projects: { minHeight: "80vh", paddingBlock: "65px", paddingInline: "20px", backgroundColor: "#1647f6" },
  container: { maxWidth: "1220px", marginInline: "auto" },
  project: { display: "grid", gridTemplateColumns: { default: "repeat(4, 1fr)", "@media (max-width: 900px)": "repeat(2, 1fr)", "@media (max-width: 650px)": "1fr" }, gridAutoRows: "250px", gap: "16px", marginTop: "35px" },
  card: { position: "relative", overflow: "hidden", height: "320px", borderRadius: "10px", padding: "10px 20px", backgroundColor: "rgb(255, 255, 255)", "@media (max-width: 900px)": { height: "260px", paddingLeft: "20px" }, "@media (max-width: 480px)": { height: "260px", paddingLeft: "20px" } },
  body: { position: "absolute", inset: "auto 0 0 0", padding: "10px 20px", backgroundColor: "rgba(255, 255, 255, 0.15)", boxShadow: "0 15px 40px #0008", backdropFilter: "blur(18px) saturate(160%)", marginTop: "12rem", zIndex: 2 },
  cat: { color: "rgb(22 71 246)", fontSize: "0.75rem", display: "block" },
  title: { fontSize: "1.1rem", fontWeight: 700, marginBottom: "3px", color: "rgb(22 71 246)" },
  scard: { display: "flex", flexDirection: "column", justifyContent: "center", padding: "24px" },
  num: { fontSize: "40px", fontWeight: 700, color: "rgb(22 71 246)", marginTop: "4px", marginBottom: 0, lineHeight: 1.1 },
  des: { color: "rgb(22 71 246)", fontSize: "13px", lineHeight: 1.5, marginTop: "8px", marginBottom: 0 },
  tags: { display: "flex", gap: "8px", flexWrap: "wrap", marginTop: "14px", listStyle: "none", padding: 0, marginBottom: 0 },
  tag: { color: "#ccc", backgroundColor: "rgb(22 71 246)", boxShadow: "0 15px 40px #0008", backdropFilter: "blur(18px) saturate(160%)", borderRadius: "20px", paddingBlock: "6px", paddingInline: "10px", fontSize: "10px" },
});
const projects = [
  { src: b, alt: "Gist Hr", cat: "Job Portal", title: "CareerFlow", link: "https://gisthr.com" },
  { src: c, alt: "CouponZone Affiliate Marketing", cat: "Affiliate Marketing", title: "CouponZone", link: "https://www.couponszone.co.in/" },
  { src: a, alt: "VK Goa Car Rental", cat: "Car Rental", title: "VK Goa – Car Rental", link: "https://vkgoacarrental.com/" },
];
const tags = ["React", "Next.js", "CSS", "JavaScript", "Node.js", "Express.js"];
const Project = () => (
  <main {...stylex.props(styles.projects)}>
    <div {...stylex.props(styles.container)}>
      <Animation y={20}>
        <Lightheading heading="Featured Projects" para="Explore some of the projects I've built, combining creative ideas, modern technologies, and clean development practices to create meaningful digital experiences." />
      </Animation>
      <section aria-label="Featured projects" {...stylex.props(styles.project)}>
        {projects.map((project, i) => (
          <Animation key={project.title} delay={i * 0.1} y={30}>
            <article {...stylex.props(styles.card)}>
              <Image src={project.src} alt={project.alt} height={260} width={220} style={{ objectFit: "contain", mixBlendMode: "multiply", margin: "0 auto", display: "flex", justifyContent: "center" }} />
              <div {...stylex.props(styles.body)}>
                <h3 {...stylex.props(styles.title)}>{project.title}</h3>
                <span {...stylex.props(styles.cat)}>{project.cat}</span>
              </div>
            </article>
          </Animation>
        ))}
        <Animation delay={projects.length * 0.1} y={30}>
          <aside {...stylex.props(styles.card, styles.scard)}>
            <span {...stylex.props(styles.cat)}>My Experience</span>
            <h3 {...stylex.props(styles.num)}>Projects</h3>
            <p {...stylex.props(styles.des)}>Every project is an opportunity to learn, experiment, solve problems, and build something better.</p>
            <ul {...stylex.props(styles.tags)}>
              {tags.map((tag) => <li key={tag} {...stylex.props(styles.tag)}>{tag}</li>)}
            </ul>
          </aside>
        </Animation>
      </section>
    </div>
  </main>
);
export default Project;