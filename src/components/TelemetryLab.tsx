import { useState } from 'react';
import { motion } from 'motion/react';
import { sectionVariants } from './sectionVariants';
import { LOG_CYCLES } from '../data/projects';
import { SystemsCore3D, ViewportMode } from './SystemsCore3D';

const MODE_LABELS: Record<ViewportMode, { title: string; dot: string; text: string }> = {
  constellation: {
    title: 'Constellation',
    dot: 'bg-secondary',
    text: 'PLOT // R3F_3D_SYSTEMS_CORE // IMD_AWS_20_NODE_MESH'
  },
  sensor: {
    title: 'Sensor Topology',
    dot: 'bg-primary-fixed',
    text: 'PLOT // R3F_3D_CORE // WMO-NO_8_SENSOR_TOPOLOGY'
  },
  quantum: {
    title: 'Quantum Mesh',
    dot: 'bg-primary',
    text: 'PLOT // R3F_3D_CORE // ML-KEM-768_LATTICE_ENTROPY'
  },
  wireframe: {
    title: 'Wireframe',
    dot: 'bg-secondary',
    text: 'PLOT // R3F_3D_CORE // GEODESIC_WIREFRAME_SHELL'
  }
};

export function TelemetryLab() {
  const [mode, setMode] = useState<ViewportMode>('constellation');
  const [logIdx, setLogIdx] = useState(0);
  const [hudStats, setHudStats] = useState({
    frame: '0.35ms',
    fps: '59.9',
    jitter: '< 0.118 ms',
    baro: '1013.25 hPa',
    deltaQ: '±0.0020%',
    hex: '0x0AD86B0E',
    cyc: '681089'
  });

  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const cycleFeed = () => {
    setLogIdx((prev) => (prev + 1) % LOG_CYCLES.length);
    setHudStats({
      frame: (0.31 + Math.random() * 0.12).toFixed(2) + 'ms',
      fps: (59.7 + Math.random() * 0.6).toFixed(1),
      jitter: `< ${(0.102 + Math.random() * 0.035).toFixed(3)} ms`,
      baro: `${(1012.8 + Math.random() * 0.9).toFixed(2)} hPa`,
      deltaQ: `±${(0.001 + Math.random() * 0.003).toFixed(4)}%`,
      hex: '0x' + Math.floor(Math.random() * 0xfffffff).toString(16).toUpperCase().padStart(8, '0'),
      cyc: String(Math.floor(Math.random() * 999999)).padStart(6, '0')
    });
  };

  const activeLogs = LOG_CYCLES[logIdx];
  const modeInfo = MODE_LABELS[mode];

  return (
    <motion.section
      className="w-full bg-surface-container-low border-b-4 border-primary px-4 lg:px-8 py-12 scroll-mt-36"
      id="viewport-section"
      variants={sectionVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b-2 border-primary pb-4">
          <div>
            <span className="font-mono text-xs font-bold text-secondary uppercase tracking-widest">
              // VIEWPORT 01 • REACT THREE FIBER WEBGL + TELEMETRY BENCH
            </span>
            <h2 className="font-headline font-black text-3xl lg:text-4xl tracking-tight uppercase text-primary">
              3D Systems Core &amp; MetShield-AI Simulator
            </h2>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-2.5 py-1 bg-surface-container-lowest border-2 border-primary font-mono text-xs font-bold uppercase shadow-[2px_2px_0px_#0B0F17]">
              Frame: <span className="text-primary font-black font-mono">{hudStats.frame}</span>
            </span>
            <span className="px-2.5 py-1 bg-surface-container-lowest border-2 border-primary font-mono text-xs font-bold uppercase shadow-[2px_2px_0px_#0B0F17]">
              FPS: <span className="text-primary font-black font-mono">{hudStats.fps}</span>
            </span>
            <span className="px-2.5 py-1 bg-primary-fixed text-white border-2 border-primary font-mono text-xs font-bold uppercase flex items-center gap-1 shadow-[2px_2px_0px_#0B0F17]">
              <span className="material-symbols-outlined text-[14px]">verified</span>
              R3F WEBGL • WMO-No. 8
            </span>
          </div>
        </div>

        <div className="bg-surface-container-lowest border-4 border-primary shadow-[8px_8px_0px_#0B0F17] flex flex-col">
          <div className="bg-surface-container border-b-2 border-primary p-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-primary">
                Projection:
              </span>
              <div className="inline-flex flex-wrap border-2 border-primary bg-background shadow-[2px_2px_0px_#0B0F17]">
                {(Object.keys(MODE_LABELS) as ViewportMode[]).map((key) => {
                  const selected = mode === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      id={`btn-mode-${key}`}
                      onClick={() => setMode(key)}
                      className={
                        selected
                          ? 'px-3 py-1 font-mono text-xs font-bold uppercase bg-primary text-blue-300 border-r border-primary transition-colors cursor-pointer shadow-[inset_0_2px_4px_rgba(0,0,0,0.4)]'
                          : 'px-3 py-1 font-mono text-xs font-bold uppercase bg-transparent text-primary hover:bg-primary-fixed hover:text-white transition-colors border-r border-primary cursor-pointer'
                      }
                    >
                      {MODE_LABELS[key].title}
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="flex items-center gap-3 font-mono text-xs flex-wrap">
              <span className="flex items-center gap-1.5 px-2 py-0.5 bg-surface-container-low border border-primary font-bold">
                <span className="w-2.5 h-2.5 bg-secondary inline-block" />
                Drag 3D Core to Orbit
              </span>
              <button
                type="button"
                onClick={cycleFeed}
                className="brutal-btn-tactile px-3 py-1 bg-primary text-background font-mono text-[11px] uppercase font-bold hover:bg-primary-fixed hover:text-white border border-primary shadow-[2px_2px_0px_#0B0F17] transition-colors cursor-pointer"
              >
                [Cycle Feed ⟳]
              </button>
            </div>
          </div>

          <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 bg-surface-container-lowest">
            {/* Left: React Three Fiber 3D WebGL Canvas */}
            <div className="lg:col-span-8 border-2 border-primary bg-background p-4 relative min-h-[360px] flex flex-col justify-between shadow-[4px_4px_0px_#0B0F17]">
              <div className="flex justify-between items-center text-xs font-mono text-on-surface-variant border-b border-primary/20 pb-2">
                <span className="font-bold text-primary uppercase flex items-center gap-1.5" id="viewport-label">
                  <span className={`w-2 h-2 rounded-full ${modeInfo.dot} animate-ping`} />
                  {modeInfo.text}
                </span>
                <span className="bg-surface-container-high px-2 py-0.5 border border-primary/40 font-mono text-[10px]">
                  ENGINE: @REACT-THREE/FIBER
                </span>
              </div>

              <div className="w-full h-64 sm:h-72 my-2 relative will-change-[transform,opacity]">
                <SystemsCore3D mode={mode} reducedMotion={reducedMotion} />
                <div className="liquid-glass-clear absolute bottom-2 left-2 px-3 py-1.5 rounded-full font-mono text-[10px] font-bold uppercase text-primary pointer-events-none flex items-center gap-1.5 shadow-[0_2px_8px_rgba(0,0,0,0.06)]">
                  <span className="w-2 h-2 rounded-full bg-primary-fixed inline-block" />
                  <span>LIQUID GLASS HUD • DRAG 3D CORE</span>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-[10px] uppercase text-on-surface-variant pt-2 border-t border-primary/20">
                <div>STATION: 20/20 SIM</div>
                <div>BARO: {hudStats.baro}</div>
                <div>HUM: 58.4% RH</div>
                <div className="sm:text-right text-primary font-bold">DELTA_Q: {hudStats.deltaQ}</div>
              </div>
            </div>

            {/* Right: Hardware & Pipeline Feed */}
            <div className="lg:col-span-4 flex flex-col justify-between space-y-4">
              <div className="border-2 border-primary p-4 bg-surface-container shadow-[4px_4px_0px_#0B0F17]">
                <div className="flex items-center justify-between border-b border-primary pb-2 mb-3">
                  <span className="font-headline font-bold text-xs uppercase text-primary">
                    MetShield-AI Pipeline Spec
                  </span>
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="radar-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-secondary" />
                  </span>
                </div>
                <ul className="font-mono text-xs space-y-2 text-on-surface">
                  <li className="flex justify-between border-b border-primary/10 pb-1">
                    <span className="text-on-surface-variant">Standard:</span>
                    <span className="font-bold">WMO-No. 8 (3-Tier QC)</span>
                  </li>
                  <li className="flex justify-between border-b border-primary/10 pb-1">
                    <span className="text-on-surface-variant">Sensor API:</span>
                    <span className="font-bold">Web PressureSensor</span>
                  </li>
                  <li className="flex justify-between border-b border-primary/10 pb-1">
                    <span className="text-on-surface-variant">Simulated Nodes:</span>
                    <span className="font-bold">20 AWS Stations</span>
                  </li>
                  <li className="flex justify-between border-b border-primary/10 pb-1">
                    <span className="text-on-surface-variant">Sim Frame Tick:</span>
                    <span className="font-bold text-secondary">{hudStats.jitter}</span>
                  </li>
                  <li className="flex justify-between">
                    <span className="text-on-surface-variant">Test Suite:</span>
                    <span className="font-bold text-primary">223 / 223 Vitest</span>
                  </li>
                </ul>
              </div>

              <div className="border-2 border-primary bg-primary text-background p-3 font-mono text-[11px] leading-tight space-y-1 shadow-[4px_4px_0px_#0B0F17] select-none">
                <div className="flex items-center justify-between text-blue-300 border-b border-background/20 pb-1 mb-1 font-bold">
                  <span>$ metshield-daemon --verify-all</span>
                  <span className="text-[9px] bg-background text-primary px-1.5 py-0.2">SIM</span>
                </div>
                <div className="text-surface-container-high" id="term-log-1">
                  {activeLogs[0]}
                </div>
                <div className="text-surface-container-high">{activeLogs[1]}</div>
                <div className="text-surface-container-high">{activeLogs[2]}</div>
                <div className="text-blue-300 font-bold flex items-center justify-between">
                  <span>{activeLogs[3]}</span>
                  <span className="animate-pulse">_</span>
                </div>
                <div className="pt-1.5 mt-1 border-t border-background/20 text-[10px] text-surface-dim flex justify-between font-mono">
                  <span>HEX: {hudStats.hex}</span>
                  <span>CYC: {hudStats.cyc}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
