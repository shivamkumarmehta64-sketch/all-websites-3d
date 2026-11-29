import { motion } from 'motion/react';
import { MATRIX_ROWS } from '../data/projects';
import { sectionVariants } from './sectionVariants';

export function MatrixSection() {
  return (
    <motion.section
      className="w-full px-4 lg:px-8 py-16 bg-surface-container-low border-b-4 border-primary scroll-mt-36"
      id="matrix"
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
    >
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b-2 border-primary pb-4">
          <div>
            <span className="font-mono text-xs font-bold text-secondary uppercase tracking-widest">
              // RIGOROUS AUDIT MATRIX
            </span>
            <h2 className="font-headline font-black text-3xl lg:text-5xl uppercase tracking-tight text-primary">
              Engineering Verification &amp; Toolchain
            </h2>
          </div>
          <div className="font-mono text-xs font-bold uppercase bg-primary text-background px-3 py-1 self-start md:self-auto shadow-[3px_3px_0px_#1D4ED8]">
            ZERO COMMODITY GLUE • STRICT MEMORY BOUNDS
          </div>
        </div>

        <div className="border-4 border-primary shadow-[8px_8px_0px_#0B0F17] bg-surface-container-lowest overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[720px]">
            <thead>
              <tr className="bg-primary text-background font-mono text-xs sm:text-sm uppercase tracking-wider border-b-2 border-primary">
                <th className="p-4 border-r border-background/20 font-black">Operational Domain</th>
                <th className="p-4 border-r border-background/20 font-black">Core Toolchains &amp; Hardware</th>
                <th className="p-4 border-r border-background/20 font-black">Verification / Standard</th>
                <th className="p-4 font-black">Deterministic Metric</th>
              </tr>
            </thead>
            <tbody className="font-mono text-xs sm:text-sm divide-y-2 divide-primary">
              {MATRIX_ROWS.map((row) => (
                <tr key={row.domain} className="hover:bg-primary-fixed/15 transition-colors group cursor-default">
                  <td className="p-4 font-black border-r-2 border-primary bg-surface-container group-hover:bg-primary-fixed group-hover:text-white transition-colors">
                    {row.domain}
                  </td>
                  <td className="p-4 border-r-2 border-primary text-on-surface font-semibold">{row.toolchain}</td>
                  <td className="p-4 border-r-2 border-primary text-on-surface font-semibold">{row.standard}</td>
                  <td className={`p-4 font-black ${row.highlight ? 'text-secondary' : 'text-primary'}`}>
                    {row.metric}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.section>
  );
}
