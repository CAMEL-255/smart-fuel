import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DRIVER_JOURNEY_STAGES, SEVEN_UX_FACTORS, UCD_METHODOLOGY } from '../data/projectData';
import { TiltCard3D } from './TiltCard3D';

gsap.registerPlugin(ScrollTrigger);

export const ProcessSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (progressLineRef.current) {
        gsap.fromTo(
          progressLineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.journey-track',
              start: 'top 75%',
              end: 'bottom 55%',
              scrub: true,
            },
          }
        );
      }

      gsap.from('.ucd-step', {
        x: -28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.ucd-list',
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative py-28 sm:py-36 bg-obsidian-900 overflow-hidden border-t border-white/[0.06]"
    >
      <div className="pointer-events-none absolute inset-0 bg-grid-dark bg-[size:48px_48px] opacity-35" />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.26em] text-sage-400 mb-4">
            <span className="h-[1px] w-8 bg-sage-400/60" />
            03 · Our Process & Solution Journey
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-alabaster-50 leading-[1.08]">
            Discover, decide, act, and{' '}
            <span className="text-sage-300">follow through seamlessly.</span>
          </h2>
          <p className="mt-4 text-base text-alabaster-200/75 leading-relaxed">
            Both our product experience and our research methodology follow a structured,
            User-Centered Design (UCD) pipeline built to eliminate road stress.
          </p>
        </div>

        {/* TRACK A: 4-Stage Connected Driver Journey */}
        <div className="journey-track relative mb-24">
          {/* Animated horizontal route line (Desktop) */}
          <div className="hidden lg:block absolute top-10 left-8 right-8 h-[2px] bg-white/10 overflow-hidden rounded-full">
            <div
              ref={progressLineRef}
              className="h-full w-full origin-left bg-gradient-to-r from-sky-400 via-amberfuel-400 via-violet-400 to-sage-400"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {DRIVER_JOURNEY_STAGES.map((stage) => (
              <TiltCard3D
                key={stage.step}
                glowColor={`${stage.accent}33`}
                className="glass-dark rounded-3xl p-6 pt-7 flex flex-col justify-between min-h-[250px]"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span
                      className={`inline-flex items-center rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] ${stage.badgeClass}`}
                    >
                      {stage.step} / {stage.phase}
                    </span>
                    <span
                      className="h-3 w-3 rounded-full shadow-lg"
                      style={{ backgroundColor: stage.accent, boxShadow: `0 0 18px ${stage.accent}` }}
                    />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-alabaster-50">
                    {stage.title}
                  </h3>
                  <p className="mt-3 text-sm text-alabaster-200/75 leading-relaxed">
                    {stage.description}
                  </p>
                </div>
              </TiltCard3D>
            ))}
          </div>
        </div>

        {/* TRACK B: UCD Research Methodology + 7 UX Factors */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 ucd-list space-y-4">
            <div className="font-mono text-xs uppercase tracking-[0.24em] text-amberfuel-400 mb-3">
              USER-CENTERED DESIGN (UCD) METHODOLOGY
            </div>
            {UCD_METHODOLOGY.map((phase) => (
              <div
                key={phase.step}
                className="ucd-step glass-dark rounded-2xl p-6 border border-white/[0.07] hover:border-sage-400/35 transition-colors"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-sage-400">
                    {phase.step}
                  </span>
                  <span className="font-mono text-[10px] text-alabaster-300/60 bg-white/[0.04] px-2.5 py-1 rounded-md">
                    {phase.output}
                  </span>
                </div>
                <h4 className="font-display text-lg font-semibold text-alabaster-50">
                  {phase.title}
                </h4>
                <p className="mt-1.5 text-sm text-alabaster-200/75 leading-relaxed">
                  {phase.detail}
                </p>
              </div>
            ))}
          </div>

          {/* 7 UX Factors Honeycomb/Stack */}
          <div className="lg:col-span-5 glass-dark rounded-3xl p-7 border border-white/[0.08]">
            <div className="font-mono text-xs uppercase tracking-[0.24em] text-sage-400 mb-2">
              PETER MORVILLE · 7 UX FACTORS
            </div>
            <h3 className="font-display text-2xl font-bold text-alabaster-50 mb-5">
              Design Evaluation Pillars
            </h3>
            <div className="space-y-2.5">
              {SEVEN_UX_FACTORS.map((f, i) => (
                <div
                  key={f.name}
                  className="flex items-center justify-between gap-4 rounded-xl bg-obsidian-950/70 border border-white/[0.06] px-4 py-3 hover:border-sage-400/35 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[11px] text-sage-400">0{i + 1}</span>
                    <span className="font-display font-semibold text-sm text-alabaster-50">
                      {f.name}
                    </span>
                  </div>
                  <span className="text-xs text-alabaster-200/70 text-right">{f.desc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
