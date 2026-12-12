import React from "react";
import styles from "./Breadcrumb.module.css";

export const Breadcrumb = ({ title, subtitle, breadcrumbs = [] }) => {
  return (
    <div className={styles.breadcrumb}>
      <h2 className={styles.title}>{title}</h2>
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}{" "}
      {breadcrumbs.length > 0 && (
        <nav>
          {breadcrumbs.map((item, index) => (
            <span key={index}>
              {item.link ? <a href={item.link}>{item.label}</a> : item.label}
              {index < breadcrumbs.length - 1 && " / "}
            </span>
          ))}
        </nav>
      )}
    </div>
  );
};
