import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

interface HeroCoffeePhysicsProps {
  ready: boolean;
  burstKey: number;
}

interface Droplet {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  life: number;
  maxLife: number;
  hue: 'dark' | 'amber' | 'gold';
}

export function HeroCoffeePhysics({ ready, burstKey }: HeroCoffeePhysicsProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dropletsRef = useRef<Droplet[]>([]);
  const rafRef = useRef<number | null>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced || !ready) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const spawnBurst = (count: number) => {
      const rect = canvas.getBoundingClientRect();
      const originX = rect.width * 0.49;
      const originY = rect.height * 0.31;
      const hues: Droplet['hue'][] = ['dark', 'amber', 'gold'];

      for (let i = 0; i < count; i++) {
        // Fan upward-left and upward-right realistically around the rim
        const side = i % 2 === 0 ? -1 : 1;
        const spreadAngle =
          side === -1
            ? -Math.PI * (0.58 + Math.random() * 0.3)
            : -Math.PI * (0.12 + Math.random() * 0.3);
        const speed = 2.6 + Math.random() * 5.8;
        dropletsRef.current.push({
          x: originX + (Math.random() - 0.5) * 78,
          y: originY + (Math.random() - 0.5) * 18,
          vx: Math.cos(spreadAngle) * speed,
          vy: Math.sin(spreadAngle) * speed - 1.2,
          r: 2.2 + Math.random() * 5.2,
          life: 0,
          maxLife: 58 + Math.random() * 54,
          hue: hues[i % 3],
        });
      }
    };

    // Slight delay matching hero glass landing impact
    const initTimer = window.setTimeout(() => spawnBurst(42), 240);

    const drawDroplet = (d: Droplet) => {
      const progress = d.life / d.maxLife;
      const alpha = progress < 0.7 ? 1 : Math.max(0, 1 - (progress - 0.7) / 0.3);
      const speed = Math.hypot(d.vx, d.vy);
      const angle = Math.atan2(d.vy, d.vx);
      const stretch = 1 + Math.min(speed * 0.14, 1.3);

      ctx.save();
      ctx.translate(d.x, d.y);
      ctx.rotate(angle);
      ctx.scale(stretch, 1 / Math.sqrt(stretch));
      ctx.globalAlpha = alpha * 0.94;

      // Rich glossy coffee radial shading
      const grad = ctx.createRadialGradient(-d.r * 0.3, -d.r * 0.3, d.r * 0.1, 0, 0, d.r);
      if (d.hue === 'dark') {
        grad.addColorStop(0, '#B56336');
        grad.addColorStop(0.55, '#682B13');
        grad.addColorStop(1, '#3B1609');
      } else if (d.hue === 'amber') {
        grad.addColorStop(0, '#F0B277');
        grad.addColorStop(0.5, '#BA5727');
        grad.addColorStop(1, '#612610');
      } else {
        grad.addColorStop(0, '#FCE4C2');
        grad.addColorStop(0.45, '#DF8642');
        grad.addColorStop(1, '#853B19');
      }

      ctx.beginPath();
      ctx.arc(0, 0, d.r, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();

      // Tiny crisp specular catchlight
      ctx.beginPath();
      ctx.arc(-d.r * 0.32, -d.r * 0.32, Math.max(0.7, d.r * 0.24), 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 248, 236, 0.78)';
      ctx.fill();

      ctx.restore();
    };

    const tick = () => {
      const rect = canvas.getBoundingClientRect();
      ctx.clearRect(0, 0, rect.width, rect.height);

      const list = dropletsRef.current;
      for (let i = list.length - 1; i >= 0; i--) {
        const d = list[i];
        d.life += 1;
        d.x += d.vx;
        d.y += d.vy;
        d.vx *= 0.985;
        d.vy += 0.14; // gravity
        drawDroplet(d);
        if (d.life >= d.maxLife || d.y > rect.height + 20) {
          list.splice(i, 1);
        }
      }

      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);

    return () => {
      window.clearTimeout(initTimer);
      window.removeEventListener('resize', resize);
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, [ready, burstKey, prefersReduced]);

  if (prefersReduced) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute -inset-x-[38%] -inset-y-[16%] z-20 h-[132%] w-[176%]"
    />
  );
}
