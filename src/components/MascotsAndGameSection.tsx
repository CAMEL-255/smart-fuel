import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Car, CheckCircle2, Fuel, Gauge, Navigation, RotateCcw, ShieldAlert, Sparkles } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { TiltCard3D } from './TiltCard3D';

interface VehicleOption {
  id: string;
  name: string;
  fuel: string;
  tankLiters: number;
  consumptionPer100: number;
  gaugePercent: number;
}

const VEHICLES: VehicleOption[] = [
  { id: 'sedan', name: 'Compact City Sedan', fuel: 'Gasoline 92', tankLiters: 45, consumptionPer100: 7.2, gaugePercent: 14 },
  { id: 'suv', name: 'Family Crossover SUV', fuel: 'Gasoline 95', tankLiters: 55, consumptionPer100: 9.4, gaugePercent: 9 },
  { id: 'hybrid', name: 'Eco Hybrid Hatch', fuel: 'Gasoline 92', tankLiters: 42, consumptionPer100: 4.8, gaugePercent: 18 },
];

const STATIONS = [
  { id: 's1', name: 'ChillOut Ring Road', distanceKm: 6.5, stock: 'Confirmed Stock', queue: 'Low Wait (~3 min)', reachableBias: true },
  { id: 's2', name: 'Wataniya Highway North', distanceKm: 19.0, stock: 'Low Stock Warning', queue: 'Heavy Queue (~18 min)', reachableBias: false },
  { id: 's3', name: 'Mobile Fuel Delivery (Rover)', distanceKm: 0, stock: 'Station-Linked Dispatch', queue: 'Verified Provider Match', reachableBias: true, isDelivery: true },
];

export const MascotsAndGameSection: React.FC = () => {
  const [step, setStep] = useState(1);
  const [vehicle, setVehicle] = useState<VehicleOption>(VEHICLES[0]);
  const [chosenStation, setChosenStation] = useState<string | null>(null);

  const remainingLiters = (vehicle.tankLiters * vehicle.gaugePercent) / 100;
  const estimatedRangeKm = Math.round((remainingLiters / vehicle.consumptionPer100) * 100);

  const resetGame = () => {
    setStep(1);
    setChosenStation(null);
  };

  const evaluateDecision = () => {
    const pick = STATIONS.find((s) => s.id === chosenStation);
    if (!pick) return { title: '', verdict: '', tone: 'sage' as const };
    if (pick.isDelivery) {
      return {
        title: 'Smart Safety-First Call!',
        verdict:
          estimatedRangeKm < 55
            ? `With ~${estimatedRangeKm} km estimated range, summoning station-linked Fuel Delivery avoids running dry on the highway.`
            : `Even though ~${estimatedRangeKm} km could reach a nearby station, Fuel Delivery guarantees zero risk when you prefer not to detour.`,
        tone: 'sage' as const,
      };
    }
    if (pick.id === 's1') {
      return {
        title: 'Optimal Station Choice!',
        verdict: `${pick.name} (${pick.distanceKm} km) is comfortably inside your ~${estimatedRangeKm} km estimated range with confirmed ${vehicle.fuel} stock and low congestion.`,
        tone: 'sage' as const,
      };
    }
    return {
      title: 'High-Risk Detour Detected!',
      verdict: `${pick.name} is ${pick.distanceKm} km away with heavy queues and low-stock warning — risking fuel depletion while waiting in line. Smart Fuel recommends ChillOut (6.5 km) or Mobile Delivery.`,
      tone: 'amber' as const,
    };
  };

  const result = evaluateDecision();

  return (
    <section
      id="fuel-quest"
      className="relative py-28 sm:py-36 bg-obsidian-950 overflow-hidden border-t border-white/[0.06]"
    >
      <div className="pointer-events-none absolute top-20 left-1/4 h-[460px] w-[460px] rounded-full bg-amberfuel-500/10 blur-[140px]" />
      <div className="pointer-events-none absolute bottom-10 right-1/4 h-[460px] w-[460px] rounded-full bg-sage-500/10 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        {/* Part 1: Brand Identity & Mascots Stage */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.26em] text-sage-400 mb-4">
            <span className="h-[1px] w-8 bg-sage-400/60" />
            06 · Identity, Mascots & Fuel Quest
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-alabaster-50 leading-[1.08]">
            Meet <span className="text-amberfuel-300">Fuelly</span> &{' '}
            <span className="text-sage-300">Rover</span> — your road companions.
          </h2>
          <p className="mt-4 text-base text-alabaster-200/75 leading-relaxed">
            One iconic mark uniting a fuel droplet, a location-pin core, and road-lane markings —
            brought to life by two friendly characters who guide drivers calmly from discovery to rescue.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-24">
          {/* Logo Anatomy Card */}
          <TiltCard3D
            glowColor="rgba(156, 193, 126, 0.22)"
            className="glass-dark rounded-3xl p-8 flex flex-col items-center justify-between text-center border border-white/10"
          >
            <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-sage-400">
              BRAND MARK ANATOMY
            </div>
            <div className="my-8 scale-150">
              <BrandLogo showWordmark={false} />
            </div>
            <div>
              <h3 className="font-display text-xl font-bold text-alabaster-50">
                Smart Fuel Network
              </h3>
              <p className="mt-2 text-xs text-alabaster-200/75 leading-relaxed">
                Combines a <strong className="text-white">fuel droplet</strong>, a{' '}
                <strong className="text-sage-300">location-pin cue</strong>, and{' '}
                <strong className="text-white">road-lane markings</strong> into one unmistakable symbol.
              </p>
            </div>
          </TiltCard3D>

          {/* Fuelly Mascot Card */}
          <TiltCard3D
            glowColor="rgba(230, 164, 69, 0.28)"
            className="glass-dark rounded-3xl p-8 flex flex-col items-center justify-between text-center border border-amberfuel-400/20"
          >
            <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-amberfuel-400">
              FUEL & STATION GUIDE
            </div>
            <div className="relative my-4 h-56 flex items-center justify-center">
              <div className="absolute h-40 w-40 rounded-full bg-amberfuel-400/20 blur-3xl" />
              <img
                src="/assets/mascots/fuelly.png"
                alt="Fuelly Mascot"
                className="relative z-10 h-52 w-auto object-contain animate-float-slow drop-shadow-[0_18px_28px_rgba(0,0,0,0.5)]"
              />
            </div>
            <div>
              <h3 className="font-display text-2xl font-bold text-amberfuel-300">Fuelly</h3>
              <p className="mt-2 text-xs sm:text-sm text-alabaster-200/75 leading-relaxed">
                Fuel and station guidance; supports Smart Fuel Checks, remaining range awareness,
                and station discovery.
              </p>
            </div>
          </TiltCard3D>

          {/* Rover Mascot Card */}
          <TiltCard3D
            glowColor="rgba(156, 193, 126, 0.28)"
            className="glass-dark rounded-3xl p-8 flex flex-col items-center justify-between text-center border border-sage-400/20"
          >
            <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-sage-400">
              ROADSIDE SUPPORT COMPANION
            </div>
            <div className="relative my-4 h-56 flex items-center justify-center overflow-hidden px-2">
              <div className="absolute h-40 w-40 rounded-full bg-sage-400/20 blur-3xl" />
              <img
                src="/assets/mascots/rover.png"
                alt="Rover Mascot"
                className="relative z-10 h-52 w-auto object-contain animate-float-delayed drop-shadow-[0_18px_28px_rgba(0,0,0,0.5)]"
              />
            </div>
            <div>
              <h3 className="font-display text-2xl font-bold text-sage-300">Rover</h3>
              <p className="mt-2 text-xs sm:text-sm text-alabaster-200/75 leading-relaxed">
                Roadside support companion; calmly guides drivers through provider matching,
                dispatches, and emergency assistance.
              </p>
            </div>
          </TiltCard3D>
        </div>

        {/* Part 2: Playable Fuel Quest Interactive 5-Step Mini-Experience */}
        <div className="rounded-[2rem] glass-dark border border-sage-400/25 p-6 sm:p-10 sage-glow">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.24em] text-amberfuel-400">
                <Sparkles className="w-3.5 h-3.5" />
                INTERACTIVE MINI-DEMO · EDUCATIONAL CONCEPT
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-alabaster-50 mt-1">
                Fuel Quest: The Smart Drive Challenge
              </h3>
            </div>

            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((n) => (
                <div
                  key={n}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    n === step
                      ? 'w-9 bg-sage-400'
                      : n < step
                      ? 'w-4 bg-sage-500/60'
                      : 'w-4 bg-white/10'
                  }`}
                />
              ))}
              <button
                type="button"
                onClick={resetGame}
                className="ml-3 inline-flex items-center gap-1.5 rounded-full bg-white/[0.06] hover:bg-white/15 px-3 py-1.5 text-xs text-alabaster-200 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            </div>
          </div>

          <div className="mt-8 min-h-[260px]">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                >
                  <div className="font-mono text-xs uppercase tracking-[0.2em] text-sage-400 mb-2">
                    STEP 01 · CHOOSE VEHICLE
                  </div>
                  <p className="text-sm text-alabaster-200/80 mb-5">
                    Select a vehicle profile so Smart Fuel can load tank capacity & fuel consumption specs:
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {VEHICLES.map((v) => (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => {
                          setVehicle(v);
                          setStep(2);
                        }}
                        className="text-left rounded-2xl bg-obsidian-900/90 border border-white/10 hover:border-sage-400 p-5 transition-all hover:-translate-y-1"
                      >
                        <Car className="w-6 h-6 text-sage-400 mb-3" />
                        <div className="font-display text-lg font-semibold text-alabaster-50">
                          {v.name}
                        </div>
                        <div className="mt-2 font-mono text-xs text-alabaster-300/70 space-y-1">
                          <div>Fuel: {v.fuel}</div>
                          <div>Tank: {v.tankLiters}L · {v.consumptionPer100}L/100km</div>
                        </div>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  className="flex flex-col md:flex-row items-center justify-between gap-8"
                >
                  <div className="max-w-lg">
                    <div className="font-mono text-xs uppercase tracking-[0.2em] text-amberfuel-400 mb-2">
                      STEP 02 · READ THE RANGE
                    </div>
                    <h4 className="font-display text-2xl font-bold text-alabaster-50">
                      Fuel Gauge Scan Complete
                    </h4>
                    <p className="mt-2 text-sm text-alabaster-200/80 leading-relaxed">
                      Your <strong className="text-white">{vehicle.name}</strong> is at{' '}
                      <strong className="text-amberfuel-300">{vehicle.gaugePercent}% fuel</strong>{' '}
                      (~{remainingLiters.toFixed(1)}L remaining). Estimated driving range is{' '}
                      <strong className="text-sage-300">~{estimatedRangeKm} km</strong>{' '}
                      (estimate only — traffic & AC affect real consumption).
                    </p>
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="mt-6 inline-flex items-center gap-2 rounded-full bg-sage-400 px-6 py-3 text-xs font-semibold text-obsidian-950 hover:bg-sage-300 transition-colors"
                    >
                      Compare Nearby Stations
                      <Navigation className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="rounded-3xl bg-obsidian-900 border border-amberfuel-400/30 p-7 text-center min-w-[230px]">
                    <Gauge className="w-8 h-8 text-amberfuel-400 mx-auto mb-2" />
                    <div className="font-display text-5xl font-bold text-alabaster-50">
                      ~{estimatedRangeKm}
                      <span className="text-lg font-mono text-sage-400 ml-1">km</span>
                    </div>
                    <div className="font-mono text-[10px] uppercase tracking-widest text-alabaster-300/60 mt-1">
                      ESTIMATED RANGE · {vehicle.fuel}
                    </div>
                  </div>
                </motion.div>
              )}

              {(step === 3 || step === 4) && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                >
                  <div className="font-mono text-xs uppercase tracking-[0.2em] text-sky-400 mb-2">
                    STEP 03 & 04 · COMPARE STATIONS & MAKE THE MOVE
                  </div>
                  <p className="text-sm text-alabaster-200/80 mb-5">
                    Estimated range: <strong className="text-sage-300">~{estimatedRangeKm} km</strong>. Choose your action based on distance, stock, and congestion:
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {STATIONS.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => {
                          setChosenStation(s.id);
                          setStep(5);
                        }}
                        className="text-left rounded-2xl bg-obsidian-900/90 border border-white/10 hover:border-sage-400 p-5 transition-all hover:-translate-y-1 flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-3">
                            <Fuel className="w-5 h-5 text-sage-400" />
                            <span className="font-mono text-[11px] text-amberfuel-300">
                              {s.isDelivery ? 'To Your Location' : `${s.distanceKm} km away`}
                            </span>
                          </div>
                          <div className="font-display text-lg font-semibold text-alabaster-50">
                            {s.name}
                          </div>
                        </div>
                        <div className="mt-4 pt-3 border-t border-white/[0.07] font-mono text-[11px] text-alabaster-300/75 space-y-1">
                          <div>• {s.stock}</div>
                          <div>• {s.queue}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {step === 5 && (
                <motion.div
                  key="step5"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  className={`rounded-2xl p-6 sm:p-8 border ${
                    result.tone === 'sage'
                      ? 'bg-sage-400/10 border-sage-400/35'
                      : 'bg-amberfuel-400/10 border-amberfuel-400/35'
                  }`}
                >
                  <div className="flex items-center gap-3 mb-3">
                    {result.tone === 'sage' ? (
                      <CheckCircle2 className="w-6 h-6 text-sage-400" />
                    ) : (
                      <ShieldAlert className="w-6 h-6 text-amberfuel-400" />
                    )}
                    <span className="font-mono text-xs uppercase tracking-[0.22em] text-alabaster-200">
                      STEP 05 · LEARN THE RESULT
                    </span>
                  </div>
                  <h4 className="font-display text-2xl font-bold text-alabaster-50">
                    {result.title}
                  </h4>
                  <p className="mt-2 text-sm sm:text-base text-alabaster-100/90 leading-relaxed max-w-2xl">
                    {result.verdict}
                  </p>
                  <button
                    type="button"
                    onClick={resetGame}
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-alabaster-50 px-6 py-2.5 text-xs font-semibold text-obsidian-950 hover:bg-sage-300 transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Play Another Scenario
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
