import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

export const CINEMA_EASE = [0.22, 1, 0.36, 1] as const;

interface RevealSectionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'left' | 'right' | 'scale';
  pulseKey?: number;
}

export function RevealSection({
  children,
  className = '',
  delay = 0,
  direction = 'up',
  pulseKey,
}: RevealSectionProps) {
  const initialState =
    direction === 'left'
      ? { opacity: 0, x: -24 }
      : direction === 'right'
        ? { opacity: 0, x: 24 }
        : direction === 'scale'
          ? { opacity: 0, scale: 0.94, y: 12 }
          : { opacity: 0, y: 26 };

  return (
    <motion.div
      key={pulseKey}
      initial={initialState}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: false, amount: 0.12 }}
      transition={{
        duration: 0.7,
        delay,
        ease: CINEMA_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerGroupProps {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
  pulseKey?: number;
}

export function StaggerGroup({
  children,
  className = '',
  staggerDelay = 0.09,
  pulseKey,
}: StaggerGroupProps) {
  return (
    <motion.div
      key={pulseKey}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.12 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps {
  children: ReactNode;
  className?: string;
  direction?: 'up' | 'left' | 'scale';
}

export function StaggerItem({
  children,
  className = '',
  direction = 'up',
}: StaggerItemProps) {
  const hiddenVariant =
    direction === 'left'
      ? { opacity: 0, x: -22 }
      : direction === 'scale'
        ? { opacity: 0, scale: 0.92, y: 12 }
        : { opacity: 0, y: 20 };

  return (
    <motion.div
      variants={{
        hidden: hiddenVariant,
        visible: {
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1,
          transition: {
            duration: 0.58,
            ease: CINEMA_EASE,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
