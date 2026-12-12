import * as stylex from "@stylexjs/stylex";

const animate = stylex.keyframes({ from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } });

export const styles = stylex.create({
  section: { paddingBlock: "5rem", paddingInline: "1.5rem", maxWidth: "1280px", marginInline: "auto", overflow: "hidden" },
  wrapper: { display: "flex", flexDirection: "column", gap: "25px" },
  slider: { overflow: "hidden", width: "100%" },
  line: { display: "flex", width: "max-content", listStyle: "none", margin: 0, padding: 0, animationName: animate, animationDuration: "35s", animationTimingFunction: "linear", animationIterationCount: "infinite", willChange: "transform" },
  reverse: { animationDirection: "reverse" },
  paused: { animationPlayState: "paused" },
  card: { whiteSpace: "nowrap", backgroundColor: "#fff", border: "1px solid #6637e2", borderRadius: "50px", alignItems: "center", gap: "12px", marginInlineEnd: "30px", paddingBlock: "8px", paddingInline: "22px", fontSize: "16px", fontWeight: 700, display: "flex", transition: "transform 0.3s ease", ":hover": { transform: "translateY(-5px)" } },
  img: { width: "25px", height: "25px", objectFit: "contain", flexShrink: 0 },
  mobileSlider: { "@media (max-width: 640px)": { transform: "rotate(-1deg)" } },
});