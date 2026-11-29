export type ProjectCategory = 'all' | 'desktop' | 'web' | 'security';

export interface ReleaseEntry {
  stars?: number;
  forks?: number;
  version?: string | null;
  downloadUrl?: string | null;
  assetName?: string | null;
  assetSizeBytes?: number;
  zipUrl?: string | null;
  shaUrl?: string | null;
}

export interface ReleasesPayload {
  generatedAt?: string;
  publicRepos?: number;
  repos?: Record<string, ReleaseEntry>;
}

export interface ProjectItem {
  id: string;
  repo: string;
  title: string;
  category: Exclude<ProjectCategory, 'all'>;
  featured?: boolean;
  badgeLeft: string;
  badgeLeftVariant: 'primary' | 'secondary';
  badgeRight: string;
  subBadge?: string;
  description: string;
  bullets?: string[];
  specs?: { label: string; value: string; accent?: boolean }[];
  tags?: string[];
  liveUrl?: string;
  liveLabel?: string;
  githubUrl?: string;
  isPrivate?: boolean;
  defaultDownloadUrl?: string;
  defaultDownloadLabel?: string;
  defaultZipUrl?: string;
  defaultShaUrl?: string;
  footerLabel?: string;
  detailImg?: string;
  highlights?: string[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'metshield-ai',
    repo: 'MetShield-AI',
    title: 'MetShield-AI: Autonomous Weather Sensor QC Engine',
    category: 'web',
    featured: true,
    badgeLeft: 'FLAGSHIP // PS #26073',
    badgeLeftVariant: 'primary',
    badgeRight: 'MoES / IMD AWS Grid',
    subBadge: 'SIH 2026 • MoES/IMD',
    description:
      'Real-time 3-tier thermodynamic quality control pipeline operating under strict WMO-No. 8 international meteorological standards. Monitors 20 simulated Automatic Weather Stations (AWS), separating convective storms (ΔP + ΔRH) from thermistor faults with Explainable AI attribution and NIC/IMD CSV audit export.',
    specs: [
      { label: 'QC Pipeline', value: '3-Tier XAI', accent: false },
      { label: 'Conformance', value: 'WMO-No. 8', accent: false },
      { label: 'Test Suite', value: '223 Passing', accent: false }
    ],
    tags: ['Next.js', 'TypeScript', 'Recharts', 'Vercel Edge'],
    liveUrl: 'https://aws2026-nu.vercel.app',
    liveLabel: 'Live Portal',
    githubUrl: 'https://github.com/shivamkumarmehta64-sketch/MetShield-AI',
    detailImg: './assets/metshield-architecture.png',
    highlights: [
      'Tier 1–3 QC checks separating convective storms (ΔP + ΔRH) from thermistor faults',
      '223/223 Vitest tests, bounded rate-limits, streaming body caps & sanitized telemetry',
      'Live Web Sensors API barometer fallback & official NIC/IMD CSV audit export'
    ]
  },
  {
    id: 'black-browser',
    repo: 'BlackBrowser',
    title: 'Black Browser Standalone',
    category: 'desktop',
    badgeLeft: 'NATIVE WIN32',
    badgeLeftVariant: 'secondary',
    badgeRight: 'v9.1.0 PROD',
    description:
      'Ultra-lightweight native Windows desktop browser engineered in C# (.NET 4.8) with custom WebView2 runtime integration. Strips telemetry, bloat, and memory overhead to deliver a sub-60MB desktop shell.',
    bullets: [
      '~460 KB Zero-dependency executable',
      '< 60 MB RAM Cold-Boot Baseline',
      'Windows DPAPI Encrypted Vault',
      'Fail-closed SHA-256 binary validation'
    ],
    defaultDownloadUrl:
      'https://github.com/shivamkumarmehta64-sketch/BlackBrowser/releases/download/v9.1.0/BlackBrowser-v9.1.0-Windows-x64-Setup.exe',
    defaultDownloadLabel: '↓ Setup (2.8 MB)',
    defaultZipUrl:
      'https://github.com/shivamkumarmehta64-sketch/BlackBrowser/releases/download/v9.1.0/BlackBrowser-v9.1.0-Windows-x64.zip',
    defaultShaUrl:
      'https://github.com/shivamkumarmehta64-sketch/BlackBrowser/releases/download/v9.1.0/SHA256SUMS.txt',
    liveUrl: 'https://shivamkumarmehta64-sketch.github.io/BlackBrowser/',
    liveLabel: 'Docs / Site →',
    githubUrl: 'https://github.com/shivamkumarmehta64-sketch/BlackBrowser'
  },
  {
    id: 'quantum-drone-sih',
    repo: 'quantum-drone-sih',
    title: 'Quantum Drone Ground Control Station',
    category: 'security',
    badgeLeft: 'DEFENSE TELEMETRY',
    badgeLeftVariant: 'primary',
    badgeRight: 'CLOUDFLARE · LIVE',
    description:
      'Post-quantum encrypted unmanned surveillance ground control interface. Implements NIST FIPS 203 lattice cryptography with AES-256-GCM over air-gapped directional telemetry.',
    bullets: [
      'CIPHER: ML-KEM-768 + AES-256-GCM',
      'OPS: Air-Gapped Mesh & Anti-Replay',
      'STACK: Python // C++ // HTML'
    ],
    liveUrl: 'https://quantum-drone-gcs.pages.dev',
    liveLabel: 'Live GCS →',
    githubUrl: 'https://github.com/shivamkumarmehta64-sketch/quantum-drone-sih',
    detailImg: './assets/quantum-drone-gcs.png',
    highlights: [
      'AES-256-GCM authenticated telemetry links with ML-KEM-768 post-quantum key exchange',
      'Monotonic anti-replay sequence validation and multi-UAV tactical GCS',
      'Zero-internet air-gapped enclave deployed live on Cloudflare Pages'
    ]
  },
  {
    id: 'aerotech',
    repo: 'aerotech',
    title: 'aerotech Forensics APK Triage',
    category: 'security',
    badgeLeft: 'CYBERCRIME PS-02',
    badgeLeftVariant: 'secondary',
    badgeRight: 'STIX 2.1 FEED',
    description:
      'Automated static and dynamic Android binary forensic pipeline built for Bihar Cybercrime Hackathon 2026 (PS-02). Extracts malicious receivers, flags permission abuse, and enforces BSA-2023 chain-of-custody.',
    bullets: [
      'CUSTODY: ed25519 Signed Ledger',
      'COMPLIANCE: BSA-2023 Forensic Triage',
      'EXPORT: JSON + OASIS STIX 2.1 IOCs'
    ],
    footerLabel: 'Python // Streamlit // ed25519',
    isPrivate: true,
    detailImg: './assets/aerotech-dashboard.png',
    highlights: [
      'Automated APK manifest, permission abuse, and indicator triage',
      'Ed25519 signed forensic evidence packages aligned with BSA-2023 compliance',
      'STIX 2.1 threat intelligence export and analyst case-comparison dashboard'
    ]
  },
  {
    id: 'blue-browser-tauri',
    repo: 'Blue-Browser-Tauri',
    title: 'Blue Browser (Rust + Tauri)',
    category: 'desktop',
    badgeLeft: 'CROSS-PLATFORM',
    badgeLeftVariant: 'primary',
    badgeRight: 'v0.1.0 TAURI',
    description:
      'Cross-platform companion to Black Browser engineered in Rust (Tauri) + TypeScript/React, targeting Windows, macOS, and Linux with native system WebViews and zero telemetry.',
    bullets: [
      'CORE: Rust Backend // Tauri',
      'UI: TypeScript + React',
      'TARGETS: Win / macOS / Linux'
    ],
    defaultDownloadUrl:
      'https://github.com/shivamkumarmehta64-sketch/Blue-Browser-Tauri/releases/download/v0.1.0/Blue.Browser_0.1.0_x64-setup.exe',
    defaultDownloadLabel: '↓ Setup (2.5 MB)',
    githubUrl: 'https://github.com/shivamkumarmehta64-sketch/Blue-Browser-Tauri'
  },
  {
    id: 'blacktube',
    repo: 'BlackTube',
    title: 'BlackTube Desktop Client',
    category: 'desktop',
    badgeLeft: 'NATIVE MEDIA',
    badgeLeftVariant: 'secondary',
    badgeRight: 'v1.0.0 RELEASE',
    description:
      'Lightweight, distraction-free YouTube desktop client engineered in C# (.NET 4.8) and Microsoft WebView2 with domain allowlist guarding, zero telemetry, and minimal RAM consumption.',
    bullets: [
      'RUNTIME: .NET 4.8 + WebView2',
      'SECURITY: NavigationStarting Allowlist',
      'ARCHIVE: Portable Win-x64 ZIP'
    ],
    defaultDownloadUrl:
      'https://github.com/shivamkumarmehta64-sketch/BlackTube/releases/download/v1.0.0/BlackTube-v1.0.0-Windows-x64.zip',
    defaultDownloadLabel: '↓ ZIP (323 KB)',
    defaultShaUrl:
      'https://github.com/shivamkumarmehta64-sketch/BlackTube/releases/download/v1.0.0/SHA256SUMS.txt',
    githubUrl: 'https://github.com/shivamkumarmehta64-sketch/BlackTube'
  },
  {
    id: 'cinematic-birthday',
    repo: 'cinematic-birthday',
    title: 'Cinematic Birthday',
    category: 'web',
    badgeLeft: 'CLIENT-SIDE WEB',
    badgeLeftVariant: 'primary',
    badgeRight: 'PAGES · LIVE',
    description:
      '100% client-side interactive web experience turning photos and custom messages into a shareable, choreographed celebration link with zero server uploads or database dependencies.',
    bullets: [
      'STACK: Next.js // TypeScript // Tailwind',
      'PRIVACY: Zero-upload client encoding',
      'EDGE: Cloudflare Pages Deployment'
    ],
    liveUrl: 'https://cinematic-birthday-3ou.pages.dev',
    liveLabel: 'Live Site →',
    githubUrl: 'https://github.com/shivamkumarmehta64-sketch/cinematic-birthday',
    detailImg: './assets/cinematic-birthday.png',
    highlights: [
      'Zero-upload client-side photo & message encoding for instant private sharing',
      'Fluid typography, responsive mobile staging, and choreographed animations',
      'Deployed on Cloudflare Pages with zero backend dependencies'
    ]
  },
  {
    id: 'electronics-calculator',
    repo: 'Electronics_Calculator',
    title: 'Electronics Calculator',
    category: 'security',
    badgeLeft: 'ANDROID // ECE',
    badgeLeftVariant: 'primary',
    badgeRight: 'v1.0 KOTLIN',
    description:
      'Native Kotlin Android scientific calculator built for ECE coursework — featuring trigonometric, logarithmic, factorial, and real-time mXparser expression evaluation with zero network permissions.',
    bullets: [
      'ENGINE: Kotlin + mXparser',
      'MODE: 100% Offline Android APK',
      'PERMS: Zero network access'
    ],
    footerLabel: 'Kotlin // Android // ECE Lab',
    githubUrl: 'https://github.com/shivamkumarmehta64-sketch/Electronics_Calculator'
  }
];

export const MATRIX_ROWS = [
  {
    domain: 'SYSTEMS & WIN32 RUNTIMES',
    toolchain: 'C# (.NET 4.8), WinForms, Microsoft.Web.WebView2, DPAPI',
    standard: 'Fail-closed SHA-256 updater, Authenticode check, 22/22 security tests',
    metric: '< 60 MB RAM Baseline • ~460 KB Executable',
    highlight: false
  },
  {
    domain: 'METEOROLOGICAL SENSOR QC',
    toolchain: 'Next.js, TypeScript, Recharts, Web Sensors API, Vitest',
    standard: 'WMO-No. 8 (3-Tier QC & Thermodynamic XAI)',
    metric: '20 Simulated AWS Nodes • 223/223 Vitest Tests',
    highlight: true
  },
  {
    domain: 'POST-QUANTUM CRYPTOGRAPHY',
    toolchain: 'ML-KEM-768, AES-256-GCM, Python, C++, HTML5',
    standard: 'Hybrid quantum-resilient UAV C2 & monotonic anti-replay',
    metric: 'Air-Gapped GCS • Live on Cloudflare Pages',
    highlight: false
  },
  {
    domain: 'BINARY FORENSICS & THREAT INTEL',
    toolchain: 'Python, Streamlit, Android APK Triage, ed25519, STIX 2.1',
    standard: 'BSA-2023 custody sealing & STIX 2.1 IOC export',
    metric: 'Bihar Cybercrime Hackathon 2026 (PS-02)',
    highlight: false
  },
  {
    domain: 'CROSS-PLATFORM CLIENTS',
    toolchain: 'Rust, Tauri, TypeScript, React',
    standard: 'Zero third-party telemetry; native system WebViews',
    metric: 'v0.1.0 Release • Win / macOS / Linux',
    highlight: false
  }
];

export const LOG_CYCLES: string[][] = [
  [
    '> Simulating 20 nodes MoES AWS... [OK]',
    '> Dynamic thermodynamic threshold: calc(3-tier)',
    '> WMO-No. 8 flag set: 0b00000000 (CLEAN)',
    '> DETERMINISTIC_RUN_SUCCESS (223/223)'
  ],
  [
    '> ML-KEM-768 + AES-256-GCM channel: OK',
    '> Anti-replay monotonic sequence verified',
    '> BSA-2023 custody ledger: ed25519 SIGNED',
    '> STREAM: 20/20 SYNCHRONIZED [SIMULATED]'
  ],
  [
    '> Storm vs. thermistor XAI delta: within bounds',
    '> Dewpoint hysteresis check: NOMINAL',
    '> BlackBrowser SHA-256 manifest: VERIFIED',
    '> BENCHMARK: WMO-No. 8 QC PASS'
  ]
];
