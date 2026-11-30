import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Copy, Send } from 'lucide-react';
import { sectionVariants } from './sectionVariants';

const EMAIL_ADDRESS = 'shivamkumarmehta64@gmail.com';

export function DispatchSection({ publicReposCount }: { publicReposCount: number }) {
  const [sender, setSender] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('MetShield Telemetry');
  const [body, setBody] = useState('');
  const [feedback, setFeedback] = useState('');
  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFeedback('PAYLOAD PREPARED • ROUTING VIA LOCAL CLIENT [MAILTO OPENED]');
    const subject = encodeURIComponent(`[DISPATCH] ${topic} from ${sender}`);
    const mailBody = encodeURIComponent(
      `DISPATCHER: ${sender}\nEMAIL: ${email}\nTOPIC: ${topic}\n\nTRANSMISSION:\n${body}\n\n[SENT VIA R3F PORTFOLIO v5.0]`
    );
    window.setTimeout(() => {
      window.location.href = `mailto:${EMAIL_ADDRESS}?subject=${subject}&body=${mailBody}`;
      setSubmitting(false);
    }, 500);
  };

  const handleCopyEmail = () => {
    navigator.clipboard
      .writeText(EMAIL_ADDRESS)
      .then(() => {
        setCopied(true);
        setFeedback(`COPIED TO CLIPBOARD: ${EMAIL_ADDRESS.toUpperCase()}`);
        window.setTimeout(() => setCopied(false), 2000);
      })
      .catch(() => {});
  };

  return (
    <motion.section
      className="w-full px-4 lg:px-8 py-16 bg-background scroll-mt-36"
      id="dispatch"
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-block bg-secondary text-background font-mono text-xs px-2.5 py-1 font-bold uppercase tracking-widest shadow-[2px_2px_0px_#0B0F17]">
            COMMUNICATION DISPATCH PROTOCOL
          </div>
          <h2 className="font-headline font-black text-3xl sm:text-5xl uppercase tracking-tight text-primary leading-tight">
            Initiate Direct Link with the Engineer.
          </h2>
          <p className="font-body text-base text-on-surface leading-relaxed">
            Open for high-impact systems architecture, native application performance audits, hardware-adjacent AI
            pipelines, and critical infrastructure research.
          </p>

          <div className="border-2 border-primary bg-surface-container p-4 space-y-3 shadow-[6px_6px_0px_#0B0F17]">
            <div className="flex items-center justify-between border-b border-primary/30 pb-2">
              <span className="font-mono text-xs font-bold uppercase flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="radar-ping absolute inline-flex h-full w-full rounded-full bg-primary-fixed opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-fixed" />
                </span>
                Open to Engineering Roles &amp; Internships
              </span>
              <span className="font-mono text-xs text-on-surface-variant font-bold">B.TECH ECE</span>
            </div>
            <div className="grid grid-cols-3 gap-2 font-mono text-xs">
              <div>
                <div className="text-on-surface-variant text-[10px]">INSTITUTION</div>
                <div className="font-bold text-primary">PCE PURNEA</div>
              </div>
              <div>
                <div className="text-on-surface-variant text-[10px]">UNIVERSITY</div>
                <div className="font-bold text-primary">BEU, BIHAR</div>
              </div>
              <div>
                <div className="text-on-surface-variant text-[10px]">PUBLIC REPOS</div>
                <div className="font-bold text-secondary">{publicReposCount} GITHUB</div>
              </div>
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <a
              className="brutal-btn-tactile flex items-center justify-between p-3.5 border-2 border-primary bg-surface-container-lowest hover:bg-primary hover:text-background transition-colors font-mono text-xs font-bold uppercase shadow-[4px_4px_0px_#0B0F17] group"
              href="https://github.com/shivamkumarmehta64-sketch"
              rel="noopener noreferrer"
              target="_blank"
            >
              <span className="flex items-center gap-2">
                <span className="material-symbols-outlined text-base">code</span>
                github.com/shivamkumarmehta64-sketch
              </span>
              <span className="group-hover:translate-x-1.5 transition-transform font-headline text-sm">→</span>
            </a>
            <a
              className="brutal-btn-tactile flex items-center justify-between p-3.5 border-2 border-primary bg-surface-container-lowest hover:bg-primary hover:text-background transition-colors font-mono text-xs font-bold uppercase shadow-[4px_4px_0px_#0B0F17] group"
              href="https://www.linkedin.com/in/shivam-kumar-mehta"
              rel="noopener noreferrer"
              target="_blank"
            >
              <span className="flex items-center gap-2">
                <span className="material-symbols-outlined text-base">link</span>
                linkedin.com/in/shivam-kumar-mehta
              </span>
              <span className="group-hover:translate-x-1.5 transition-transform font-headline text-sm">→</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-6 bg-surface-container-lowest border-4 border-primary p-6 sm:p-8 shadow-[8px_8px_0px_#0B0F17]">
          <div className="border-b-2 border-primary pb-4 mb-6 flex justify-between items-center">
            <div>
              <h3 className="font-headline font-black text-2xl uppercase text-primary">SYS_DISPATCH CONSOLE</h3>
              <span className="font-mono text-[11px] text-on-surface-variant uppercase font-bold">
                TO: SHIVAMKUMARMEHTA64@GMAIL.COM
              </span>
            </div>
            <span className="px-2 py-1 bg-primary text-background font-mono text-[10px] font-bold uppercase shadow-[2px_2px_0px_#0B0F17]">
              STRICT VALIDATION
            </span>
          </div>

          <form className="space-y-5" id="dispatch-form" onSubmit={handleSubmit}>
            <div className="space-y-1">
              <label className="font-mono text-xs uppercase font-bold text-primary block" htmlFor="disp-sender">
                Dispatcher Identity / Organization *
              </label>
              <input
                className="input-focus-neo w-full bg-surface-container-low border-b-2 border-primary px-3 py-2.5 font-mono text-sm text-primary transition-colors placeholder:text-on-surface-variant/50"
                id="disp-sender"
                placeholder="e.g. Dr. A. Sharma // Systems Lab"
                required
                type="text"
                value={sender}
                onChange={(e) => setSender(e.target.value)}
              />
            </div>

            <div className="space-y-1">
              <label className="font-mono text-xs uppercase font-bold text-primary block" htmlFor="disp-email">
                Return Routing Address (Email) *
              </label>
              <input
                className="input-focus-neo w-full bg-surface-container-low border-b-2 border-primary px-3 py-2.5 font-mono text-sm text-primary transition-colors placeholder:text-on-surface-variant/50"
                id="disp-email"
                placeholder="caller@subsystem.domain"
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="space-y-1">
              <label className="font-mono text-xs uppercase font-bold text-primary block" htmlFor="disp-topic">
                System Domain Focus *
              </label>
              <select
                className="input-focus-neo w-full bg-surface-container-low border-b-2 border-primary px-3 py-2.5 font-mono text-xs uppercase text-primary transition-colors cursor-pointer"
                id="disp-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
              >
                <option value="MetShield Telemetry">MetShield / Sensor Grid Architecture</option>
                <option value="Native Windows Engineering">
                  High-Performance Native Windows Runtime (C# / Win32)
                </option>
                <option value="Drone Mesh Cryptography">Post-Quantum Drone Mesh / ML-KEM-768</option>
                <option value="Forensic Engineering">aerotech Forensic Analysis / STIX 2.1</option>
                <option value="General Systems Architecture">Institutional Advisory / Systems Engineering</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="font-mono text-xs uppercase font-bold text-primary block" htmlFor="disp-body">
                Transmission Payload (Specs / Inquiry) *
              </label>
              <textarea
                className="input-focus-neo w-full bg-surface-container-low border-b-2 border-primary px-3 py-2.5 font-mono text-sm text-primary transition-colors placeholder:text-on-surface-variant/50 resize-none"
                id="disp-body"
                placeholder="Specify technical requirements, project telemetry parameters, or system constraints..."
                required
                rows={4}
                value={body}
                onChange={(e) => setBody(e.target.value)}
              />
            </div>

            <div className="pt-2 flex gap-3">
              <motion.button
                whileTap={{ scale: 0.98 }}
                className="brutal-btn-tactile brutal-btn-yellow flex-1 py-4 bg-primary text-background font-headline font-bold text-sm uppercase tracking-wider border-2 border-primary shadow-[4px_4px_0px_#1D4ED8] hover:bg-primary-container hover:text-white transition-colors flex items-center justify-center gap-2 cursor-pointer"
                id="dispatch-submit-btn"
                type="submit"
                disabled={submitting}
              >
                <Send className="w-4 h-4" />
                <span>{submitting ? 'TRANSMITTING...' : 'Execute Dispatch'}</span>
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.97 }}
                type="button"
                onClick={handleCopyEmail}
                id="copy-email-btn"
                className="brutal-btn-tactile px-4 py-4 bg-surface-container-high text-primary font-mono font-bold text-xs uppercase tracking-wider border-2 border-primary shadow-[4px_4px_0px_#0B0F17] hover:bg-primary-fixed hover:text-white transition-colors cursor-pointer inline-flex items-center gap-1.5"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {copied ? (
                    <motion.span
                      key="copied"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      className="inline-flex items-center gap-1.5"
                    >
                      <Check className="w-4 h-4" />
                      <span>Copied!</span>
                    </motion.span>
                  ) : (
                    <motion.span
                      key="copy"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      className="inline-flex items-center gap-1.5"
                    >
                      <Copy className="w-4 h-4" />
                      <span>Copy Email</span>
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>

            {feedback && (
              <div
                className="p-3 bg-primary-fixed border-2 border-primary font-mono text-xs text-white font-bold text-center shadow-[3px_3px_0px_#0B0F17]"
                id="dispatch-feedback"
              >
                {feedback}
              </div>
            )}
          </form>
        </div>
      </div>
    </motion.section>
  );
}
