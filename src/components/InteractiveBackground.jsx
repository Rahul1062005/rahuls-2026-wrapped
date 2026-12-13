import React, { useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';

/**
 * Subtle cursor-reactive architectural dot-grid canvas behind the page.
 * Dots gently brighten in the active theme's accent color, enlarge, and pull slightly toward the cursor.
 */
export function InteractiveBackground() {
  const canvasRef = useRef(null);
  const { theme, palette } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animationFrameId = null;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const mouse = { x: -9999, y: -9999, targetX: -9999, targetY: -9999, active: false };

    const styles = getComputedStyle(document.documentElement);
    const accentRgb = styles.getPropertyValue('--accent-rgb').trim() || '229, 136, 82';

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handleMouseMove = (event) => {
      mouse.targetX = event.clientX;
      mouse.targetY = event.clientY;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
      mouse.targetX = -9999;
      mouse.targetY = -9999;
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    const spacing = 32;
    const influenceRadius = 170;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      if (mouse.active) {
        mouse.x += (mouse.targetX - mouse.x) * 0.18;
        mouse.y += (mouse.targetY - mouse.y) * 0.18;
      } else {
        mouse.x += (-9999 - mouse.x) * 0.08;
        mouse.y += (-9999 - mouse.y) * 0.08;
      }

      const isDark = theme === 'dark';
      const baseRgb = isDark ? '185, 174, 165' : '95, 86, 78';
      const baseAlpha = isDark ? 0.14 : 0.13;

      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;

      for (let row = 0; row < rows; row++) {
        const y0 = row * spacing + spacing / 2;
        for (let col = 0; col < cols; col++) {
          const x0 = col * spacing + spacing / 2;

          let radius = 1.15;
          let alpha = baseAlpha;
          let drawX = x0;
          let drawY = y0;
          let useActive = false;

          if (!prefersReducedMotion && mouse.x > -1000) {
            const dx = mouse.x - x0;
            const dy = mouse.y - y0;
            const dist = Math.hypot(dx, dy);

            if (dist < influenceRadius) {
              const strength = 1 - dist / influenceRadius;
              const eased = strength * strength;
              radius = 1.15 + eased * 2.2;
              alpha = baseAlpha + eased * (isDark ? 0.62 : 0.55);
              drawX = x0 + dx * eased * 0.09;
              drawY = y0 + dy * eased * 0.09;
              useActive = eased > 0.15;
            }
          }

          ctx.beginPath();
          ctx.arc(drawX, drawY, radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${useActive ? accentRgb : baseRgb}, ${alpha.toFixed(3)})`;
          ctx.fill();
        }
      }

      if (!prefersReducedMotion) {
        animationFrameId = window.requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [theme, palette]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
