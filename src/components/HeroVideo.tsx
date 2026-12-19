import React, { useRef, useEffect } from 'react';
import { Language } from '../types';

interface HeroVideoProps {
  language: Language;
  isBackground?: boolean;
  videoSrc?: string;
  gifSrc?: string;
  posterSrc?: string;
}

export const HeroVideo: React.FC<HeroVideoProps> = ({
  videoSrc,
  gifSrc,
  posterSrc = '/src/assets/images/hero_studio_showreel_1792496496139.jpg',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const animationFrameRef = useRef<number | null>(null);

  // High-performance procedural dark-mode canvas rendering for full-screen background
  useEffect(() => {
    // If a custom gif is present, canvas animation is not needed
    if (gifSrc) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || window.innerHeight);

    const handleResize = () => {
      if (!canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };
    window.addEventListener('resize', handleResize);

    // Architectural node telemetry coordinates
    let frame = 0;
    const nodes: { x: number; y: number; vx: number; vy: number; size: number }[] = [];
    for (let i = 0; i < 50; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        size: Math.random() * 1.6 + 0.8,
      });
    }

    const render = () => {
      frame++;

      // Deep dark canvas background
      ctx.fillStyle = '#050507';
      ctx.fillRect(0, 0, width, height);

      // Perspective grid lines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.035)';
      ctx.lineWidth = 1;
      const gridSize = 64;
      const offsetX = (frame * 0.25) % gridSize;
      const offsetY = (frame * 0.25) % gridSize;

      for (let x = offsetX; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      for (let y = offsetY; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Rotating architectural focal geometry
      const centerX = width * 0.5;
      const centerY = height * 0.5;
      const rot = frame * 0.003;

      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(rot);

      const cubeSize = Math.min(width, height) * 0.26;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
      ctx.strokeRect(-cubeSize, -cubeSize, cubeSize * 2, cubeSize * 2);

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
      ctx.strokeRect(-cubeSize * 1.5, -cubeSize * 1.5, cubeSize * 3, cubeSize * 3);

      ctx.beginPath();
      ctx.moveTo(-cubeSize, -cubeSize);
      ctx.lineTo(cubeSize, cubeSize);
      ctx.moveTo(cubeSize, -cubeSize);
      ctx.lineTo(-cubeSize, cubeSize);
      ctx.stroke();

      ctx.restore();

      // Interconnected telemetry nodes
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;

        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.size, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const n2 = nodes[j];
          const dist = Math.hypot(n.x - n2.x, n.y - n2.y);
          if (dist < 130) {
            ctx.strokeStyle = `rgba(255, 255, 255, ${0.06 * (1 - dist / 130)})`;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(n2.x, n2.y);
            ctx.stroke();
          }
        }
      }

      // Subtle horizontal scanning beam
      const scanY = (frame * 1.1) % height;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.07)';
      ctx.beginPath();
      ctx.moveTo(0, scanY);
      ctx.lineTo(width, scanY);
      ctx.stroke();

      animationFrameRef.current = requestAnimationFrame(render);
    };

    animationFrameRef.current = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [gifSrc]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full overflow-hidden bg-[#050505] select-none pointer-events-none"
    >
      {/* 1. Animated GIF background support (if provided by user) */}
      {gifSrc ? (
        <img
          src={gifSrc}
          alt="batory.studios showreel animation"
          className="absolute inset-0 w-full h-full object-cover filter contrast-110 pointer-events-none"
        />
      ) : videoSrc ? (
        /* 2. Native HTML5 Video Element (NO IFRAME!) */
        <video
          ref={videoRef}
          src={videoSrc}
          autoPlay
          loop
          muted
          playsInline
          poster={posterSrc}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />
      ) : (
        /* 3. Native Procedural Video & Graphic Canvas + High-Res Poster Fallback */
        <>
          <img
            src={posterSrc}
            alt="batory.studios creative web development workstation"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover opacity-30 filter grayscale contrast-125 pointer-events-none"
          />
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full block pointer-events-none"
          />
        </>
      )}

      {/* Measured Dark Scrim to guarantee pristine contrast for the typography */}
      <div className="absolute inset-0 pointer-events-none bg-radial-at-c from-transparent via-[#050505]/50 to-[#050505]/90" />
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/60" />
    </div>
  );
};
