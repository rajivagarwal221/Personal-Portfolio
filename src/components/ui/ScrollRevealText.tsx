"use client";

import { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';

/**
 * Words light up one by one as the paragraph moves through the viewport,
 * tied directly to scroll position (scrubbing back dims them again).
 */
export default function ScrollRevealText({
  text,
  className = '',
  highlight = [],
}: {
  text: string;
  className?: string;
  /** Words (exact match, punctuation stripped) rendered in the primary colour. */
  highlight?: string[];
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.9', 'end 0.45'],
  });
  const words = text.split(' ');

  return (
    <p ref={ref} className={className} aria-label={text}>
      {words.map((w, i) => {
        const start = i / words.length;
        const end = start + 1 / words.length;
        const bare = w.replace(/[^\w+-]/g, '');
        return (
          <Word
            key={i}
            progress={scrollYProgress}
            range={[start, end]}
            accent={highlight.includes(bare)}
          >
            {w}
          </Word>
        );
      })}
    </p>
  );
}

function Word({
  children,
  progress,
  range,
  accent,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
  accent: boolean;
}) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  const y = useTransform(progress, range, [8, 0]);
  return (
    <span aria-hidden className="inline-block mr-[0.25em]">
      <motion.span style={{ opacity, y }} className={`inline-block ${accent ? 'text-primary' : ''}`}>
        {children}
      </motion.span>
    </span>
  );
}
