import React, { useEffect, useRef } from 'react';
import { ArrowDown, ArrowRight, Compass, Fuel, ShieldCheck, Sparkles } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HeroScene3D } from './HeroScene3D';

gsap.registerPlugin(ScrollTrigger);

export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const chipLeftRef = useRef<HTMLDivElement>(null);
  const chipRightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance stagger
      gsap.from('.hero-reveal', {
        y: 36,
        opacity: 0,
        duration: 0.95,
        stagger: 0.11,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      // Multi-layer scroll parallax
      if (titleRef.current) {
        gsap.to(titleRef.current, {
          y: -90,
          opacity: 0.2,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (chipLeftRef.current) {
        gsap.to(chipLeftRef.current, {
          y: -150,
          x: -28,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (chipRightRef.current) {
        gsap.to(chipRightRef.current, {
          y: -180,
          x: 32,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden bg-obsidian-950 pt-28 pb-10"
    >
      {/* Subtle blueprint grid + radial atmospheric spotlights */}
      <div className="pointer-events-none absolute inset-0 bg-grid-dark bg-[size:56px_56px] opacity-60" />
      <div className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 h-[540px] w-[820px] rounded-full bg-sage-500/15 blur-[130px]" />
      <div className="pointer-events-none absolute bottom-0 right-1/4 h-[360px] w-[520px] rounded-full bg-amberfuel-500/10 blur-[120px]" />

      {/* Live 3D Interactive WebGL Canvas */}
      <HeroScene3D />

      {/* Floating Foreground Parallax Telemetry Chips (Desktop) */}
      <div
        ref={chipLeftRef}
        className="hidden lg:flex flex-col gap-1.5 glass-dark rounded-2xl px-4 py-3.5 absolute left-8 xl:left-16 top-[38%] z-20 max-w-[230px] animate-float-slow sage-glow"
      >
        <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.22em] text-sage-400">
          <span className="h-2 w-2 rounded-full bg-sage-400 animate-pulse" />
          SMART RANGE ENGINE
        </div>
        <p className="text-xs text-alabaster-200 leading-relaxed">
          Gauge-scan estimation compared live against confirmed station fuel stock.
        </p>
      </div>

      <div
        ref={chipRightRef}
        className="hidden lg:flex flex-col gap-1.5 glass-dark rounded-2xl px-4 py-3.5 absolute right-8 xl:right-16 top-[46%] z-20 max-w-[240px] animate-float-delayed amber-glow"
      >
        <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.22em] text-amberfuel-400">
          <ShieldCheck className="w-3.5 h-3.5" />
          CONNECTED RESCUE
        </div>
        <p className="text-xs text-alabaster-200 leading-relaxed">
          Fuel delivery, battery, tire, breakdown & towing matched with verified status.
        </p>
      </div>

      {/* Main Hero Content */}
      <div ref={titleRef} className="relative z-20 mx-auto max-w-6xl w-full px-6 my-auto text-center">
        <div className="hero-reveal inline-flex items-center gap-2.5 rounded-full border border-sage-400/25 bg-obsidian-900/70 backdrop-blur-md px-4 py-1.5 mb-7">
          <Sparkles className="w-3.5 h-3.5 text-sage-400" />
          <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-sage-300">
            UX / UI Graduation Project · Egypt Connected Mobility
          </span>
        </div>

        <h1 className="hero-reveal font-display text-5xl sm:text-7xl lg:text-[5.5rem] font-bold tracking-[-0.03em] leading-[0.95] text-alabaster-50">
          KNOW BEFORE
          <span className="block bg-gradient-to-r from-alabaster-50 via-sage-300 to-amberfuel-300 bg-clip-text text-transparent mt-1">
            YOU GO.
          </span>
        </h1>

        <p className="hero-reveal mx-auto mt-7 max-w-2xl text-base sm:text-lg text-alabaster-200/80 leading-relaxed font-normal">
          From an everyday fuel problem to one connected mobility-support ecosystem. Discover the right
          station, estimate your remaining range, and summon verified roadside assistance when you need it.
        </p>

        {/* Primary Action Row */}
        <div className="hero-reveal mt-9 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#features"
            className="group inline-flex items-center gap-2.5 rounded-full bg-sage-400 px-7 py-3.5 text-sm font-semibold text-obsidian-950 hover:bg-sage-300 transition-all shadow-xl shadow-sage-500/25"
          >
            Explore 13 Features
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#fuel-quest"
            className="inline-flex items-center gap-2.5 rounded-full glass-dark px-7 py-3.5 text-sm font-medium text-alabaster-50 hover:border-sage-400/50 transition-all"
          >
            <Compass className="w-4 h-4 text-amberfuel-400" />
            Try Fuel Quest Demo
          </a>
        </div>

        {/* Authentic Scope Metrics Bar (No fabricated survey stats) */}
        <div className="hero-reveal mx-auto mt-14 grid max-w-3xl grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { value: '13', label: 'Connected Modules' },
            { value: '5', label: 'National Fuel Grades' },
            { value: '4', label: 'Ecosystem Roles' },
            { value: '6', label: 'UCD Research Segments' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="glass-dark rounded-2xl px-4 py-3.5 text-left border border-white/[0.07]"
            >
              <div className="font-display text-2xl font-bold text-alabaster-50">{stat.value}</div>
              <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-alabaster-300/75 mt-0.5">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Scroll Indicator + Supported Fuel Strip */}
      <div className="relative z-20 mx-auto max-w-6xl w-full px-6 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-alabaster-300/70">
        <div className="flex items-center gap-2 font-mono text-[11px] tracking-wider">
          <Fuel className="w-3.5 h-3.5 text-sage-400" />
          <span>GASOLINE 80 · 92 · 95 · DIESEL · CNG</span>
        </div>
        <a
          href="#problem"
          className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-sage-300 hover:text-white transition-colors"
        >
          Scroll to explore
          <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
        </a>
      </div>
    </section>
  );
};
