import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useMotionValue,
  useTransform,
  useInView,
  animate,
} from 'framer-motion';

/**
 * Тонкий индикатор прогресса чтения в самом верху экрана
 */
export function ReadingProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[3px] bg-med-gradient origin-left z-[70]"
    />
  );
}

/**
 * Минималистичная швейцарская SVG-иконка зуба
 */
export function ToothLogo({ className = 'w-6 h-6' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 4.5C10.1 4.5 9.1 5.4 7.7 5.4C5.5 5.4 4 7.1 4 9.8C4 12.6 5.1 15.4 6.1 17.9C6.7 19.4 7.8 19.8 8.5 18.9C9.2 18 9.8 15.6 10.7 15.6H13.3C14.2 15.6 14.8 18 15.5 18.9C16.2 19.8 17.3 19.4 17.9 17.9C18.9 15.4 20 12.6 20 9.8C20 7.1 18.5 5.4 16.3 5.4C14.9 5.4 13.9 4.5 12 4.5Z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9 9.5C9.8 10.3 11 10.6 12 10.6C13 10.6 14.2 10.3 15 9.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.75"
      />
    </svg>
  );
}

/**
 * 3D-Tilt карточка: активна ТОЛЬКО на устройствах с мышью (@media (hover: hover) и >= 768px).
 * На тач-экранах рендерит стабильный блок без рывков при скролле пальцем.
 */
export function TiltCard({ children, className = '', maxTilt = 5.5 }) {
  const cardRef = useRef(null);
  const [canHoverTilt, setCanHoverTilt] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50, active: false });

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 768px)');
    const update = () => setCanHoverTilt(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const springConfig = { stiffness: 220, damping: 22, mass: 0.5 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [maxTilt, -maxTilt]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-maxTilt, maxTilt]), springConfig);

  if (!canHoverTilt) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <div className="relative z-10 h-full flex flex-col justify-between">{children}</div>
      </div>
    );
  }

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    mouseX.set(px - 0.5);
    mouseY.set(py - 0.5);
    setGlarePos({ x: px * 100, y: py * 100, active: true });
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setGlarePos((prev) => ({ ...prev, active: false }));
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1100,
        transformStyle: 'preserve-3d',
      }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25 }}
      className={`relative overflow-hidden ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
        style={{
          opacity: glarePos.active ? 1 : 0,
          background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, rgba(2, 132, 199, 0.09), transparent 58%)`,
        }}
      />
      <div className="relative z-10 h-full flex flex-col justify-between">{children}</div>
    </motion.div>
  );
}

/**
 * Анимированный счётчик при попадании в область видимости
 */
export function AnimatedCounter({ value, decimals = 0, suffix = '', prefix = '' }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.25 });
  const [display, setDisplay] = useState(decimals > 0 ? (0).toFixed(decimals) : '0');

  useEffect(() => {
    if (!isInView) return;
    const target = Number(value) || 0;
    const controls = animate(0, target, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        if (decimals > 0) {
          setDisplay(latest.toFixed(decimals));
        } else {
          setDisplay(Math.round(latest).toLocaleString('ru-RU'));
        }
      },
    });
    return () => controls.stop();
  }, [isInView, value, decimals]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {display}
      {suffix}
    </span>
  );
}
