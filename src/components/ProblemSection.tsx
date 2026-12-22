import React, { useEffect, useRef } from 'react';
import { AlertTriangle, Clock, Compass, Fuel, Radio } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PAIN_POINTS } from '../data/projectData';
import { TiltCard3D } from './TiltCard3D';

gsap.registerPlugin(ScrollTrigger);

const ICONS = [Fuel, Clock, Compass, AlertTriangle, Radio];

export const ProblemSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.problem-card', {
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.problem-grid',
          start: 'top 80%',
          once: true,
        },
      });

      gsap.to('.problem-parallax-bg', {
        y: -80,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="problem"
      ref={sectionRef}
      className="relative py-28 sm:py-36 bg-obsidian-900 overflow-hidden border-t border-white/[0.06]"
    >
      {/* Parallax atmospheric typography backdrop */}
      <div className="problem-parallax-bg pointer-events-none select-none absolute -top-10 right-0 font-display text-[10rem] sm:text-[16rem] font-bold leading-none text-white/[0.02] tracking-tighter">
        01/05
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.26em] text-amberfuel-400 mb-4">
              <span className="h-[1px] w-8 bg-amberfuel-400/60" />
              01 · The Problem
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-alabaster-50 leading-[1.08]">
              Finding a fuel station is not the same as finding{' '}
              <span className="text-amberfuel-300">the right station.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base text-alabaster-200/75 leading-relaxed">
            Drivers in Egypt face daily uncertainty around live fuel stock, queue congestion,
            remaining range, and reactive roadside rescue — turning routine stops into stressful guesswork.
          </p>
        </div>

        {/* 5 Core Driver Pain Points in 3D Tilt Cards */}
        <div className="problem-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {PAIN_POINTS.map((point, index) => {
            const Icon = ICONS[index % ICONS.length];
            const isWide = index === 4;
            return (
              <TiltCard3D
                key={point.id}
                glowColor="rgba(230, 164, 69, 0.2)"
                className={`problem-card glass-dark rounded-3xl p-7 flex flex-col justify-between min-h-[235px] ${
                  isWide ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-amberfuel-400/10 border border-amberfuel-400/25 text-amberfuel-300">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-[10px] tracking-[0.22em] text-alabaster-300/60 bg-white/[0.04] border border-white/[0.07] rounded-full px-3 py-1">
                    {point.id} · {point.metricTag}
                  </span>
                </div>

                <div className="mt-8">
                  <h3 className="font-display text-xl font-semibold text-alabaster-50">
                    {point.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-alabaster-200/75 leading-relaxed">
                    {point.description}
                  </p>
                </div>
              </TiltCard3D>
            );
          })}
        </div>

        {/* Editorial Anchor Quote */}
        <div className="mt-10 rounded-2xl border border-sage-400/20 bg-sage-500/[0.06] px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-alabaster-100/90 leading-relaxed">
            <span className="font-mono text-xs uppercase tracking-widest text-sage-400 mr-2">
              CORE INSIGHT —
            </span>
            The core gap is not only station location — it is the absence of{' '}
            <strong className="text-white font-semibold">reliable pre-arrival information</strong>{' '}
            and a connected emergency support path.
          </p>
        </div>
      </div>
    </section>
  );
};
