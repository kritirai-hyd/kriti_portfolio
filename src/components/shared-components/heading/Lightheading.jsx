
import React from "react";
import * as stylex from "@stylexjs/stylex";

const styles = stylex.create({
  wrap: {
    textAlign: "center",
    maxWidth: "750px",
    marginInline: "auto",
    marginBlockEnd: "2rem",
  },

  heading: {
    fontSize: "clamp(1.6rem, 3.6vw, 2.6rem)",
    fontWeight: 800,
    lineHeight: 1.2,
    letterSpacing: "-0.03em",
    color: "var(--heading-color, #ffffff)",
    marginBlockEnd: "1rem",
  },

  desc: {
    fontSize: "clamp(0.95rem, 1.3vw, 0.95rem)",
    lineHeight: 1.8,
    color: "var(--text-color, #ffffff)",
    maxWidth: "650px",
    marginInline: "auto",
  },

  mobileHeading: {
    "@media (max-width: 640px)": {
      letterSpacing: "-0.02em",
    },
  },
});

const Lightheading = ({ heading, para }) => {
  return (
    <div {...stylex.props(styles.wrap)}>
      <h2
        {...stylex.props(
          styles.heading,
          styles.mobileHeading
        )}
      >
        {heading}
      </h2>

      {para && (
        <p {...stylex.props(styles.desc)}>
          {para}
        </p>
      )}
    </div>
  );
};

export default Lightheading;
