import React from 'react';
import { ArrowUp } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

export const Footer: React.FC = () => {
  return (
    <footer className="relative bg-obsidian-950 border-t border-white/[0.08] pt-20 pb-12 overflow-hidden">
      <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 h-[280px] w-[720px] rounded-full bg-sage-500/10 blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-10 pb-14 border-b border-white/[0.08]">
          <div>
            <BrandLogo />
            <h3 className="mt-6 font-display text-3xl sm:text-5xl font-bold tracking-tight text-alabaster-50">
              KNOW BEFORE YOU GO.
            </h3>
            <p className="mt-3 max-w-lg text-sm text-alabaster-200/70 leading-relaxed">
              Smart Fuel Network — UX/UI Graduation Project designed for Egypt’s connected mobility
              ecosystem. Uniting verified station intelligence, vehicle-aware fuel prediction, and
              station-linked roadside assistance.
            </p>
          </div>

          <a
            href="#hero"
            className="inline-flex items-center gap-2 rounded-full glass-dark px-5 py-3 text-xs font-mono uppercase tracking-[0.2em] text-sage-300 hover:border-sage-400/50 hover:text-white transition-all"
          >
            Back to Top
            <ArrowUp className="w-4 h-4" />
          </a>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-alabaster-300/60">
          <div>© {new Date().getFullYear()} Smart Fuel Network · Graduation Project Showcase</div>
          <div className="flex items-center gap-6">
            <a href="#problem" className="hover:text-sage-300 transition-colors">Problem</a>
            <a href="#about" className="hover:text-sage-300 transition-colors">About</a>
            <a href="#process" className="hover:text-sage-300 transition-colors">Process</a>
            <a href="#features" className="hover:text-sage-300 transition-colors">Features</a>
            <a href="#fuel-quest" className="hover:text-sage-300 transition-colors">Fuel Quest</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
