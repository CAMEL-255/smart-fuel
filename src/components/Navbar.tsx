import React, { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

const NAV_LINKS = [
  { label: 'Problem', href: '#problem' },
  { label: 'About', href: '#about' },
  { label: 'Process', href: '#process' },
  { label: 'Features', href: '#features' },
  { label: 'Compare', href: '#compare' },
  { label: 'Fuel Quest', href: '#fuel-quest' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 36);
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setProgress(Math.min(100, (y / maxScroll) * 100));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 pt-4 pointer-events-none">
      {/* Top hairline progress bar */}
      <div className="fixed top-0 left-0 right-0 h-[2px] bg-white/5 z-50">
        <div
          className="h-full bg-gradient-to-r from-sage-500 via-sage-400 to-amberfuel-400 transition-[width] duration-100"
          style={{ width: `${progress}%` }}
        />
      </div>

      <nav
        className={`pointer-events-auto mx-auto max-w-6xl rounded-2xl transition-all duration-300 ${
          scrolled
            ? 'glass-dark shadow-2xl shadow-black/40 px-4 sm:px-6 py-3'
            : 'bg-transparent border border-transparent px-2 sm:px-4 py-3'
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          <a href="#hero" className="focus:outline-none">
            <BrandLogo />
          </a>

          <div className="hidden md:flex items-center gap-1 rounded-full bg-white/[0.03] border border-white/[0.06] px-2 py-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3.5 py-1.5 text-xs font-medium tracking-wide text-alabaster-200/80 hover:text-alabaster-50 hover:bg-white/[0.07] rounded-full transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <a
              href="#features"
              className="group inline-flex items-center gap-1.5 rounded-full bg-sage-400 px-4 py-2 text-xs font-semibold text-obsidian-950 hover:bg-sage-300 transition-all shadow-lg shadow-sage-500/20"
            >
              13 Modules
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="md:hidden inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 p-2 text-alabaster-50"
            aria-label="Toggle Menu"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="md:hidden mt-3 pt-3 border-t border-white/10 flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="px-3 py-2.5 rounded-xl text-sm text-alabaster-200 hover:bg-white/10 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
};
