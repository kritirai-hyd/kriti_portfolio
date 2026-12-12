import React from "react";
import * as stylex from "@stylexjs/stylex";
import Image from "next/image";
import vkImg from "../../../assets/images/car-rental.svg";
import careersflowImg from "../../../assets/images/careers-flow.svg";
import couponszoneImg from "../../../assets/images/coupons-zone.svg";
import Lightheading from "@/components/shared-components/heading/Lightheading";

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
      default: "repeat(4, 1fr)",
      "@media (max-width: 900px)": "repeat(2, 1fr)",
      "@media (max-width: 650px)": "1fr",
    },
    gridAutoRows: "250px",
    gap: "16px",
    marginTop: "35px",
  },
  panel: {
    position: "relative",
    overflow: "hidden",
height:"320px",
   
    borderRadius: "10px", padding: "10px 20px",
   backgroundColor:"rgb(255, 255, 255)",
 "@media (max-width: 900px)":{
 height:"260px",
        paddingLeft: "20px",
},
 "@media (max-width: 480px)":{
  height:"260px",  paddingLeft: "20px",
}
  },
  projectInfo: {
    position: "absolute",
    inset: "auto 0 0 0",
    padding: "10px 20px",  backgroundColor:"rgba(255, 255, 255, 0.15)",
    boxShadow: "0 15px 40px #0008",    backdropFilter: "blur(18px) saturate(160%)",
  marginTop:"12rem",
    zIndex: 2,
  },
  category: {
    color: "rgb(22 71 246)",
    fontSize: "0.75rem",
  
   
    display: "block",
  },
  title: {
    fontSize: "1.1rem",
    fontWeight: 700,
    marginBottom: "3px",
  
    color: "rgb(22 71 246)",
  },

  smallPanel: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    padding: "24px",
  },
  number: {
    fontSize: "40px",
    fontWeight: 700,
  color: "rgb(22 71 246)",
    marginTop: "4px",
    marginBottom: 0,
    lineHeight: 1.1,
  },
  smallText: {
  color: "rgb(22 71 246)",
    fontSize: "13px",
    lineHeight: 1.5,
    marginTop: "8px",
    marginBottom: 0,
  },
  tags: {
    display: "flex",
    gap: "8px",
    flexWrap: "wrap",
    marginTop: "14px",
    listStyle: "none",
    padding: 0,
    marginBottom: 0,
  },
  tag: {
    color: "#ccc",
 backgroundColor:"rgb(22 71 246)",
    boxShadow: "0 15px 40px #0008",    backdropFilter: "blur(18px) saturate(160%)",
    borderRadius: "20px",
    paddingBlock: "6px",
    paddingInline: "10px",
    fontSize: "10px",
  },
});

const PROJECTS = [
  {
    src: careersflowImg,
    alt: "CareerFlow Job Portal",
    category: "Web Development",
    title: "CareerFlow – Job Portal",
    link:"https://www.careersflow.in/"
    },
  {
    src: couponszoneImg,
    alt: "CouponZone Affiliate Marketing",
    category: "Affiliate Marketing",
    title: "CouponZone", link:"https://www.couponszone.co.in/"
     },
  {
    src: vkImg,
    alt: "VK Goa Car Rental",
    category: "Travel & Car Rental",
    title: "VK Goa – Car Rental", link:"https://vkgoacarrental.com/"
      },
];

const TAGS = ["React", "Next.js", "CSS", "JavaScript", "Node.js", "Express.js"];

const Project = () => (
  <main {...stylex.props(styles.page)}>
    <div {...stylex.props(styles.container)}>
      <Lightheading
        heading="Featured Projects"
        para="Explore some of the projects I've built, combining creative ideas, modern technologies, and clean development practices to create meaningful digital experiences."
      />
      <section aria-label="Featured projects" {...stylex.props(styles.dashboard)}>
        {PROJECTS.map((project) => (
          <article key={project.title} {...stylex.props(styles.panel)}>
            <Image src={project.src} alt={project.alt} 
             height={260} width={220} style={{ objectFit: "contain", mixBlendMode:"multiply", margin:"0 auto", display:"flex", justifyContent:"center" }} />
            <div {...stylex.props(styles.projectInfo)}>
        
              <h3 {...stylex.props(styles.title)}>{project.title}</h3>
                  <span {...stylex.props(styles.category)}>{project.category}</span>
            </div>
          </article>
        ))}
        <aside {...stylex.props(styles.panel, styles.smallPanel)}>
          <span {...stylex.props(styles.category)}>My Experience</span>
          <h3 {...stylex.props(styles.number)}>Projects</h3>
          <p {...stylex.props(styles.smallText)}>
            Every project is an opportunity to learn, experiment, solve problems, and build something better.
          </p>
          <ul {...stylex.props(styles.tags)}>
            {TAGS.map((tag) => (
              <li key={tag} {...stylex.props(styles.tag)}>
                {tag}
              </li>
            ))}
          </ul>
        </aside>
      </section>
    </div>
  </main>
);

export default Project;