import React from 'react';
import { Check, HelpCircle, Minus } from 'lucide-react';
import { COMPETITOR_ROWS } from '../data/projectData';

const CellBadge: React.FC<{ value: 'yes' | 'no' | 'unverified'; highlight?: boolean }> = ({
  value,
  highlight = false,
}) => {
  if (value === 'yes') {
    return (
      <span
        className={`inline-flex h-7 w-7 items-center justify-center rounded-full ${
          highlight
            ? 'bg-sage-400 text-obsidian-950 shadow-lg shadow-sage-500/30'
            : 'bg-white/10 text-alabaster-100'
        }`}
        title="Documented in reviewed listing"
      >
        <Check className="w-4 h-4 stroke-[2.6]" />
      </span>
    );
  }
  if (value === 'unverified') {
    return (
      <span
        className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-amberfuel-400/10 text-amberfuel-300/80"
        title="Not verified in public sources"
      >
        <HelpCircle className="w-3.5 h-3.5" />
      </span>
    );
  }
  return (
    <span
      className="inline-flex h-7 w-7 items-center justify-center rounded-full text-alabaster-300/30"
      title="Not found in reviewed listing"
    >
      <Minus className="w-4 h-4" />
    </span>
  );
};

export const CompareSection: React.FC = () => {
  return (
    <section
      id="compare"
      className="relative py-28 sm:py-36 bg-obsidian-900 overflow-hidden border-t border-white/[0.06]"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.26em] text-amberfuel-400 mb-4">
            <span className="h-[1px] w-8 bg-amberfuel-400/60" />
            05 · Competitive Landscape
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-alabaster-50 leading-[1.08]">
            Unifying what today’s apps{' '}
            <span className="text-amberfuel-300">leave fragmented.</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-alabaster-200/75 leading-relaxed">
            Existing tools either list static station locations or reactively dispatch roadside
            help. Smart Fuel Network bridges proactive fuel intelligence with station-linked rescue.
          </p>
        </div>

        {/* Comparison Table */}
        <div className="glass-dark rounded-3xl overflow-hidden border border-white/10">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[720px]">
              <thead>
                <tr className="border-b border-white/10 bg-obsidian-950/80">
                  <th className="py-5 px-6 font-mono text-[11px] uppercase tracking-[0.2em] text-alabaster-300/70">
                    Capability
                  </th>
                  {['MOP', 'MAYDAY', 'HELPOO', 'Ma3ak', 'Leader'].map((comp) => (
                    <th
                      key={comp}
                      className="py-5 px-4 text-center font-mono text-[11px] uppercase tracking-wider text-alabaster-300/70"
                    >
                      {comp}
                    </th>
                  ))}
                  <th className="py-5 px-6 text-center font-display text-xs uppercase tracking-[0.18em] bg-sage-400/15 text-sage-300 border-l border-sage-400/25">
                    Smart Fuel
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {COMPETITOR_ROWS.map((row) => (
                  <tr key={row.capability} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-4 px-6 text-sm font-medium text-alabaster-100">
                      {row.capability}
                    </td>
                    <td className="py-4 px-4 text-center">
                      <CellBadge value={row.mop} />
                    </td>
                    <td className="py-4 px-4 text-center">
                      <CellBadge value={row.mayday} />
                    </td>
                    <td className="py-4 px-4 text-center">
                      <CellBadge value={row.helpoo} />
                    </td>
                    <td className="py-4 px-4 text-center">
                      <CellBadge value={row.ma3ak} />
                    </td>
                    <td className="py-4 px-4 text-center">
                      <CellBadge value={row.leader} />
                    </td>
                    <td className="py-4 px-6 text-center bg-sage-400/[0.07] border-l border-sage-400/20">
                      <CellBadge value={row.smartFuel} highlight />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="px-6 py-4 bg-obsidian-950/60 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-4 text-[11px] font-mono text-alabaster-300/60">
            <div className="flex flex-wrap items-center gap-5">
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-sage-400" /> Documented in public listing
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Minus className="w-3.5 h-3.5" /> Not found in reviewed listing
              </span>
              <span className="inline-flex items-center gap-1.5">
                <HelpCircle className="w-3.5 h-3.5 text-amberfuel-300" /> Not verified publicly
              </span>
            </div>
            <span>CAFU (UAE) studied separately as a regional mobile-fueling reference.</span>
          </div>
        </div>
      </div>
    </section>
  );
};
