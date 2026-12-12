
import React from "react";
import * as stylex from "@stylexjs/stylex";

const styles = stylex.create({
  wrapper: {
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
    color: "var(--heading-color, #111827)",
    marginBlockEnd: "1rem",
  },

  paragraph: {
    fontSize: "clamp(0.95rem, 1.3vw, 0.95rem)",
    lineHeight: 1.4,
    color: "var(--text-color, #6b7280)",
    maxWidth: "650px",
    marginInline: "auto",
  },

  mobileHeading: {
    "@media (max-width: 640px)": {
      letterSpacing: "-0.02em",
    },
  },
});

const Heading = ({ heading, para }) => {
  return (
    <div {...stylex.props(styles.wrapper)}>
      <h2
        {...stylex.props(
          styles.heading,
          styles.mobileHeading
        )}
      >
        {heading}
      </h2>

      {para && (
        <p {...stylex.props(styles.paragraph)}>
          {para}
        </p>
      )}
    </div>
  );
};

export default Heading;
