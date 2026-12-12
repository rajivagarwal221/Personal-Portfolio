"use client";

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';
import type { Project } from '@/data/portfolioData';

/**
 * Stacking case-study cards. Each card pins near the top of the viewport and
 * the next one slides up over it; cards underneath shrink and dim, so the
 * pile reads as a deck being dealt as you scroll.
 */

// One accent per card so each project has its own glow and light leak.
const ACCENTS = ['#c0c1ff', '#7dd3fc', '#fca5a5', '#86efac', '#fcd34d', '#f0abfc', '#a5b4fc'];

export default function FeaturedProjects({ projects }: { projects: Project[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const n = projects.length;

  return (
    <div ref={ref} className="relative">
      {projects.map((p, i) => (
        <Card
          key={p.name}
          project={p}
          index={i}
          total={n}
          progress={scrollYProgress}
          range={[i / n, 1]}
          targetScale={1 - (n - i) * 0.035}
        />
      ))}
    </div>
  );
}

function Card({
  project,
  index,
  total,
  progress,
  range,
  targetScale,
}: {
  project: Project;
  index: number;
  total: number;
  progress: MotionValue<number>;
  range: [number, number];
  targetScale: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  // Card's own entry: drives the screenshot zoom-out and the content rise.
  const { scrollYProgress: entry } = useScroll({ target: ref, offset: ['start end', 'start start'] });
  const imgScale = useTransform(entry, [0, 1], [1.35, 1]);
  const contentY = useTransform(entry, [0.4, 1], [60, 0]);
  const contentOpacity = useTransform(entry, [0.45, 0.95], [0, 1]);

  // Shrink and dim as later cards stack on top.
  const scale = useTransform(progress, range, [1, targetScale]);
  const dim = useTransform(progress, range, [0, 0.55]);

  const accent = ACCENTS[index % ACCENTS.length];
  const primaryHref = project.live ?? project.repo;

  return (
    <div ref={ref} className="h-[100svh] sticky top-0 flex items-center justify-center px-3 sm:px-6 md:px-margin-desktop">
      <motion.article
        style={{ scale, top: `calc(-4vh + ${index} * clamp(8px, 1.6vw, 22px))` }}
        className="relative w-full max-w-7xl h-[86svh] md:h-[78vh] origin-top rounded-[20px] md:rounded-[28px] overflow-hidden border border-white/10 bg-[#0b0b10]"
      >
        {/* Accent light leak */}
        <div
          aria-hidden
          className="absolute -top-1/3 -right-1/4 w-[70%] h-[90%] rounded-full blur-[120px] opacity-25 pointer-events-none"
          style={{ background: accent }}
        />

        <div className="relative h-full grid grid-rows-[auto_1fr] md:grid-rows-1 md:grid-cols-12">
          {/* Screenshot in a browser frame */}
          <a
            href={primaryHref}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor={project.live ? 'VIEW LIVE' : 'SOURCE'}
            aria-label={`Open ${project.name}`}
            className="group relative md:order-2 md:col-span-7 m-3 md:m-6 md:ml-0 rounded-xl md:rounded-2xl overflow-hidden border border-white/10 bg-black/60 aspect-[16/10] md:aspect-auto"
          >
            <div className="absolute top-0 inset-x-0 z-10 h-7 md:h-8 flex items-center gap-1.5 px-3 bg-black/70 backdrop-blur-md border-b border-white/10">
              <span className="w-2 h-2 rounded-full bg-[#ff5f57]" />
              <span className="w-2 h-2 rounded-full bg-[#febc2e]" />
              <span className="w-2 h-2 rounded-full bg-[#28c840]" />
              <span className="ml-3 truncate font-data text-[10px] text-white/50">
                {(project.live ?? project.repo ?? '').replace(/^https?:\/\//, '').replace(/\/$/, '')}
              </span>
            </div>
            {project.img && (
              <motion.div style={{ scale: imgScale }} className="absolute inset-0 top-7 md:top-8">
                <Image
                  src={project.img}
                  alt={`${project.name} screenshot`}
                  fill
                  sizes="(min-width: 768px) 58vw, 94vw"
                  className="object-cover object-top transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                />
              </motion.div>
            )}
            <div className="absolute inset-0 top-7 md:top-8 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
          </a>

          {/* Copy */}
          <motion.div
            style={{ y: contentY, opacity: contentOpacity }}
            className="relative md:order-1 md:col-span-5 flex flex-col min-h-0 px-5 pb-5 md:p-10 lg:p-12"
          >
            <div className="flex items-center justify-between font-data text-[11px] tracking-[0.08em] text-on-surface-variant/70">
              <span>
                <span style={{ color: accent }}>{String(index + 1).padStart(2, '0')}</span> / {String(total).padStart(2, '0')}
              </span>
              <span>{project.year}</span>
            </div>

            <p className="mt-4 md:mt-8 font-data text-[10px] md:text-[11px] uppercase tracking-[0.14em]" style={{ color: accent }}>
              {project.type}
            </p>
            <h3 className="mt-1 md:mt-2 font-display font-normal tracking-[-0.02em] leading-[0.9] text-[46px] sm:text-[58px] lg:text-[84px] xl:text-[96px] text-white">
              {project.name}
            </h3>
            {project.role && (
              <p className="mt-2 md:mt-3 font-data text-[10px] md:text-[11px] uppercase tracking-[0.12em] text-white/45">
                {project.role}
              </p>
            )}

            {project.metric && (
              <ul className="mt-3 md:mt-6 space-y-1">
                {project.metric.split(' · ').map((m) => (
                  <li key={m} className="flex items-baseline gap-2 font-data text-[11px] md:text-[13px] text-white/90">
                    <span aria-hidden style={{ color: accent }}>▸</span>
                    {m}
                  </li>
                ))}
              </ul>
            )}

            <p className="mt-3 md:mt-5 font-light text-white/65 text-[13px] md:text-[15px] leading-[1.65] line-clamp-3 md:line-clamp-none">
              {project.desc}
            </p>

            {project.tags && (
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {project.tags.map((t) => (
                  <li key={t} className="font-data text-[10px] md:text-[11px] px-2.5 py-1 rounded-full border border-white/15 text-white/70">
                    {t}
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-auto pt-4 md:pt-6 flex flex-wrap gap-3">
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="OPEN"
                  className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-data font-medium text-[11px] uppercase tracking-[0.1em] text-black transition-transform hover:scale-[1.04] active:scale-95"
                  style={{ background: accent }}
                >
                  LIVE SITE
                  <span className="material-symbols-outlined text-[15px]">arrow_outward</span>
                </a>
              )}
              {project.repo && (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="CODE"
                  className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-data font-medium text-[11px] uppercase tracking-[0.1em] border border-white/20 text-white hover:border-white/60 transition-colors"
                >
                  SOURCE
                  <span className="material-symbols-outlined text-[15px]">code</span>
                </a>
              )}
            </div>
          </motion.div>
        </div>

        {/* Dims the card as the next one covers it */}
        <motion.div aria-hidden style={{ opacity: dim }} className="absolute inset-0 bg-black pointer-events-none" />
      </motion.article>
    </div>
  );
}
