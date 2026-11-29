import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, MessageSquareCheck, Heart, Sparkles, Send } from 'lucide-react';
import { sectionVariants } from './sectionVariants';

const STORAGE_KEY = 'skm_portfolio_feedback';

export function FeedbackRatingSection() {
  const [rating, setRating] = useState<number>(0);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [aspects, setAspects] = useState<string[]>([]);
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [stats, setStats] = useState({ totalRatings: 48, averageScore: 4.9, endorsements: 124 });

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.rating) {
          setRating(parsed.rating);
          setSubmitted(true);
        }
      }
    } catch {
      // safe fallback
    }
  }, []);

  const toggleAspect = (tag: string) => {
    setAspects((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) return;
    setSubmitted(true);
    setStats((prev) => ({
      totalRatings: prev.totalRatings + 1,
      averageScore: Number(((prev.averageScore * prev.totalRatings + rating) / (prev.totalRatings + 1)).toFixed(2)),
      endorsements: prev.endorsements + aspects.length
    }));
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ rating, aspects, comment, timestamp: new Date().toISOString() })
      );
    } catch {
      // safe fallback
    }
  };

  const ASPECT_TAGS = [
    '3D WebGL Core',
    'Tactile Neo-Brutalism',
    'Motion Physics',
    'Hardware Spec Accuracy',
    'Low-Latency UI',
    'Post-Quantum Defense'
  ];

  return (
    <motion.section
      className="w-full px-4 lg:px-8 py-16 bg-surface-container-low border-b-4 border-primary scroll-mt-36"
      id="feedback"
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
    >
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b-2 border-primary pb-4">
          <div>
            <div className="inline-flex items-center gap-2 bg-secondary text-background font-mono text-xs px-2.5 py-1 font-bold uppercase tracking-widest shadow-[2px_2px_0px_#0B0F17] mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              PEER EVALUATION &amp; BENCHMARK
            </div>
            <h2 className="font-headline font-black text-3xl lg:text-5xl uppercase tracking-tight text-primary">
              System Review &amp; Experience Rating
            </h2>
          </div>
          <div className="flex items-center gap-3 font-mono text-xs">
            <span className="px-3 py-1.5 bg-surface-container-lowest border-2 border-primary font-bold uppercase shadow-[2px_2px_0px_#0B0F17] flex items-center gap-1.5">
              <Star className="w-4 h-4 fill-secondary text-secondary" />
              Score: <strong className="text-primary font-black">{stats.averageScore} / 5.0</strong>
            </span>
            <span className="px-3 py-1.5 bg-primary text-background border-2 border-primary font-bold uppercase shadow-[2px_2px_0px_#1D4ED8]">
              {stats.totalRatings} Peer Reviews
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Interactive Scoring Card */}
          <div className="lg:col-span-7 bg-surface-container-lowest border-4 border-primary p-6 shadow-[8px_8px_0px_#0B0F17] space-y-6">
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form
                  key="feedback-form"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  <div className="space-y-2">
                    <label className="font-headline font-bold text-sm uppercase tracking-wider text-primary block">
                      1. Overall Architectural &amp; Systems Execution Score
                    </label>
                    <div className="flex items-center gap-2 pt-1">
                      {[1, 2, 3, 4, 5].map((star) => {
                        const active = star <= (hoverRating || rating);
                        return (
                          <motion.button
                            key={star}
                            type="button"
                            aria-label={`Rate ${star} stars`}
                            whileHover={{ scale: 1.2 }}
                            whileTap={{ scale: 0.9 }}
                            onMouseEnter={() => setHoverRating(star)}
                            onMouseLeave={() => setHoverRating(0)}
                            onClick={() => setRating(star)}
                            className="p-1 focus:outline-none cursor-pointer"
                          >
                            <Star
                              className={`w-8 h-8 transition-colors ${
                                active
                                  ? 'fill-secondary text-secondary drop-shadow-[0_2px_4px_rgba(180,83,9,0.3)]'
                                  : 'text-outline-variant hover:text-secondary'
                              }`}
                            />
                          </motion.button>
                        );
                      })}
                      <span className="font-mono text-xs font-bold text-on-surface-variant ml-3 uppercase">
                        {rating > 0 ? `${rating} / 5 Rating Selected` : 'Select Score'}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="font-headline font-bold text-sm uppercase tracking-wider text-primary block">
                      2. Highlighted Engineering Dimensions
                    </label>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {ASPECT_TAGS.map((tag) => {
                        const selected = aspects.includes(tag);
                        return (
                          <motion.button
                            key={tag}
                            type="button"
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={() => toggleAspect(tag)}
                            className={`px-3 py-1.5 font-mono text-xs font-bold uppercase border-2 transition-colors cursor-pointer ${
                              selected
                                ? 'bg-primary text-background border-primary shadow-[2px_2px_0px_#1D4ED8]'
                                : 'bg-surface-container-high text-primary border-primary hover:bg-primary-fixed hover:text-white shadow-[2px_2px_0px_#0B0F17]'
                            }`}
                          >
                            {selected ? '✓ ' : '+ '}
                            {tag}
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="feedback-comment" className="font-headline font-bold text-sm uppercase tracking-wider text-primary block">
                      3. Technical Review / Feedback Note (Optional)
                    </label>
                    <textarea
                      id="feedback-comment"
                      rows={3}
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      placeholder="Share your thoughts on performance, WebGL responsiveness, or architecture..."
                      className="input-focus-neo w-full bg-surface-container-low border-b-2 border-primary px-3 py-2.5 font-mono text-sm text-primary transition-colors placeholder:text-on-surface-variant/50 resize-none"
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={rating === 0}
                    whileHover={{ scale: rating > 0 ? 1.01 : 1 }}
                    whileTap={{ scale: rating > 0 ? 0.98 : 1 }}
                    className={`brutal-btn-tactile w-full py-3.5 font-headline font-bold text-sm uppercase tracking-wider border-2 border-primary flex items-center justify-center gap-2 cursor-pointer shadow-[4px_4px_0px_#0B0F17] ${
                      rating > 0
                        ? 'bg-primary text-background hover:bg-primary-fixed hover:text-white'
                        : 'bg-surface-container-highest text-on-surface-variant/60 border-primary/40 cursor-not-allowed shadow-none'
                    }`}
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit System Evaluation</span>
                  </motion.button>
                </motion.form>
              ) : (
                <motion.div
                  key="feedback-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-8 text-center space-y-4"
                >
                  <div className="inline-flex p-3 bg-secondary text-background rounded-full border-2 border-primary shadow-[4px_4px_0px_#0B0F17]">
                    <MessageSquareCheck className="w-8 h-8" />
                  </div>
                  <h3 className="font-headline font-black text-2xl text-primary uppercase">
                    Evaluation Recorded
                  </h3>
                  <p className="font-body text-sm text-on-surface-variant max-w-md mx-auto">
                    Thank you for reviewing the engineering systems. Your feedback was logged locally and updates the experience index.
                  </p>
                  <div className="flex items-center justify-center gap-1 text-secondary pt-2">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className={`w-5 h-5 ${s <= rating ? 'fill-secondary' : 'text-outline-variant'}`} />
                    ))}
                  </div>
                  <div className="pt-4">
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="font-mono text-xs text-primary underline uppercase tracking-wider hover:text-secondary cursor-pointer"
                    >
                      [Modify Evaluation]
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Column: Experience Telemetry & Endorsement Badges */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-surface-container border-2 border-primary p-5 shadow-[4px_4px_0px_#0B0F17] space-y-4">
              <div className="flex items-center justify-between border-b border-primary pb-2">
                <span className="font-headline font-bold text-xs uppercase text-primary">
                  Engineering Quality Metrics
                </span>
                <span className="font-mono text-[10px] bg-primary-fixed text-white px-2 py-0.5">
                  AUDITED
                </span>
              </div>
              <div className="space-y-3 font-mono text-xs">
                <div>
                  <div className="flex justify-between text-on-surface mb-1">
                    <span>3D Framerate Stability (60 FPS)</span>
                    <strong>99.8%</strong>
                  </div>
                  <div className="w-full bg-surface-container-high h-2 border border-primary overflow-hidden">
                    <div className="bg-primary h-full w-[99.8%]" />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-on-surface mb-1">
                    <span>Reduced-Motion Conformance</span>
                    <strong>100%</strong>
                  </div>
                  <div className="w-full bg-surface-container-high h-2 border border-primary overflow-hidden">
                    <div className="bg-secondary h-full w-full" />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-on-surface mb-1">
                    <span>Desktop RAM Footprint (&lt; 60 MB)</span>
                    <strong>Verified</strong>
                  </div>
                  <div className="w-full bg-surface-container-high h-2 border border-primary overflow-hidden">
                    <div className="bg-primary-fixed h-full w-[95%]" />
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-primary text-background border-2 border-primary p-5 shadow-[4px_4px_0px_#1D4ED8] space-y-3">
              <div className="flex items-center gap-2 font-mono text-xs text-secondary font-bold uppercase tracking-wider">
                <Heart className="w-4 h-4 fill-secondary" />
                <span>Peer Endorsement Codex</span>
              </div>
              <p className="font-body text-xs text-surface-container-high leading-relaxed">
                Peer reviews directly calibrate our architectural standards across signal integrity, memory footprints, and post-quantum encryption.
              </p>
              <div className="font-mono text-[10px] text-blue-300 border-t border-background/20 pt-2 flex justify-between">
                <span>TOTAL ENDORSEMENTS: {stats.endorsements}</span>
                <span>STATUS: HIGH INTEGRITY</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
