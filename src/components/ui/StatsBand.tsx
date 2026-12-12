"use client";

import { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView } from 'framer-motion';

export interface Highlight {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: string;
  source: string;
}

/** Big count-up numbers that roll from 0 the first time the band is seen. */
export default function StatsBand({ items }: { items: Highlight[] }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 border-y border-white/10">
      {items.map((h, i) => (
        <motion.div
          key={h.label}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 0.8, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
          className={`group relative px-4 sm:px-6 py-8 md:py-12 border-white/10 ${i % 2 === 0 ? 'border-r' : ''} ${i < 2 ? 'border-b lg:border-b-0' : ''} lg:border-r lg:last:border-r-0`}
        >
          <div className="font-headline-xl font-bold tracking-[-0.04em] leading-none text-[clamp(38px,5vw,76px)] whitespace-nowrap text-fade-dark group-hover:text-primary transition-colors duration-500">
            <Counter {...h} />
          </div>
          <p className="mt-3 font-label-caps text-[10px] sm:text-[11px] tracking-[0.2em] text-on-surface uppercase">{h.label}</p>
          <p className="mt-1 font-label-caps text-[9px] sm:text-[10px] tracking-[0.15em] text-on-surface-variant/60 uppercase">{h.source}</p>
        </motion.div>
      ))}
    </div>
  );
}

function Counter({ value, decimals = 0, prefix = '', suffix = '' }: Highlight) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-10%' });
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: setShown,
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {shown.toFixed(decimals)}
      {suffix}
    </span>
  );
}
