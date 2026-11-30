import { motion } from 'motion/react';
import { User } from 'lucide-react';
import { ProjectCategory } from '../data/projects';

interface HeaderProps {
  activeNav: string;
  onSelectNav: (id: string, filter?: ProjectCategory) => void;
}

const NAV_ITEMS: { id: string; label: string; href: string; filter?: ProjectCategory }[] = [
  { id: 'overview', label: 'Overview', href: '#', filter: 'all' },
  { id: 'native-software', label: 'Native Software', href: '#flagship', filter: 'desktop' },
  { id: 'systems-and-runtimes', label: 'Systems & Web', href: '#flagship', filter: 'web' },
  { id: 'ai-and-forensics', label: 'AI & Forensics', href: '#flagship', filter: 'security' },
  { id: 'architecture-and-specs', label: 'Architecture & Specs', href: '#matrix' },
  { id: 'telemetry-lab', label: '3D & Telemetry Lab', href: '#viewport-section' },
  { id: 'peer-review', label: 'Review & Rating', href: '#feedback' },
  { id: 'manifesto', label: 'Manifesto', href: '#dispatch' }
];

export function Header({ activeNav, onSelectNav }: HeaderProps) {
  return (
    <header className="sticky top-0 w-full z-50 liquid-glass-regular border-b-2 border-primary">
      <div className="w-full px-4 lg:px-8 py-2.5 flex items-center justify-between gap-3">
        <a
          className="flex items-center gap-2.5 group brutal-btn-tactile"
          href="#"
          onClick={() => onSelectNav('overview', 'all')}
        >
          <div className="h-10 w-10 bg-primary text-background flex items-center justify-center font-headline font-black text-sm tracking-wider border-2 border-primary group-hover:bg-primary-fixed group-hover:text-white transition-colors shadow-[2px_2px_0px_#1D4ED8]">
            SKM
          </div>
          <div className="flex flex-col">
            <span className="font-headline font-black text-base tracking-tight uppercase text-primary leading-tight">
              Shivam Kumar Mehta
            </span>
            <span className="font-mono text-xs text-secondary font-black uppercase tracking-wider">
              Systems &amp; AI Architect
            </span>
          </div>
        </a>

        <div className="flex items-center gap-3">
          <a
            className="brutal-btn-tactile inline-flex items-center justify-center px-3.5 py-2 bg-primary-container text-on-primary-container font-headline font-bold text-xs uppercase tracking-wider border-2 border-primary shadow-[3px_3px_0px_#0B0F17] hover:bg-primary hover:text-blue-300"
            href="#dispatch"
          >
            Initiate Dispatch
          </a>
          <a
            href="https://github.com/shivamkumarmehta64-sketch"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="w-10 h-10 rounded-full bg-primary flex items-center justify-center border-2 border-primary cursor-pointer hover:bg-primary-fixed hover:text-white group transition-colors"
          >
            <User className="w-4 h-4 text-on-primary group-hover:text-white" />
          </a>
        </div>
      </div>

      {/* Unified Common Navigation Bar (Identical on Mobile & Desktop) */}
      <nav
        className="w-full px-4 lg:px-8 py-2 border-t border-primary/20 flex items-center gap-2 overflow-x-auto font-label text-xs sm:text-sm uppercase tracking-wider font-bold"
        id="top-nav-bar"
        aria-label="Primary navigation"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeNav === item.id;
          return (
            <a
              key={item.id}
              aria-current={isActive ? 'page' : undefined}
              className={`nav-tab relative shrink-0 px-3 py-1.5 transition-colors border ${
                isActive
                  ? 'text-on-primary font-bold border-primary'
                  : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high border-transparent hover:border-primary'
              }`}
              href={item.href}
              onClick={() => onSelectNav(item.id, item.filter)}
            >
              {isActive && (
                <motion.span
                  layoutId="active-nav-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 bg-primary shadow-[2px_2px_0px_#1D4ED8] -z-10"
                />
              )}
              <span className="relative z-10">{item.label}</span>
            </a>
          );
        })}
      </nav>
    </header>
  );
}
