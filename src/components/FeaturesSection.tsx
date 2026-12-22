import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Camera,
  MapPin,
  LifeBuoy,
  Car,
  User,
  Bell,
  CreditCard,
  ClipboardList,
  Star,
  MessageSquare,
  Tag,
  ShieldCheck,
  Gauge,
  X,
  ArrowUpRight,
  CheckCircle2,
  Layers,
} from 'lucide-react';
import { FEATURES, FeatureItem, FeaturePillar } from '../data/projectData';
import { TiltCard3D } from './TiltCard3D';

const PILLARS: FeaturePillar[] = [
  'All',
  'Discover & Decide',
  'Request & Follow Through',
  'Personalize',
  'Operate',
];

const FEATURE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  '01': Camera,
  '02': MapPin,
  '03': LifeBuoy,
  '04': Car,
  '05': User,
  '06': Bell,
  '07': CreditCard,
  '08': ClipboardList,
  '09': Star,
  '10': MessageSquare,
  '11': Tag,
  '12': ShieldCheck,
  '13': Gauge,
};

const PILLAR_COLORS: Record<Exclude<FeaturePillar, 'All'>, string> = {
  'Discover & Decide': 'text-sky-300 bg-sky-400/10 border-sky-400/25',
  'Request & Follow Through': 'text-sage-300 bg-sage-400/10 border-sage-400/25',
  Personalize: 'text-amberfuel-300 bg-amberfuel-400/10 border-amberfuel-400/25',
  Operate: 'text-violet-300 bg-violet-400/10 border-violet-400/25',
};

export const FeaturesSection: React.FC = () => {
  const [activePillar, setActivePillar] = useState<FeaturePillar>('All');
  const [selectedFeature, setSelectedFeature] = useState<FeatureItem | null>(null);

  const visibleFeatures =
    activePillar === 'All'
      ? FEATURES
      : FEATURES.filter((f) => f.pillar === activePillar);

  return (
    <section
      id="features"
      className="relative py-28 sm:py-36 bg-obsidian-950 overflow-hidden border-t border-white/[0.06]"
    >
      <div className="pointer-events-none absolute top-1/3 right-0 h-[480px] w-[480px] rounded-full bg-sage-500/10 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.26em] text-sage-400 mb-4">
              <span className="h-[1px] w-8 bg-sage-400/60" />
              04 · System Features (13 Connected Heads)
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-alabaster-50 leading-[1.08]">
              Every touchpoint —{' '}
              <span className="text-sage-300">engineered as one system.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm text-alabaster-200/75 leading-relaxed">
            Filter by user journey pillar or click any feature card to inspect its authentic{' '}
            <strong className="text-alabaster-50 font-medium">
              User Story, Acceptance Criteria, and Process Book Wireframes
            </strong>
            .
          </p>
        </div>

        {/* Pillar Filter Bar */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          {PILLARS.map((pillar) => {
            const count =
              pillar === 'All'
                ? FEATURES.length
                : FEATURES.filter((f) => f.pillar === pillar).length;
            const active = activePillar === pillar;
            return (
              <button
                key={pillar}
                type="button"
                onClick={() => setActivePillar(pillar)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-all ${
                  active
                    ? 'bg-sage-400 text-obsidian-950 font-semibold shadow-lg shadow-sage-500/20'
                    : 'glass-dark text-alabaster-200/80 hover:text-white hover:border-sage-400/40'
                }`}
              >
                <span>{pillar}</span>
                <span
                  className={`font-mono text-[10px] rounded-full px-1.5 py-0.5 ${
                    active ? 'bg-obsidian-950/15 text-obsidian-950' : 'bg-white/10 text-alabaster-300'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* 3D Tilt Bento Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {visibleFeatures.map((feature) => {
              const Icon = FEATURE_ICONS[feature.id] ?? Layers;
              const isHeroFeature = feature.id === '01' || feature.id === '02' || feature.id === '03';
              return (
                <motion.div
                  layout
                  key={feature.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.28 }}
                  className={isHeroFeature && activePillar === 'All' ? 'lg:col-span-1' : ''}
                >
                  <TiltCard3D
                    onClick={() => setSelectedFeature(feature)}
                    glowColor={
                      feature.pillar === 'Discover & Decide'
                        ? 'rgba(96, 165, 250, 0.2)'
                        : feature.pillar === 'Personalize'
                        ? 'rgba(230, 164, 69, 0.22)'
                        : feature.pillar === 'Operate'
                        ? 'rgba(167, 139, 250, 0.22)'
                        : 'rgba(156, 193, 126, 0.24)'
                    }
                    className="group cursor-pointer glass-dark rounded-3xl p-6 h-full flex flex-col justify-between border border-white/[0.08] hover:border-sage-400/45 transition-colors"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3 mb-5">
                        <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/[0.05] border border-white/10 text-sage-300 group-hover:bg-sage-400 group-hover:text-obsidian-950 transition-colors">
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[10px] tracking-widest text-alabaster-300/70 bg-white/[0.05] rounded-full px-2.5 py-1">
                            #{feature.id}
                          </span>
                          <span
                            className={`font-mono text-[9px] uppercase tracking-wider border rounded-full px-2.5 py-1 ${
                              PILLAR_COLORS[feature.pillar]
                            }`}
                          >
                            {feature.priority}
                          </span>
                        </div>
                      </div>

                      <h3 className="font-display text-xl font-semibold text-alabaster-50 group-hover:text-sage-300 transition-colors">
                        {feature.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-alabaster-200/75 leading-relaxed">
                        {feature.shortDesc}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-white/[0.07] flex items-center justify-between text-xs">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-alabaster-300/60">
                        {feature.wireframe ? 'Wireframes + Spec' : 'System Spec'}
                      </span>
                      <span className="inline-flex items-center gap-1 font-medium text-sage-300 group-hover:translate-x-0.5 transition-transform">
                        Inspect
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </TiltCard3D>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Feature Inspector Modal */}
      <AnimatePresence>
        {selectedFeature && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedFeature(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian-950/85 backdrop-blur-md p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-obsidian-900 border border-white/15 shadow-2xl p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedFeature(null)}
                className="absolute top-5 right-5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-alabaster-50 hover:bg-white/20 transition-colors"
                aria-label="Close Inspector"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex flex-wrap items-center gap-2.5 mb-3 pr-12">
                <span className="font-mono text-xs bg-sage-400 text-obsidian-950 font-semibold px-2.5 py-0.5 rounded-md">
                  FEATURE {selectedFeature.id}
                </span>
                <span className="font-mono text-xs text-alabaster-300/70">
                  {selectedFeature.code} · {selectedFeature.pillar}
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-bold text-alabaster-50">
                {selectedFeature.title}
              </h3>

              {/* User Story */}
              <div className="mt-5 rounded-2xl bg-obsidian-950/80 border border-white/[0.08] p-5">
                <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-sage-400 mb-2">
                  USER STORY
                </div>
                <p className="text-sm sm:text-base text-alabaster-100 leading-relaxed">
                  “{selectedFeature.userStory}”
                </p>
              </div>

              {/* Acceptance Criteria */}
              <div className="mt-5">
                <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-amberfuel-400 mb-3">
                  KEY ACCEPTANCE CRITERIA
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selectedFeature.acceptanceCriteria.map((ac) => (
                    <li
                      key={ac}
                      className="flex items-start gap-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06] p-3.5 text-xs sm:text-sm text-alabaster-200/85 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-sage-400 shrink-0 mt-0.5" />
                      <span>{ac}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {selectedFeature.highlightNote && (
                <div className="mt-4 rounded-xl bg-amberfuel-400/10 border border-amberfuel-400/25 px-4 py-3 text-xs text-amberfuel-200">
                  <strong className="font-mono uppercase mr-1.5">System Rule:</strong>
                  {selectedFeature.highlightNote}
                </div>
              )}

              {/* Authentic Wireframe Preview */}
              {selectedFeature.wireframe && (
                <div className="mt-6">
                  <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-sage-400 mb-3">
                    AUTHENTIC PROCESS BOOK WIREFRAMES
                  </div>
                  <div className="rounded-2xl overflow-hidden bg-white p-3 sm:p-4 border border-white/10">
                    <img
                      src={selectedFeature.wireframe}
                      alt={`${selectedFeature.title} Wireframes`}
                      className="w-full h-auto rounded-xl object-contain"
                    />
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
