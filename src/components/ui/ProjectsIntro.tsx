"use client";

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';
import type { Project } from '@/data/portfolioData';

/**
 * Pinned opener for the Projects section. While it is pinned:
 * - real project screenshots fly out from the centre and drift at different
 *   depths (closer ones move faster), like a scattered contact sheet
 * - two rows of project names slide in opposite directions behind the title
 * - everything fades as the first case-study card arrives
 */

// Where each floating screenshot settles, plus its depth (higher = moves more).
const SLOTS = [
  { cls: 'left-[3%] top-[12%] w-[40vw] md:w-[21vw]', depth: 1.3, rot: -6 },
  { cls: 'right-[3%] top-[9%] w-[36vw] md:w-[19vw]', depth: 0.8, rot: 5 },
  { cls: 'left-[5%] bottom-[11%] w-[34vw] md:w-[17vw]', depth: 1.0, rot: 4 },
  { cls: 'right-[4%] bottom-[13%] w-[42vw] md:w-[23vw]', depth: 1.5, rot: -4 },
  { cls: 'hidden md:block left-[37%] top-[3%] w-[13vw]', depth: 0.6, rot: 3 },
  { cls: 'hidden md:block left-[44%] bottom-[3%] w-[15vw]', depth: 1.1, rot: -3 },
];

export default function ProjectsIntro({
  featured,
  moreCount,
  totalLabel,
  allNames,
}: {
  featured: Project[];
  moreCount: number;
  totalLabel: string;
  allNames: string[];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  const titleScale = useTransform(p, [0, 0.85], [0.92, 1.12]);
  const titleOpacity = useTransform(p, [0, 0.08, 0.78, 0.95], [0.2, 1, 1, 0]);
  const rowA = useTransform(p, [0, 1], ['5%', '-45%']);
  const rowB = useTransform(p, [0, 1], ['-45%', '5%']);
  const stageOpacity = useTransform(p, [0.8, 1], [1, 0]);

  const shots = featured.filter((f) => f.img).slice(0, SLOTS.length);
  const names = [...allNames, ...allNames];

  return (
    <div ref={ref} className="relative h-[240vh] md:h-[280vh]">
      <motion.div style={{ opacity: stageOpacity }} className="sticky top-0 h-[100svh] overflow-hidden">
        {/* Background name rows */}
        <div aria-hidden className="absolute inset-0 flex flex-col justify-center gap-2 md:gap-4 pointer-events-none select-none">
          <motion.div style={{ x: rowA }} className="flex gap-10 whitespace-nowrap font-display italic text-[64px] md:text-[150px] leading-none text-white/[0.05]">
            {names.map((n, i) => <span key={`a${i}`}>{n}</span>)}
          </motion.div>
          <motion.div style={{ x: rowB }} className="flex gap-10 whitespace-nowrap font-headline-xl font-bold uppercase text-[64px] md:text-[150px] leading-none text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.07)]">
            {names.map((n, i) => <span key={`b${i}`}>{n}</span>)}
          </motion.div>
        </div>

        {/* Floating screenshots */}
        {shots.map((s, i) => (
          <Shot key={s.name} project={s} slot={SLOTS[i]} index={i} progress={p} />
        ))}

        {/* Title */}
        <motion.div
          style={{ scale: titleScale, opacity: titleOpacity }}
          className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6 pointer-events-none"
        >
          <p className="font-data text-[10px] md:text-[12px] uppercase tracking-[0.2em] text-primary mb-5 md:mb-8">
            ( Selected work — 2025 → 2026 )
          </p>
          <h2 className="leading-[0.86]">
            <span className="block font-headline-xl font-bold uppercase tracking-[-0.04em] text-[56px] sm:text-[84px] md:text-[150px] text-fade-dark">
              Things I
            </span>
            <span className="block font-display italic tracking-[-0.02em] text-[76px] sm:text-[112px] md:text-[200px] text-primary -mt-1 md:-mt-4">
              shipped.
            </span>
          </h2>
          <p className="mt-6 md:mt-10 font-data text-[10px] md:text-[12px] uppercase tracking-[0.12em] text-on-surface-variant">
            {String(featured.length).padStart(2, '0')} featured
            <span className="mx-2 md:mx-3 text-primary">/</span>
            {String(moreCount).padStart(2, '0')} more
            <span className="mx-2 md:mx-3 text-primary">/</span>
            {totalLabel}
          </p>
          <div className="mt-8 md:mt-12 flex flex-col items-center gap-2 text-on-surface-variant/60">
            <span className="font-data text-[10px] uppercase tracking-[0.2em]">Scroll</span>
            <motion.span
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              className="block w-px h-10 bg-gradient-to-b from-primary to-transparent"
            />
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

function Shot({
  project,
  slot,
  index,
  progress,
}: {
  project: Project;
  slot: (typeof SLOTS)[number];
  index: number;
  progress: MotionValue<number>;
}) {
  // Pop in one after another as the section pins, then drift by depth.
  const enterStart = index * 0.02;
  const enterEnd = enterStart + 0.12;
  const opacity = useTransform(progress, [enterStart, enterEnd], [0, 1]);
  const scale = useTransform(progress, [enterStart, enterEnd, 1], [0.6, 1, 1 + slot.depth * 0.12]);
  const y = useTransform(progress, [0, 1], [120 * slot.depth, -260 * slot.depth]);
  const rotate = useTransform(progress, [enterStart, enterEnd, 1], [0, slot.rot, slot.rot * 1.6]);

  return (
    <motion.div
      style={{ opacity, scale, y, rotate }}
      className={`absolute ${slot.cls} aspect-[16/10] rounded-lg md:rounded-xl overflow-hidden border border-white/15 bg-[#0b0b10] shadow-[0_30px_80px_rgba(0,0,0,0.7)]`}
    >
      {project.img && (
        <Image src={project.img} alt={`${project.name} screenshot`} fill sizes="(min-width: 768px) 23vw, 42vw" loading="eager" className="object-cover object-top" />
      )}
      <span className="absolute left-2 right-2 bottom-2 flex w-fit max-w-[calc(100%-1rem)] items-center gap-1.5 font-data text-[9px] md:text-[10px] px-2 py-0.5 rounded-full bg-black/75 text-white/85 backdrop-blur-sm">
        <span className="shrink-0">{project.name}</span>
        {project.metric && (
          <span className="hidden md:inline truncate text-primary">· {project.metric.split(' · ')[0]}</span>
        )}
      </span>
    </motion.div>
  );
}
