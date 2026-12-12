'use client';
import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import logo from '../../../assets/images/logo.png';

const flow = Array.from({ length: 28 }, (_, i) => ({
  baseAngle: (i / 28) * Math.PI * 2,
  radiusFactor: 0.2 + ((i * 9) % 16) / 100,
  verticalWave: ((i % 2) - 3) * 0.15,
  flowSpeed: (0.45 + ((i * 13) % 10) * 0.08) * (i % 3 === 0 ? -1 : 1),
  size: 1.4 + (i % 4) * 0.55,
  alpha: 0.25 + (i % 5) * 0.13,
  color: i % 2 === 0 ? '#1244f2' : '#1e293b',
}));

const config = [
  { rd: 0.44, rotX: 1.05, rotY: 0.42, rotZ: -0.35, speed: 1.35, phase: 0.2, ele: '#1244f2', ring: 'rgba(18, 68, 242, 0.28)' },
  { rd: 0.62, rotX: 1.18, rotY: -0.65, rotZ: 0.52, speed: -0.95, phase: 2.1, ele: '#18181b', ring: 'rgba(24, 24, 27, 0.18)' },
  { rd: 0.78, rotX: 0.78, rotY: 0.88, rotZ: 1.05, speed: 0.72, phase: 4.0, ele: '#1244f2', ring: 'rgba(18, 68, 242, 0.22)' },
  { rd: 0.92, rotX: 1.35, rotY: -0.25, rotZ: -0.85, speed: -0.55, phase: 1.1, ele: '#475569', ring: 'rgba(100, 116, 139, 0.18)' },
];

const rotate = (x, y, z, rx, ry, rz) => {
  const y1 = y * Math.cos(rx) - z * Math.sin(rx),
    z1 = y * Math.sin(rx) + z * Math.cos(rx),
    x2 = x * Math.cos(ry) + z1 * Math.sin(ry);
  return {
    x: x2 * Math.cos(rz) - y1 * Math.sin(rz),
    y: x2 * Math.sin(rz) + y1 * Math.cos(rz),
    z: -x * Math.sin(ry) + z1 * Math.cos(ry),
  };
};

const point = (x, y, z, cx, cy, s = 680 / (680 + z)) => ({
  x: cx + x * s,
  y: cy + y * s,
  scale: s,
});

const animation = `@keyframes kritirai{0%,100%{transform:translate(-50%,-50%) scale(1);filter:drop-shadow(0 4px 10px rgba(18,68,242,.22))}50%{transform:translate(-50%,-50%) scale(1.04);filter:drop-shadow(0 6px 14px rgba(18,68,242,.34))}}`;

const Logo = ({
  src = logo,
  alt = 'Full Stack Developer',
  size = 180,
  speed = 2.4,
  deg = 38,
  count = 3,
  trails = true,
  show = true,
  className = '',
}) => {
  const stageRef = useRef(null),
    canvasRef = useRef(null);
  const sim = useRef({
    speed,
    deg,
    count,
    trails,
    show,
    yaw: 0.35,
    pitchOffset: 0,
    isDragging: false,
    lastX: 0,
    lastY: 0,
    time: 0,
    lastTimestamp: null,
    width: size,
    height: size,
    dpr: 1,
  }).current;

  useEffect(() => {
    Object.assign(sim, {
      speed,
      deg,
      count: Math.max(0, Math.min(config.length, count)),
      trails,
      show,
    });
  }, [speed, deg, count, trails, show, sim]);

  useEffect(() => {
    const stage = stageRef.current,
      canvas = canvasRef.current,
      ctx = canvas?.getContext('2d');
    if (!stage || !canvas || !ctx) return;

    const resize = () => {
      const { width, height } = canvas.getBoundingClientRect();
      sim.width = Math.max(1, width);
      sim.height = Math.max(1, height);
      sim.dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(sim.width * sim.dpr);
      canvas.height = Math.round(sim.height * sim.dpr);
      ctx.setTransform(sim.dpr, 0, 0, sim.dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(stage);

    const dots = (x, y, r, color, alpha) => {
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
    };

    const p3D = (x, y, z, rx, ry, rz, cx, cy) => {
      const rot = rotate(x, y, z, rx, ry, rz);
      return point(rot.x, rot.y, rot.z, cx, cy);
    };

    const shell = (cfg, idx, cx, cy, maxR) => {
      const r = maxR * cfg.rd,
        tilt = ((sim.deg - 58) * Math.PI) / 180 + sim.pitchOffset;
      const rx = cfg.rotX + tilt * 0.65,
        ry = cfg.rotY + sim.yaw,
        rz = cfg.rotZ + sim.time * 0.08 * (idx % 2 === 0 ? 1 : -1);
      ctx.save();
      ctx.beginPath();
      for (let i = 0; i <= 96; i++) {
        const a = (i / 96) * Math.PI * 2,
          pt = p3D(Math.cos(a) * r, Math.sin(a) * r, 0, rx, ry, rz, cx, cy);
        i === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y);
      }
      ctx.closePath();
      ctx.strokeStyle = cfg.ring;
      ctx.lineWidth = 1.2;
      ctx.stroke();

      const angle = cfg.phase + sim.time * cfg.speed,
        eProj = p3D(Math.cos(angle) * r, Math.sin(angle) * r, 0, rx, ry, rz, cx, cy),
        eR = Math.max(2.8, 4.2 * eProj.scale);

      if (sim.trails) {
        for (let s = 18, span = 0.68 * Math.sign(cfg.speed || 1); s >= 1; s--) {
          const frac = s / 18,
            tProj = p3D(Math.cos(angle - span * frac) * r, Math.sin(angle - span * frac) * r, 0, rx, ry, rz, cx, cy);
          dots(tProj.x, tProj.y, Math.max(1.1, 3.2 * (1 - frac * 0.72) * tProj.scale), cfg.ele, (1 - frac) * 0.35);
        }
      }

      dots(eProj.x, eProj.y, eR * 2.1, cfg.ele, 0.18);
      dots(eProj.x, eProj.y, eR, cfg.ele, 1);
      dots(eProj.x - eR * 0.28, eProj.y - eR * 0.28, eR * 0.32, '#ffffff', 0.75);
      ctx.restore();
    };

    const draw = (cx, cy, maxR) => {
      if (!sim.show) return;
      const tilt = ((sim.deg - 28) * Math.PI) / 80 + sim.pitchOffset,
        rx = 0.78 + tilt * 0.65,
        ry = 0.35 + sim.yaw * 0.75,
        rz = sim.time * 0.08;
      ctx.save();
      flow.forEach((p, i) => {
        const theta = p.baseAngle + sim.time * p.flowSpeed,
          r = maxR * Math.max(0.17, p.radiusFactor + Math.sin(sim.time * 1.4 + i) * 0.025);
        const ptAt = (t) =>
          p3D(
            Math.cos(t) * r,
            Math.sin(t) * r * 0.72 + Math.sin(t * 2 + sim.time) * (maxR * p.verticalWave * 0.22),
            Math.sin(t) * r * 0.65,
            rx,
            ry,
            rz,
            cx,
            cy
          );
        const proj = ptAt(theta),
          prev = ptAt(theta - Math.sign(p.flowSpeed || 1) * 0.14);
        ctx.globalAlpha = p.alpha * Math.max(0.25, Math.min(1, proj.scale));
        ctx.beginPath();
        ctx.moveTo(prev.x, prev.y);
        ctx.lineTo(proj.x, proj.y);
        ctx.strokeStyle = p.color;
        ctx.lineWidth = Math.max(0.8, p.size * 0.55 * proj.scale);
        ctx.lineCap = 'round';
        ctx.stroke();
        dots(proj.x, proj.y, Math.max(0.9, p.size * 0.62 * proj.scale), p.color, ctx.globalAlpha);
      });
      ctx.restore();
    };

    sim.lastTimestamp = null;
    let rafId;
    const render = (ts) => {
      if (sim.lastTimestamp === null) sim.lastTimestamp = ts;
      sim.time += Math.min((ts - sim.lastTimestamp) / 1000, 0.05) * sim.speed;
      sim.lastTimestamp = ts;
      ctx.clearRect(0, 0, sim.width, sim.height);
      const cx = sim.width / 2,
        cy = sim.height / 2,
        maxR = Math.min(sim.width, sim.height) * 0.42;
      draw(cx, cy, maxR);
      for (let i = 0; i < sim.count; i++) shell(config[i], i, cx, cy, maxR);
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [sim]);

  const down = (e) => {
    Object.assign(sim, { isDragging: true, lastX: e.clientX, lastY: e.clientY });
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const move = (e) => {
    if (sim.isDragging) {
      sim.yaw += (e.clientX - sim.lastX) * 0.008;
      sim.pitchOffset = Math.max(-0.75, Math.min(0.75, sim.pitchOffset + (e.clientY - sim.lastY) * 0.006));
      sim.lastX = e.clientX;
      sim.lastY = e.clientY;
    }
  };

  return (
    <>
      <style>{animation}</style>
      <div
        ref={stageRef}
        className={className}
        style={{
          position: 'absolute',
          width: `${size}px`,
          height: `${size}px`,
          left: '1%',
          top: '-70%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          userSelect: 'none',
          touchAction: 'none',
          background:
            'radial-gradient(circle at 50% 50%, rgb(255, 255, 255) 0%, rgba(18, 68, 242, 0.03) 42%, transparent 72%)',
        }}
      >
        <canvas
          ref={canvasRef}
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={() => (sim.isDragging = false)}
          onPointerCancel={() => (sim.isDragging = false)}
          style={{ width: '100%', height: '100%', display: 'block', cursor: 'grab' }}
        />
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            zIndex: 10,
            width: '36px',
            height: '36px',
            pointerEvents: 'none',
            animation: 'kritirai 1.8s ease-in-out infinite',
          }}
        >
          <Image src={src} alt={alt} style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }} />
        </div>
      </div>
    </>
  );
};

export default Logo;