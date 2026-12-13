"use client";
import React, { useState } from "react";
import Image from "next/image";
import * as stylex from "@stylexjs/stylex";
import { styles } from "./technology.styles";
import Animation from "../Animation";
import html from "../../../assets/images/html.svg";
import css from "../../../assets/images/css.svg";
import js from "../../../assets/images/js.svg";
import react from "../../../assets/images/react.svg";
import node from "../../../assets/images/node-js.svg";
import nextjs from "../../../assets/images/next-js.svg";
import express from "../../../assets/images/express.png";
import npm from "../../../assets/images/npm.png";
import sql from "../../../assets/images/sql.svg";
import postgres from "../../../assets/images/postgresssql.png";
import mongodb from "../../../assets/images/mongodb.png";
import supabase from "../../../assets/images/supabase.png";
import tailwind from "../../../assets/images/tailwind.svg";
import bootstrap from "../../../assets/images/bootstrap.svg";
import git from "../../../assets/images/git.svg";
import github from "../../../assets/images/github.svg";
import vercel from "../../../assets/images/vercel.svg";
import postman from "../../../assets/images/postman.svg";
import vscode from "../../../assets/images/visual.svg";
import restapi from "../../../assets/images/rest-api.png";
import googleAnalytics from "../../../assets/images/google-analytics.png";
import googleSearch from "../../../assets/images/google-console-search.png";
import cpanel from "../../../assets/images/cpanel.png";
import Heading from "@/components/shared-components/heading/Heading";
const clr = "#373ae2", tag = (text, img) => ({ text, img, color: clr });
const frontend = [tag("HTML", html), tag("CSS", css), tag("JavaScript", js), tag("React", react), tag("Next.js", nextjs), tag("Node.js", node), tag("Express.js", express), tag("NPM", npm), tag("Tailwind CSS", tailwind), tag("Bootstrap", bootstrap)];
const backend = [tag("SQL", sql), tag("PostgreSQL", postgres), tag("MongoDB", mongodb), tag("Supabase", supabase), tag("Git", git), tag("GitHub", github), tag("VS Code", vscode), tag("Postman", postman), tag("Vercel", vercel), tag("REST API", restapi), tag("Google Analytics", googleAnalytics), tag("Google Search Console", googleSearch), tag("cPanel", cpanel)];
const Scroll = ({ items, reverse = false }) => {
  const [paused, setPaused] = useState(false);
  return (
    <div {...stylex.props(styles.slide, styles.mslide)} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setPaused(false)}>
      <ul {...stylex.props(styles.line, reverse && styles.opp, paused && styles.wait)}>
        {[...items, ...items].map((item, i) => (
          <li key={`${item.text}-${i}`} {...stylex.props(styles.card)} style={{ border: "1px solid #6537e22f" }}>
            <Image src={item.img} alt="Full Stack Developer in India" width={25} height={25} {...stylex.props(styles.img)} />
            <span>{item.text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};
const Technology = () => (
  <section aria-labelledby="tech-heading" {...stylex.props(styles.tech)}><div {...stylex.props(styles.wrap)}>
    <Animation y={20}><Heading id="tech-heading" heading="Technologies I Use" para="I use powerful and reliable technologies to create fast, scalable, secure, and user-friendly digital experiences." /></Animation>
    <Animation delay={0.1} y={24}><Scroll items={frontend} /></Animation>
    <Animation delay={0.2} y={24}><Scroll items={backend} reverse /></Animation>
  </div></section>
);
export default Technology;