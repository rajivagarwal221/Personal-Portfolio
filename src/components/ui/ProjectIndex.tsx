"use client";

import { useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import type { Project } from '@/data/portfolioData';

/**
 * "More work" index. On pointer devices a screenshot preview follows the
 * cursor and swaps as you move between rows; on touch it shows inline
 * thumbnails instead.
 */
export default function ProjectIndex({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<number | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const px = useSpring(x, { stiffness: 220, damping: 26, mass: 0.5 });
  const py = useSpring(y, { stiffness: 220, damping: 26, mass: 0.5 });

  const current = active !== null ? projects[active] : null;

  return (
    <div
      className="relative"
      onMouseMove={(e) => {
        x.set(e.clientX);
        y.set(e.clientY);
      }}
      onMouseLeave={() => setActive(null)}
    >
      <ul className="border-t border-white/10">
        {projects.map((p, i) => {
          const href = p.live ?? p.repo;
          return (
            <motion.li
              key={p.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-5%' }}
              transition={{ duration: 0.7, delay: (i % 6) * 0.05, ease: [0.22, 1, 0.36, 1] }}
              onMouseEnter={() => setActive(i)}
              className="group relative border-b border-white/10"
            >
              {/* Hover fill sweeping up from the bottom */}
              <span aria-hidden className="absolute inset-0 origin-bottom scale-y-0 group-hover:scale-y-100 bg-primary/[0.06] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]" />

              <div className="relative grid grid-cols-[auto_1fr] md:grid-cols-[3rem_1fr_14rem_5rem_auto] items-center gap-x-4 md:gap-x-6 gap-y-2 py-5 md:py-7 px-1 md:px-4">
                {/* Touch thumbnail / index */}
                <div className="md:hidden relative w-20 h-14 rounded-md overflow-hidden border border-white/10 bg-white/5 row-span-2">
                  {p.img ? (
                    <Image src={p.img} alt="" fill sizes="80px" className="object-cover object-top" />
                  ) : (
                    <span className="absolute inset-0 flex items-center justify-center font-label-caps text-[10px] text-primary/70">{'</>'}</span>
                  )}
                </div>
                <span className="hidden md:block font-data text-[11px] text-on-surface-variant/50">
                  {String(i + 1).padStart(2, '0')}
                </span>

                <div className="min-w-0">
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor={p.live ? 'VIEW LIVE' : 'SOURCE'}
                    className="block font-display font-normal tracking-[-0.01em] text-[28px] sm:text-[34px] md:text-[52px] leading-[1] text-white/85 group-hover:italic group-hover:text-white md:group-hover:translate-x-3 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] after:absolute after:inset-0 after:content-['']"
                  >
                    {p.name}
                  </a>
                  <p className="mt-1.5 font-light text-[12px] md:text-sm text-on-surface-variant/75 leading-relaxed max-w-2xl md:group-hover:translate-x-3 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] line-clamp-2 md:line-clamp-1">
                    {p.desc}
                  </p>
                </div>

                <span className="col-start-2 md:col-start-auto font-data text-[10px] md:text-[11px] uppercase tracking-[0.1em] text-primary/80">
                  {p.type}
                </span>
                <span className="hidden md:block font-data text-[11px] text-on-surface-variant/60">{p.year}</span>

                <div className="hidden md:flex relative z-10 items-center gap-2">
                  {p.live && p.repo && (
                    <a
                      href={p.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="CODE"
                      aria-label={`${p.name} source code`}
                      className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-on-surface-variant hover:text-white hover:border-white/50 transition-colors"
                    >
                      <span className="material-symbols-outlined text-[18px]">code</span>
                    </a>
                  )}
                  <span className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-on-surface-variant group-hover:bg-primary group-hover:text-black group-hover:border-primary transition-all duration-300">
                    <span className="material-symbols-outlined text-[18px] group-hover:rotate-45 transition-transform duration-300">north_east</span>
                  </span>
                </div>
              </div>
            </motion.li>
          );
        })}
      </ul>

      {/* Cursor-following preview (pointer devices only) */}
      <motion.div
        aria-hidden
        style={{ x: px, y: py }}
        className="hidden [@media(hover:hover)]:block fixed top-0 left-0 z-40 pointer-events-none"
      >
        <AnimatePresence>
          {current && (
            <motion.div
              key="preview"
              initial={{ opacity: 0, scale: 0.6, rotate: -6 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.6, rotate: 6 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="-translate-x-1/2 -translate-y-[115%] w-[340px] h-[212px] rounded-xl overflow-hidden border border-white/15 bg-[#0b0b10] shadow-[0_30px_80px_rgba(0,0,0,0.6)]"
            >
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={current.name}
                  initial={{ clipPath: 'inset(100% 0 0 0)' }}
                  animate={{ clipPath: 'inset(0% 0 0 0)' }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  {current.img ? (
                    <Image src={current.img} alt="" fill sizes="340px" className="object-cover object-top" />
                  ) : (
                    <div className="absolute inset-0 flex flex-col justify-end p-5 bg-[radial-gradient(circle_at_30%_20%,rgba(192,193,255,0.35),transparent_60%)]">
                      <span className="font-data text-[10px] uppercase tracking-[0.1em] text-primary">Open source</span>
                      <span className="font-display text-4xl text-white leading-none mt-1">{current.name}</span>
                      <span className="mt-2 font-data text-[10px] text-white/70">{current.tags?.join(' · ')}</span>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
