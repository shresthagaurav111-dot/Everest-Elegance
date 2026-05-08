import React, { useEffect, useRef, useState } from 'react';
import { motion, useAnimationControls, useInView } from 'framer-motion';

interface KineticTextProps {
  text: string;
  className?: string;
  delay?: number;
}

export const KineticText: React.FC<KineticTextProps> = ({ text, className = '', delay = 0 }) => {
  const controls = useAnimationControls();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (inView) {
      controls.start((i) => ({
        y: 0,
        opacity: 1,
        rotate: 0,
        transition: {
          type: 'spring',
          damping: 12,
          stiffness: 100,
          mass: 50,
          delay: delay + i * 0.05,
        },
      }));
    }
  }, [inView, controls, delay]);

  const handleHover = () => {
    if (isHovered) return;
    setIsHovered(true);
    controls.start((i) => ({
      y: [0, -15, 0],
      rotate: [0, Math.random() > 0.5 ? 5 : -5, 0],
      transition: {
        type: 'spring',
        damping: 10,
        stiffness: 150,
        delay: i * 0.03,
      },
    })).then(() => setIsHovered(false));
  };

  const letters = Array.from(text);

  return (
    <span
      ref={ref}
      className={`inline-block ${className}`}
      onMouseEnter={handleHover}
    >
      {letters.map((letter, i) => (
        <motion.span
          key={`${i}-${letter}`}
          custom={i}
          initial={{ y: 50, opacity: 0, rotate: -10 }}
          animate={controls}
          className="inline-block"
          style={{ whiteSpace: letter === ' ' ? 'pre' : 'normal' }}
        >
          {letter === ' ' ? '\u00A0' : letter}
        </motion.span>
      ))}
    </span>
  );
};
