import { useEffect, useRef, useState } from "react";
import * as stylex from "@stylexjs/stylex";
const s = stylex.create({
  bg: { position: "fixed", inset: 0, width: "100%", height: "100vh", minHeight: "100%", overflow: "hidden", backgroundColor: "#f8f8f6", isolation: "isolate", zIndex: -1, pointerEvents: "none" },
  canvas: { position: "absolute", inset: 0, width: "100%", height: "100%", display: "block", pointerEvents: "none" },
});
const Bg = () => {
  const canvasRef = useRef(null), [overdrive] = useState(true);
  useEffect(() => {
    const canvas = canvasRef.current, ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    let animationId, streaks = [], bolts = [], width = 0, height = 0;
    class SpeedStreak {
      constructor(initial = true) { this.reset(initial); }
      reset(initial = false) {
        this.x = initial ? Math.random() * width : -150;
        this.y = Math.random() * height;
        this.length = Math.random() * 140 + 40;
        this.speed = Math.random() * 12 + 6;
        this.thickness = Math.random() * 1.3 + 0.4;
        this.isGold = Math.random() > 0.78;
        this.alpha = Math.random() * 0.22 + 0.08;
      }
      update() {
        this.x += this.speed * (overdrive ? 1.5 : 0.55);
        if (this.x - this.length > width) this.reset(false);
      }
      draw() {
        const rgb = this.isGold ? "161, 98, 7" : "30, 58, 95", grad = ctx.createLinearGradient(this.x - this.length, this.y, this.x, this.y);
        grad.addColorStop(0, `rgba(${rgb}, 0)`);
        grad.addColorStop(1, `rgba(${rgb}, ${this.alpha})`);
        ctx.beginPath(); ctx.strokeStyle = grad; ctx.lineWidth = this.thickness; ctx.moveTo(this.x - this.length, this.y); ctx.lineTo(this.x, this.y); ctx.stroke();
      }
    }
    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width; height = rect.height;
      canvas.width = width * dpr; canvas.height = height * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      streaks = Array.from({ length: Math.min(Math.floor(width / 22), 65) }, () => new SpeedStreak());
    };
    const spawnLightningBolt = () => {
      let x = Math.random() * width * 0.8 + width * 0.1, y = 0;
      const segments = [{ x, y }];
      while (y < height * 0.75) { x += (Math.random() - 0.45) * 75; y += Math.random() * 45 + 20; segments.push({ x, y }); }
      bolts.push({ segments, life: 1, isGold: Math.random() > 0.5 });
    };
    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      streaks.forEach((streak) => { streak.update(); streak.draw(); });
      if (overdrive && Math.random() < 0.008) spawnLightningBolt();
      for (let i = bolts.length - 1; i >= 0; i--) {
        const bolt = bolts[i], rgb = bolt.isGold ? "161, 98, 7" : "30, 64, 105";
        ctx.save(); ctx.beginPath();
        ctx.strokeStyle = `rgba(${rgb}, ${bolt.life * 0.55})`;
        ctx.shadowColor = bolt.isGold ? "#b88635" : "#1e4069";
        ctx.shadowBlur = 10; ctx.lineWidth = 1.5;
        bolt.segments.forEach((pt, idx) => (idx === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
        ctx.stroke(); ctx.restore();
        if ((bolt.life -= 0.06) <= 0) bolts.splice(i, 1);
      }
      animationId = requestAnimationFrame(animate);
    };
    resizeCanvas(); animate();
    window.addEventListener("resize", resizeCanvas);
    return () => { cancelAnimationFrame(animationId); window.removeEventListener("resize", resizeCanvas); };
  }, [overdrive]);
  return <div {...stylex.props(s.bg)}><canvas ref={canvasRef} {...stylex.props(s.canvas)} /></div>;
};
export default Bg;