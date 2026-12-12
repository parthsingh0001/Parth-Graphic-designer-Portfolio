import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

interface HeroBackgroundCanvasProps {
  containerRef: React.RefObject<HTMLElement | null>;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  isAccent: boolean;
  phase: number;
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  isAccent: boolean;
}

function readTokenHsl(varName: string, fallback: string): string {
  if (typeof window === 'undefined') return fallback;
  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue(varName)
    .trim();
  return raw || fallback;
}

export function HeroBackgroundCanvas({
  containerRef,
}: HeroBackgroundCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const primaryHsl = readTokenHsl('--primary', '227 100% 59%');
    const secondaryHsl = readTokenHsl('--secondary', '229 79% 20%');
    const limeHsl = readTokenHsl('--lime', '71 90% 60%');
    const foregroundHsl = readTokenHsl('--foreground', '213 29% 6%');

    let width = container.clientWidth;
    let height = container.clientHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const particles: Particle[] = [];
    const ripples: Ripple[] = [];

    const pointer = {
      x: width * 0.65,
      y: height * 0.45,
      targetX: width * 0.65,
      targetY: height * 0.45,
      active: false,
    };

    const seedParticles = () => {
      particles.length = 0;
      const count = width < 768 ? 28 : 54;
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.28,
          vy: (Math.random() - 0.5) * 0.24,
          radius: 1 + Math.random() * 1.4,
          isAccent: i % 3 === 0,
          phase: Math.random() * Math.PI * 2,
        });
      }
    };

    const resize = () => {
      width = container.clientWidth;
      height = container.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedParticles();
    };

    resize();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    const handlePointerMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom
      ) {
        pointer.targetX = event.clientX - rect.left;
        pointer.targetY = event.clientY - rect.top;
        pointer.active = true;
      } else {
        pointer.active = false;
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (prefersReducedMotion) return;
      const rect = container.getBoundingClientRect();
      if (
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom
      ) {
        ripples.push({
          x: event.clientX - rect.left,
          y: event.clientY - rect.top,
          radius: 8,
          maxRadius: Math.min(width, height) * 0.36,
          alpha: 0.42,
          isAccent: ripples.length % 2 === 0,
        });
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });

    let rafId = 0;
    let time = 0;

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      // Smooth pointer interpolation
      pointer.x += (pointer.targetX - pointer.x) * 0.08;
      pointer.y += (pointer.targetY - pointer.y) * 0.08;

      // 1. Subtle drifting aurora ribbons behind content
      const ribbonCount = 2;
      for (let r = 0; r < ribbonCount; r++) {
        ctx.beginPath();
        const baseY = height * (r === 0 ? 0.34 : 0.62);
        const amp = r === 0 ? 44 : 58;
        const freq = r === 0 ? 0.0024 : 0.0019;
        const shift = time * (r === 0 ? 0.32 : -0.24);

        for (let x = 0; x <= width; x += 28) {
          const pointerInfluence = pointer.active
            ? Math.exp(-Math.pow((x - pointer.x) / 260, 2)) *
              ((pointer.y - baseY) * 0.14)
            : 0;
          const y =
            baseY +
            Math.sin(x * freq + shift) * amp +
            Math.cos(x * freq * 0.6 - shift * 0.7) * (amp * 0.45) +
            pointerInfluence;
          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }

        ctx.strokeStyle =
          r === 0
            ? `hsl(${primaryHsl} / 0.22)`
            : `hsl(${secondaryHsl} / 0.16)`;
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }

      // 2. Soft interactive pointer halo
      if (pointer.active) {
        const halo = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          240,
        );
        halo.addColorStop(0, `hsl(${primaryHsl} / 0.14)`);
        halo.addColorStop(0.55, `hsl(${limeHsl} / 0.22)`);
        halo.addColorStop(1, 'transparent');
        ctx.fillStyle = halo;
        ctx.fillRect(0, 0, width, height);
      }

      // 3. Expanding click ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rip = ripples[i];
        rip.radius += 3.8;
        rip.alpha *= 0.965;

        ctx.beginPath();
        ctx.arc(rip.x, rip.y, rip.radius, 0, Math.PI * 2);
        ctx.strokeStyle = rip.isAccent
          ? `hsl(${secondaryHsl} / ${rip.alpha.toFixed(3)})`
          : `hsl(${primaryHsl} / ${rip.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();

        if (rip.alpha < 0.015 || rip.radius > rip.maxRadius) {
          ripples.splice(i, 1);
        }
      }

      // 4. Constellation particles & interactive connections
      const linkDist = width < 768 ? 105 : 145;
      const pointerDist = 175;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;

          if (pointer.active) {
            const dx = pointer.x - p.x;
            const dy = pointer.y - p.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 14 && dist < pointerDist) {
              const pull = (1 - dist / pointerDist) * 0.35;
              p.x += (dx / dist) * pull;
              p.y += (dy / dist) * pull;
            }
          }
        }

        // Draw links between nearby particles
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < linkDist) {
            const alpha = (1 - dist / linkDist) * 0.16;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `hsl(${foregroundHsl} / ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }

        // Illuminate lines to active pointer
        if (pointer.active) {
          const dxp = pointer.x - p.x;
          const dyp = pointer.y - p.y;
          const distP = Math.hypot(dxp, dyp);
          if (distP < pointerDist) {
            const alphaP = (1 - distP / pointerDist) * 0.32;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = p.isAccent
              ? `hsl(${secondaryHsl} / ${alphaP.toFixed(3)})`
              : `hsl(${primaryHsl} / ${alphaP.toFixed(3)})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }

        // Draw particle dot (Royal, Navy, and glowing Lime)
        const twinkle = prefersReducedMotion
          ? 0.72
          : 0.5 + Math.sin(time * 1.4 + p.phase) * 0.28;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.isAccent ? p.radius * 1.25 : p.radius, 0, Math.PI * 2);
        if (p.isAccent) {
          ctx.fillStyle = `hsl(${limeHsl} / 0.95)`;
          ctx.fill();
          ctx.strokeStyle = `hsl(${secondaryHsl} / 0.45)`;
          ctx.lineWidth = 0.75;
          ctx.stroke();
        } else {
          ctx.fillStyle = `hsl(${primaryHsl} / ${twinkle.toFixed(3)})`;
          ctx.fill();
        }
      }
    };

    if (prefersReducedMotion) {
      drawFrame();
    } else {
      const tick = () => {
        time += 0.016;
        drawFrame();
        rafId = window.requestAnimationFrame(tick);
      };
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [containerRef, prefersReducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
    />
  );
}
