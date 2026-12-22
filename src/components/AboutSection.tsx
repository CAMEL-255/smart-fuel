import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Compass, Eye, Shield, Sparkles, CheckCircle2, AlertCircle, Users } from 'lucide-react';
import { CORE_PRINCIPLES, PERSONAS } from '../data/projectData';
import { TiltCard3D } from './TiltCard3D';

const PRINCIPLE_ACCENTS = {
  sky: {
    glow: 'rgba(96, 165, 250, 0.2)',
    badge: 'text-sky-300 bg-sky-400/10 border-sky-400/25',
    icon: Eye,
  },
  amber: {
    glow: 'rgba(230, 164, 69, 0.22)',
    badge: 'text-amberfuel-300 bg-amberfuel-400/10 border-amberfuel-400/25',
    icon: Shield,
  },
  violet: {
    glow: 'rgba(167, 139, 250, 0.2)',
    badge: 'text-violet-300 bg-violet-400/10 border-violet-400/25',
    icon: Compass,
  },
  sage: {
    glow: 'rgba(156, 193, 126, 0.24)',
    badge: 'text-sage-300 bg-sage-400/10 border-sage-400/25',
    icon: Sparkles,
  },
};

const RESEARCH_SEGMENTS = [
  { group: '18 – 25 Years', desc: 'Young / student drivers — mobile-first, speed & price clarity' },
  { group: '26 – 40 Years', desc: 'Daily commuters & highway travelers — congestion & range reliability' },
  { group: '41 – 60 Years', desc: 'Experienced private owners — accessibility, trust & direct SOS' },
];

export const AboutSection: React.FC = () => {
  const [activePersona, setActivePersona] = useState(0);
  const persona = PERSONAS[activePersona];

  return (
    <section
      id="about"
      className="relative py-28 sm:py-36 bg-obsidian-950 overflow-hidden border-t border-white/[0.06]"
    >
      {/* Ambient radial lighting */}
      <div className="pointer-events-none absolute top-24 left-0 h-[420px] w-[420px] rounded-full bg-sage-500/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.26em] text-sage-400 mb-4">
            <span className="h-[1px] w-8 bg-sage-400/60" />
            02 · About Us & The Concept
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-alabaster-50 leading-[1.08]">
            One connected mobility-support ecosystem —{' '}
            <span className="text-sage-300">built on verified truth.</span>
          </h2>
          <p className="mt-5 text-base text-alabaster-200/75 leading-relaxed">
            The idea originated from reversing the traditional fuel stop: instead of requiring the
            driver to always reach the station, fuel could be brought through a station-linked
            vehicle. It evolved into a broader network uniting{' '}
            <strong className="text-alabaster-50 font-medium">
              station intelligence, vehicle-aware fuel-range prediction, and verified roadside assistance
            </strong>
            .
          </p>
        </div>

        {/* Mission & Vision Split */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <TiltCard3D
            glowColor="rgba(156, 193, 126, 0.2)"
            className="glass-dark rounded-3xl p-8 border border-sage-400/20"
          >
            <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-sage-400 mb-3">
              OUR MISSION
            </div>
            <p className="font-display text-xl sm:text-2xl font-medium text-alabaster-50 leading-snug">
              Make fuel and roadside decisions clearer and more informed by connecting drivers to
              reliable, timestamped station and assistance information.
            </p>
          </TiltCard3D>

          <TiltCard3D
            glowColor="rgba(230, 164, 69, 0.2)"
            className="glass-dark rounded-3xl p-8 border border-amberfuel-400/20"
          >
            <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-amberfuel-400 mb-3">
              OUR VISION
            </div>
            <p className="font-display text-xl sm:text-2xl font-medium text-alabaster-50 leading-snug">
              A connected national mobility-support network where the right station or emergency
              service can be discovered, requested, and monitored with verified status data.
            </p>
          </TiltCard3D>
        </div>

        {/* 4 Core Principles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-24">
          {CORE_PRINCIPLES.map((item) => {
            const style = PRINCIPLE_ACCENTS[item.accent];
            const Icon = style.icon;
            return (
              <TiltCard3D
                key={item.title}
                glowColor={style.glow}
                maxTilt={10}
                className="glass-dark rounded-2xl p-6 flex flex-col justify-between"
              >
                <div
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${style.badge} mb-5`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-alabaster-50">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-alabaster-200/70 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </TiltCard3D>
            );
          })}
        </div>

        {/* Who We Design For — Interactive 4-Persona Archetype Stage */}
        <div className="rounded-[2rem] glass-dark p-6 sm:p-10 border border-white/[0.08]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.24em] text-sage-400 mb-2">
                <Users className="w-3.5 h-3.5" />
                WHO WE DESIGN FOR · 4 ECOSYSTEM ARCHETYPES
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-alabaster-50">
                Built for Drivers & Station Supervisors
              </h3>
            </div>

            {/* Persona Selector Pills */}
            <div className="flex flex-wrap gap-2">
              {PERSONAS.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setActivePersona(idx)}
                  className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${
                    idx === activePersona
                      ? 'bg-sage-400 text-obsidian-950 font-semibold shadow-lg shadow-sage-500/20'
                      : 'bg-white/[0.05] text-alabaster-200/80 hover:bg-white/[0.1] border border-white/[0.07]'
                  }`}
                >
                  <span className="font-mono opacity-75 mr-1.5">{p.code}</span>
                  {p.title}
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={persona.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.32, ease: 'easeOut' }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
            >
              {/* Portrait Column */}
              <div className="lg:col-span-4 relative rounded-2xl overflow-hidden border border-white/10 bg-obsidian-900 min-h-[290px]">
                <img
                  src={persona.image}
                  alt={persona.title}
                  className="h-full w-full object-cover object-top"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-obsidian-950/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-sage-300">
                    {persona.code} · {persona.roleLabel}
                  </div>
                  <div className="font-display text-2xl font-bold text-white mt-0.5">
                    {persona.title}
                  </div>
                  <div className="font-mono text-[9px] text-alabaster-300/60 mt-1">
                    Illustrative design archetype · To be validated via field interviews
                  </div>
                </div>
              </div>

              {/* Details Column */}
              <div className="lg:col-span-8 flex flex-col justify-between gap-6">
                <div>
                  <p className="text-sm sm:text-base text-alabaster-100/90 leading-relaxed">
                    {persona.bio}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-4">
                    {persona.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-sage-400/10 border border-sage-400/25 px-3 py-1 text-xs text-sage-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-5">
                    <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-sage-400 mb-3">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Wants & Needs
                    </div>
                    <ul className="space-y-2 text-xs sm:text-sm text-alabaster-200/80">
                      {persona.wants.map((w) => (
                        <li key={w} className="leading-relaxed">
                          • {w}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-5">
                    <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-amberfuel-400 mb-3">
                      <AlertCircle className="w-3.5 h-3.5" />
                      Core Frustrations
                    </div>
                    <ul className="space-y-2 text-xs sm:text-sm text-alabaster-200/80">
                      {persona.frustrations.map((f) => (
                        <li key={f} className="leading-relaxed">
                          • {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/[0.07]">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-alabaster-300/60 mr-1">
                    Linked Modules:
                  </span>
                  {persona.relatedFeatures.map((rf) => (
                    <span
                      key={rf}
                      className="font-mono text-[11px] text-alabaster-100 bg-obsidian-800 border border-white/10 rounded-lg px-2.5 py-1"
                    >
                      {rf}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Egypt 6-Segment UCD Demographic Scope */}
          <div className="mt-8 pt-7 border-t border-white/[0.07]">
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-alabaster-300/60 mb-4">
              EGYPT UCD RESEARCH SCOPE · 6 TARGET SEGMENTS (FEMALE & MALE DRIVERS)
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {RESEARCH_SEGMENTS.map((seg) => (
                <div
                  key={seg.group}
                  className="rounded-xl bg-obsidian-900/80 border border-white/[0.06] px-4 py-3.5"
                >
                  <div className="font-display text-sm font-semibold text-sage-300">
                    {seg.group} · F / M
                  </div>
                  <p className="text-xs text-alabaster-200/70 mt-1 leading-relaxed">{seg.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
