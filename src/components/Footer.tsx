import { motion } from 'motion/react';
import { ProjectCategory } from '../data/projects';
import { sectionVariants } from './sectionVariants';

export function Footer({ onFilterChange }: { onFilterChange: (cat: ProjectCategory) => void }) {
  return (
    <motion.footer
      className="w-full bg-surface-container border-t-4 border-primary text-on-surface font-body"
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
    >
      <div className="w-full px-4 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 border-b-2 border-primary">
        <div className="lg:col-span-4 flex flex-col justify-between border-b md:border-b-0 md:border-r border-primary/30 pr-0 md:pr-8 pb-8 md:pb-0">
          <div className="space-y-4">
            <div className="inline-block bg-primary text-background font-mono text-xs px-2.5 py-1 font-bold shadow-[2px_2px_0px_#1D4ED8] uppercase tracking-wider">
              Architectural Codex // Shivam Kumar Mehta
            </div>
            <h2 className="font-headline text-3xl lg:text-4xl font-bold tracking-tight uppercase leading-none">
              Form Follows Function. Determinism Follows Logic.
            </h2>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              Low-level systems architecture, high-throughput signal engineering, and edge-native AI diagnostics.
              Engineered with radical clarity and mechanical sympathy.
            </p>
          </div>
          <div className="mt-8 pt-4 border-t border-primary/20">
            <div className="font-mono text-xs text-on-surface-variant">
              PURNEA COLLEGE OF ENGINEERING // BEU, BIHAR
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 grid grid-cols-2 gap-6 pl-0 lg:pl-4">
          <div className="space-y-3">
            <div className="font-headline font-bold text-xs uppercase tracking-widest text-primary border-b-2 border-primary pb-1">
              Engineering Sectors
            </div>
            <ul className="space-y-2 text-xs font-mono uppercase tracking-wider">
              <li>
                <a
                  href="#flagship"
                  onClick={() => onFilterChange('desktop')}
                  className="hover:text-primary transition-colors hover:translate-x-1 duration-100 inline-block"
                >
                  &gt; Systems Kernel &amp; Win32
                </a>
              </li>
              <li>
                <a
                  href="#viewport-section"
                  className="hover:text-primary transition-colors hover:translate-x-1 duration-100 inline-block"
                >
                  &gt; 3D Core &amp; Telemetry
                </a>
              </li>
              <li>
                <a
                  href="#flagship"
                  onClick={() => onFilterChange('security')}
                  className="hover:text-primary transition-colors hover:translate-x-1 duration-100 inline-block"
                >
                  &gt; Post-Quantum UAV C2
                </a>
              </li>
              <li>
                <a
                  href="#flagship"
                  onClick={() => onFilterChange('security')}
                  className="hover:text-primary transition-colors hover:translate-x-1 duration-100 inline-block"
                >
                  &gt; APK Digital Forensics
                </a>
              </li>
              <li>
                <a
                  href="#matrix"
                  className="hover:text-primary transition-colors hover:translate-x-1 duration-100 inline-block"
                >
                  &gt; Verification Matrix
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <div className="font-headline font-bold text-xs uppercase tracking-widest text-primary border-b-2 border-primary pb-1">
              Operational Specs
            </div>
            <ul className="space-y-2 text-xs font-mono uppercase tracking-wider">
              <li>
                <a
                  href="https://aws2026-nu.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors hover:translate-x-1 duration-100 inline-block"
                >
                  &gt; MetShield-AI Portal
                </a>
              </li>
              <li>
                <a
                  href="#viewport-section"
                  className="hover:text-primary transition-colors hover:translate-x-1 duration-100 inline-block"
                >
                  &gt; R3F 3D Telemetry Bench
                </a>
              </li>
              <li>
                <a
                  href="#flagship"
                  onClick={() => onFilterChange('desktop')}
                  className="hover:text-primary transition-colors hover:translate-x-1 duration-100 inline-block"
                >
                  &gt; Rust / Tauri Toolchains
                </a>
              </li>
              <li>
                <a
                  href="https://quantum-drone-gcs.pages.dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors hover:translate-x-1 duration-100 inline-block"
                >
                  &gt; ML-KEM-768 GCS
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="brutal-card-tactile lg:col-span-3 flex flex-col justify-between bg-surface-container-high p-6 border-2 border-primary shadow-[6px_6px_0px_#0B0F17]">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="radar-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-secondary" />
              </span>
              <span className="font-mono font-bold text-xs tracking-widest uppercase">R3F Kernel Active</span>
            </div>
            <p className="font-mono text-[11px] leading-tight text-on-surface-variant">
              ENGINE: REACT 19 + R3F
              <br />
              PALETTE: 3-COLOR ARCHITECTURAL
              <br />
              STATUS: PRODUCTION READY
            </p>
          </div>
          <a
            className="brutal-btn-tactile mt-6 w-full text-center py-2.5 bg-primary text-background font-headline font-bold text-xs uppercase tracking-wider hover:bg-primary-container hover:text-white border-2 border-primary shadow-[3px_3px_0px_#0B0F17] transition-colors"
            href="#dispatch"
          >
            Initiate Dispatch →
          </a>
        </div>
      </div>

      <div className="w-full px-4 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-on-surface-variant gap-4">
        <div>© 2026 SHIVAM KUMAR MEHTA. ALL RIGHTS RESERVED.</div>
        <div className="flex items-center gap-6 uppercase">
          <span>STACK: VITE + REACT + R3F</span>
          <span>VER: 5.0.0</span>
        </div>
      </div>
    </motion.footer>
  );
}
