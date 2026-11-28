import { useEffect, useRef } from 'react';
import { SceneId } from '../config/birthday';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface AmbientCanvasProps {
  scene: SceneId;
}

interface StarParticle {
  x: number;
  y: number;
  radius: number;
  baseAlpha: number;
  phase: number;
  speed: number;
  color: string;
  isFlare: boolean;
}

interface FloatingHeart {
  x: number;
  y: number;
  size: number;
  vy: number;
  driftPhase: number;
  alpha: number;
  color: string;
  outline: boolean;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  len: number;
  alpha: number;
}

const STAR_COLORS = ['#ffffff', '#e9d5ff', '#c084fc', '#38bdf8', '#93c5fd'];
const HEART_SCENE_SET = new Set<SceneId>(['hero', 'memories', 'video', 'wishes', 'finale']);

function traceHeart(ctx: CanvasRenderingContext2D, x: number, y: number, size: number) {
  ctx.beginPath();
  const top = size * 0.3;
  ctx.moveTo(x, y + top);
  ctx.bezierCurveTo(x, y, x - size / 2, y, x - size / 2, y + top);
  ctx.bezierCurveTo(x - size / 2, y + (size + top) / 2, x, y + (size + top) / 1.45, x, y + size);
  ctx.bezierCurveTo(x, y + (size + top) / 1.45, x + size / 2, y + (size + top) / 2, x + size / 2, y + top);
  ctx.bezierCurveTo(x + size / 2, y, x, y, x, y + top);
  ctx.closePath();
}

function drawFourPointFlare(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  arm: number,
  color: string,
  alpha: number,
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.globalAlpha = alpha;
  ctx.shadowColor = color;
  ctx.shadowBlur = 10;
  ctx.fillStyle = color;

  ctx.beginPath();
  ctx.moveTo(0, -arm);
  ctx.quadraticCurveTo(0, 0, arm, 0);
  ctx.quadraticCurveTo(0, 0, 0, arm);
  ctx.quadraticCurveTo(0, 0, -arm, 0);
  ctx.quadraticCurveTo(0, 0, 0, -arm);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.fillStyle = '#ffffff';
  ctx.arc(0, 0, arm * 0.16, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/**
 * Cosmic starfield canvas with 4-point starburst flares, shooting stars on the
 * gift scene, and floating neon outline + soft bokeh hearts in the outer margins.
 */
export function AmbientCanvas({ scene }: AmbientCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let rafId = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const stars: StarParticle[] = Array.from({ length: 105 }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 0.6 + Math.random() * 1.4,
      baseAlpha: 0.25 + Math.random() * 0.7,
      phase: Math.random() * Math.PI * 2,
      speed: 0.008 + Math.random() * 0.02,
      color: STAR_COLORS[i % STAR_COLORS.length],
      isFlare: i % 8 === 0,
    }));

    const pickEdgeX = () =>
      Math.random() < 0.5 ? width * (0.04 + Math.random() * 0.16) : width * (0.8 + Math.random() * 0.16);

    const floatingHearts: FloatingHeart[] = HEART_SCENE_SET.has(scene)
      ? Array.from({ length: 12 }, (_, idx) => {
          const outline = idx % 2 === 0;
          return {
            x: pickEdgeX(),
            y: Math.random() * height,
            size: outline ? 18 + Math.random() * 14 : 34 + Math.random() * 38,
            vy: -(0.16 + Math.random() * 0.26),
            driftPhase: Math.random() * Math.PI * 2,
            alpha: outline ? 0.42 + Math.random() * 0.35 : 0.16 + Math.random() * 0.14,
            color: idx % 3 === 0 ? '#38bdf8' : '#c084fc',
            outline,
          };
        })
      : [];

    const shootingStars: ShootingStar[] =
      scene === 'gift'
        ? [
            { x: width * 0.88, y: height * 0.22, vx: -1.35, vy: 0.72, len: 76, alpha: 0.55 },
            { x: width * 0.26, y: height * 0.56, vx: -1.1, vy: 0.58, len: 64, alpha: 0.42 },
          ]
        : [];

    const renderFrame = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      for (const s of stars) {
        const twinkle = reducedMotion ? 1 : 0.42 + 0.58 * Math.sin(time * 0.002 * (s.speed * 60) + s.phase);
        const alpha = s.baseAlpha * twinkle;
        if (s.isFlare) {
          drawFourPointFlare(ctx, s.x, s.y, 5.5 + s.radius * 2.5, s.color, alpha);
        } else {
          ctx.globalAlpha = alpha;
          ctx.fillStyle = s.color;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      for (const st of shootingStars) {
        if (!reducedMotion) {
          st.x += st.vx;
          st.y += st.vy;
          if (st.x < -100 || st.y > height + 100) {
            st.x = width * (0.45 + Math.random() * 0.55);
            st.y = height * (0.05 + Math.random() * 0.35);
          }
        }
        const grad = ctx.createLinearGradient(st.x, st.y, st.x - st.vx * st.len, st.y - st.vy * st.len);
        grad.addColorStop(0, `rgba(186, 230, 253, ${st.alpha})`);
        grad.addColorStop(1, 'rgba(56, 189, 248, 0)');
        ctx.save();
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(st.x, st.y);
        ctx.lineTo(st.x - st.vx * st.len, st.y - st.vy * st.len);
        ctx.stroke();
        ctx.restore();
      }

      for (const h of floatingHearts) {
        if (!reducedMotion) {
          h.y += h.vy;
          h.driftPhase += 0.012;
          if (h.y < -h.size - 24) {
            h.y = height + 32;
            h.x = pickEdgeX();
          }
        }
        const hx = h.x + Math.sin(h.driftPhase) * 10;
        ctx.save();
        ctx.globalAlpha = h.alpha;
        traceHeart(ctx, hx, h.y, h.size);
        if (h.outline) {
          ctx.strokeStyle = h.color;
          ctx.lineWidth = 1.5;
          ctx.shadowColor = h.color;
          ctx.shadowBlur = 12;
          ctx.stroke();
        } else {
          ctx.filter = 'blur(5px)';
          ctx.fillStyle = h.color;
          ctx.fill();
        }
        ctx.restore();
      }

      ctx.globalAlpha = 1;
      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    if (reducedMotion) {
      renderFrame(0);
    } else {
      rafId = window.requestAnimationFrame(renderFrame);
    }

    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [scene, reducedMotion]);

  return <canvas ref={canvasRef} className="app-ambient-canvas" aria-hidden="true" />;
}
