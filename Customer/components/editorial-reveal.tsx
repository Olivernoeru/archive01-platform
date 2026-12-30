'use client';

import { motion, type TargetAndTransition } from 'motion/react';
import { cn } from '@/lib/utils';

export type RevealVariant =
  | 'editorial-lift'
  | 'image-curtain'
  | 'quiet-fade'
  | 'card-stagger'
  | 'hairline-expand';

interface EditorialRevealProps {
  children?: React.ReactNode;
  className?: string;
  delay?: number;
  variant?: RevealVariant;
  /** Render animation immediately on mount (for above-the-fold hero content). */
  immediate?: boolean;
  /** Optional origin for hairline-expand (e.g. 'left' | 'right' | 'center'). */
  origin?: 'left' | 'right' | 'center';
}

const ARCHIVE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const VARIANT_CONFIG: Record<
  RevealVariant,
  {
    initial: TargetAndTransition;
    visible: TargetAndTransition;
    duration: number;
  }
> = {
  'editorial-lift': {
    initial: { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0 },
    duration: 0.58,
  },
  'image-curtain': {
    initial: {
      opacity: 0.15,
      clipPath: 'inset(6% 0% 0% 0%)',
      scale: 1.035,
    },
    visible: {
      opacity: 1,
      clipPath: 'inset(0% 0% 0% 0%)',
      scale: 1,
    },
    duration: 0.72,
  },
  'quiet-fade': {
    initial: { opacity: 0, y: 8 },
    visible: { opacity: 1, y: 0 },
    duration: 0.45,
  },
  'card-stagger': {
    initial: { opacity: 0, y: 14, scale: 0.985 },
    visible: { opacity: 1, y: 0, scale: 1 },
    duration: 0.48,
  },
  'hairline-expand': {
    initial: { scaleX: 0, opacity: 0.4 },
    visible: { scaleX: 1, opacity: 1 },
    duration: 0.65,
  },
};

export function EditorialReveal({
  children,
  className,
  delay = 0,
  variant = 'editorial-lift',
  immediate = false,
  origin = 'center',
}: EditorialRevealProps) {
  const config = VARIANT_CONFIG[variant];
  const originClass =
    variant === 'hairline-expand'
      ? origin === 'left'
        ? 'origin-left'
        : origin === 'right'
          ? 'origin-right'
          : 'origin-center'
      : undefined;

  const transition = {
    duration: config.duration,
    delay: Math.max(0, Math.min(delay, 0.32)),
    ease: ARCHIVE_EASE,
  };

  if (immediate) {
    return (
      <motion.div
        initial={config.initial}
        animate={config.visible}
        transition={transition}
        className={cn(originClass, className)}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={config.initial}
      whileInView={config.visible}
      viewport={{ once: true, amount: 'some' }}
      transition={transition}
      className={cn(originClass, className)}
    >
      {children}
    </motion.div>
  );
}

