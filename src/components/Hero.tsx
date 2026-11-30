import { motion } from 'motion/react';
import { sectionVariants } from './sectionVariants';

interface HeroProps {
  publicReposCount: number;
}

export function Hero({ publicReposCount }: HeroProps) {
  return (
    <motion.section className="w-full border-b-4 border-primary px-4 lg:px-8 py-12 lg:py-20 bg-background relative overflow-hidden" variants={sectionVariants} initial="hidden" animate="visible" exit="exit">
      <div className="absolute right-0 top-0 bottom-0 w-1/3 pointer-events-none opacity-5 font-headline font-black text-[22vw] leading-none select-none text-primary flex items-center justify-end overflow-hidden pr-4">
        SKM
      </div>
      <div className="max-w-7xl mx-auto flex flex-col gap-10 relative z-10">
        <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-xs sm:text-sm text-on-surface uppercase border-b-2 border-primary pb-3 font-semibold">
          <div className="flex flex-wrap items-center gap-3">
            <span className="bg-primary text-background px-2.5 py-1 font-bold hover:bg-primary-fixed hover:text-white transition-colors cursor-default">
              B.TECH ECE
            </span>
            <span className="bg-primary text-background px-2.5 py-1 font-bold hover:bg-primary-fixed hover:text-white transition-colors cursor-default">
              SIH 2026 (PS #26073)
            </span>
            <span className="text-on-surface font-bold tracking-wider">
              PURNEA COLLEGE OF ENGINEERING // BEU, BIHAR
            </span>
          </div>
          <div className="flex items-center gap-2 font-bold tracking-wider text-primary">
            <span className="hover:text-secondary transition-colors cursor-default">ZERO RUNTIME BLOAT</span>
            <span>//</span>
            <span className="hover:text-secondary transition-colors cursor-default">DETERMINISTIC COMPILATION</span>
          </div>
        </div>

        <div className="space-y-5">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-surface-container-high border-2 border-primary shadow-[3px_3px_0px_#0B0F17]">
            <span className="w-2.5 h-2.5 bg-secondary inline-block animate-pulse" />
            <span className="font-mono text-xs sm:text-sm uppercase tracking-wider text-primary font-black">
              Shivam Kumar Mehta // Systems Engineering &amp; AI Architect
            </span>
          </div>
          <h1 className="font-headline font-black text-5xl sm:text-6xl lg:text-7xl xl:text-8xl tracking-tighter uppercase leading-[0.9] text-primary">
            Systems at the <br />
            <span className="bg-primary text-background px-3 py-1 inline-block my-1 border-2 border-primary hover:bg-primary-fixed hover:text-white transition-colors cursor-default">
              Threshold
            </span>{' '}
            of <br />
            Silicon &amp; Intelligence.
          </h1>
          <p className="max-w-3xl font-body text-lg sm:text-xl lg:text-2xl text-on-surface font-medium leading-relaxed pt-2">
            I build high-integrity systems where real-world hardware meets determinism — from live meteorological
            sensor pipelines on the{' '}
            <span className="font-bold underline decoration-2 decoration-primary hover:bg-primary-fixed hover:text-white transition-colors">
              Ministry of Earth Sciences (IMD)
            </span>{' '}
            AWS network, to privacy-native Windows runtimes executing in under{' '}
            <span className="font-mono font-bold px-2 py-0.5 bg-primary-fixed text-white border border-primary shadow-[2px_2px_0px_#0B0F17] inline-block">
              &lt; 60 MB OF RAM
            </span>
            .
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <a
            className="brutal-btn-tactile px-6 py-3.5 bg-primary text-background font-headline font-bold text-sm uppercase tracking-wider border-2 border-primary shadow-[4px_4px_0px_#1D4ED8] hover:bg-primary-fixed hover:text-white flex items-center gap-2"
            href="#flagship"
          >
            <span>Inspect Flagships</span>
            <span className="material-symbols-outlined text-base">arrow_downward</span>
          </a>
          <a
            className="brutal-btn-tactile px-6 py-3.5 bg-surface-container-lowest text-primary font-headline font-bold text-sm uppercase tracking-wider border-2 border-primary shadow-[4px_4px_0px_#0B0F17] hover:bg-surface-container-high flex items-center gap-2"
            href="#matrix"
          >
            <span>Verification Matrix</span>
            <span className="material-symbols-outlined text-base">fact_check</span>
          </a>
          <a
            className="brutal-btn-yellow brutal-btn-tactile px-6 py-3.5 bg-primary-fixed text-on-primary-fixed font-headline font-bold text-sm uppercase tracking-wider border-2 border-primary shadow-[4px_4px_0px_#0B0F17] hover:bg-primary hover:text-background flex items-center gap-2"
            href="#dispatch"
          >
            <span>Direct Dispatch</span>
            <span className="material-symbols-outlined text-base">terminal</span>
          </a>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 pt-6">
          <div className="brutal-card-tactile bg-surface-container-lowest border-2 border-primary p-5 shadow-[4px_4px_0px_#0B0F17] flex flex-col justify-between">
            <div className="font-mono text-xs text-on-surface uppercase flex justify-between items-center mb-3 font-bold">
              <span>QC Verification</span>
              <span className="w-2.5 h-2.5 bg-primary inline-block" />
            </div>
            <div className="font-headline font-black text-3xl xl:text-4xl text-primary">223 / 223</div>
            <div className="font-mono text-xs text-on-surface mt-2 border-t border-primary/20 pt-2 font-bold">
              MetShield-AI Vitest Suite • WMO-No. 8 QC Engine
            </div>
          </div>

          <div className="brutal-card-tactile bg-surface-container-lowest border-2 border-primary p-5 shadow-[4px_4px_0px_#0B0F17] flex flex-col justify-between">
            <div className="font-mono text-xs text-on-surface uppercase flex justify-between items-center mb-3 font-bold">
              <span>RAM Footprint</span>
              <span className="w-2.5 h-2.5 bg-primary-fixed inline-block border border-primary" />
            </div>
            <div className="font-headline font-black text-3xl xl:text-4xl text-primary flex items-baseline gap-1">
              <span>&lt; 60 MB</span>
            </div>
            <div className="font-mono text-xs text-on-surface mt-2 border-t border-primary/20 pt-2 font-bold">
              Black Browser v9.1.0 • ~460 KB C# (.NET 4.8) + WebView2
            </div>
          </div>

          <div className="brutal-card-tactile bg-surface-container-lowest border-2 border-primary p-5 shadow-[4px_4px_0px_#0B0F17] flex flex-col justify-between">
            <div className="font-mono text-xs text-on-surface uppercase flex justify-between items-center mb-3 font-bold">
              <span>PQ Cryptography</span>
              <span className="w-2.5 h-2.5 bg-secondary inline-block" />
            </div>
            <div className="font-headline font-black text-3xl xl:text-4xl text-primary">ML-KEM-768</div>
            <div className="font-mono text-xs text-on-surface mt-2 border-t border-primary/20 pt-2 font-bold">
              AES-256-GCM Hybrid • Quantum Drone GCS
            </div>
          </div>

          <div className="brutal-card-tactile bg-primary text-background border-2 border-primary p-5 shadow-[4px_4px_0px_#1D4ED8] flex flex-col justify-between">
            <div className="font-mono text-xs text-surface-container-high uppercase flex justify-between items-center mb-3 font-bold">
              <span>Public GitHub Repos</span>
              <span className="w-2.5 h-2.5 bg-primary-fixed animate-ping" />
            </div>
            <div className="font-headline font-black text-3xl xl:text-4xl text-blue-300 flex items-center justify-between">
              <span id="hero-public-repos">{publicReposCount} REPOS</span>
              <span className="font-mono text-xs px-2 py-0.5 bg-background text-primary font-bold border border-primary-fixed">
                ACTIVE
              </span>
            </div>
            <div className="font-mono text-xs text-background mt-2 border-t border-primary-fixed/40 pt-2 font-bold">
              github.com/shivamkumarmehta64-sketch
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
