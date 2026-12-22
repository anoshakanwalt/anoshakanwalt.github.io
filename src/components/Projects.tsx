import { useState } from 'react';
import { ArrowUpRight, ExternalLink, X } from 'lucide-react';
import { projects } from '@/data/portfolio';
import type { Project } from '@/data/portfolio';
import { useInView } from '@/hooks/useInView';
import { statusLabel, statusClasses } from '@/lib/projectStatus';

const accentMap = {
  lavender: {
    text: 'text-lavender-200',
    border: 'border-lavender-400/30',
    bg: 'bg-lavender-400/5',
    stroke: 'var(--accent-lavender-stroke)',
    fill: 'var(--accent-lavender-fill)',
    glow: 'bg-lavender-400/15',
  },
  sky: {
    text: 'text-sky-200',
    border: 'border-sky-400/30',
    bg: 'bg-sky-400/5',
    stroke: 'var(--accent-sky-stroke)',
    fill: 'var(--accent-sky-fill)',
    glow: 'bg-sky-400/15',
  },
  emerald: {
    text: 'text-emerald-200',
    border: 'border-emerald-400/30',
    bg: 'bg-emerald-400/5',
    stroke: 'var(--accent-emerald-stroke)',
    fill: 'var(--accent-emerald-fill)',
    glow: 'bg-emerald-400/15',
  },
  amber: {
    text: 'text-amber-200',
    border: 'border-amber-400/30',
    bg: 'bg-amber-400/5',
    stroke: 'var(--accent-amber-stroke)',
    fill: 'var(--accent-amber-fill)',
    glow: 'bg-amber-400/15',
  },
  rose: {
    text: 'text-rose-200',
    border: 'border-rose-400/30',
    bg: 'bg-rose-400/5',
    stroke: 'var(--accent-rose-stroke)',
    fill: 'var(--accent-rose-fill)',
    glow: 'bg-rose-400/15',
  },
  cyan: {
    text: 'text-cyan-200',
    border: 'border-cyan-400/30',
    bg: 'bg-cyan-400/5',
    stroke: 'var(--accent-cyan-stroke)',
    fill: 'var(--accent-cyan-fill)',
    glow: 'bg-cyan-400/15',
  },
} as const;

export function Projects() {
  const [ref, inView] = useInView<HTMLDivElement>();
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="relative border-t border-hairline py-24 lg:py-32">
      <div className="grid-bg absolute inset-0 opacity-30" />

      <div ref={ref} className="relative mx-auto max-w-6xl px-6 lg:px-8">
        {/* Header */}
        <div className={`mb-16 ${inView ? 'animate-fade-in' : 'opacity-0'}`}>
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-12 bg-lavender-400/40" />
            <span className="section-label">02 — Projects</span>
          </div>
          <h2 className="font-display text-3xl font-medium tracking-tight text-bone-50 sm:text-4xl">
            Things I'm building & planning.
          </h2>
          <p className="mt-4 max-w-2xl text-bone-300">
            A mix of completed work, projects in progress, and ideas I'm planning. Every project listed here is real —
            and honestly labeled.
          </p>
        </div>

        {/* Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              inView={inView}
              onOpen={() => setActiveProject(project)}
            />
          ))}
        </div>
      </div>

      {/* Case study modal */}
      {activeProject && (
        <CaseStudyModal project={activeProject} onClose={() => setActiveProject(null)} />
      )}
    </section>
  );
}

function ProjectCard({
  project,
  index,
  inView,
  onOpen,
}: {
  project: Project;
  index: number;
  inView: boolean;
  onOpen: () => void;
}) {
  const accent = accentMap[project.accent];

  return (
    <article
      className={`group relative flex flex-col border border-hairline bg-ink-850/60 transition-all duration-300 hover:border-lavender-400/25 hover:bg-ink-800/60 ${
        inView ? 'animate-fade-in' : 'opacity-0'
      }`}
      style={{ animationDelay: `${0.15 + index * 0.1}s` }}
    >
      {/* Custom line-art preview */}
      <div className={`relative aspect-[4/3] overflow-hidden border-b border-hairline ${accent.bg}`}>
        <div className={`absolute -right-12 -top-12 h-40 w-40 rounded-full ${accent.glow} blur-[60px]`} />
        <ProjectPreview project={project} accent={accent} />
        <span
          className={`absolute right-4 top-4 border px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest ${statusClasses(project.status)}`}
        >
          {statusLabel(project.status)}
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6">
        <span className={`mb-2 font-mono text-xs uppercase tracking-widest ${accent.text}`}>
          {project.tagline}
        </span>
        <h3 className="mb-3 font-display text-xl font-medium text-bone-50">{project.title}</h3>
        <p className="mb-4 flex-1 text-sm leading-relaxed text-bone-300">{project.description}</p>

        {/* Tech tags */}
        <div className="mb-5 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="border border-hairline bg-ink-900/50 px-2.5 py-1 font-mono text-xs text-bone-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4 border-t border-hairline pt-4">
          <button
            onClick={onOpen}
            className="group/btn flex items-center gap-1.5 font-mono text-sm text-bone-200 transition-colors hover:text-lavender-200"
          >
            Case study
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
          </button>
          {project.sourceUrl && (
            <a
              href={project.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 font-mono text-sm text-bone-200 transition-colors hover:text-lavender-200"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Source
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

/* Custom SVG previews — one per project, drawn from its description */
function ProjectPreview({
  project,
  accent,
}: {
  project: Project;
  accent: (typeof accentMap)[keyof typeof accentMap];
}) {
  switch (project.id) {
    case 'earthpulse':
      return <EarthPulsePreview stroke={accent.stroke} fill={accent.fill} />;
    case 'little-lemon':
      return <MobileAppPreview stroke={accent.stroke} fill={accent.fill} />;
    case 'tripwise':
      return <TripRoutePreview stroke={accent.stroke} fill={accent.fill} />;
    case 'car-repair-assistant':
      return <WorkflowPreview stroke={accent.stroke} fill={accent.fill} />;
    case 'exoplanet-transfer':
      return <TransferLearningPreview stroke={accent.stroke} fill={accent.fill} />;
    default:
      return <FloodSimPreview stroke={accent.stroke} fill={accent.fill} />;
  }
}

/* EarthPulse: globe with data trend + year slider */
function EarthPulsePreview({ stroke, fill }: { stroke: string; fill: string }) {
  return (
    <svg className="h-full w-full p-6" viewBox="0 0 240 180" fill="none" aria-hidden="true">
      {/* Globe */}
      <circle cx="120" cy="78" r="46" stroke={stroke} strokeWidth="0.9" fill={fill} />
      <ellipse cx="120" cy="78" rx="46" ry="18" stroke={stroke} strokeWidth="0.5" />
      <ellipse cx="120" cy="78" rx="30" ry="46" stroke={stroke} strokeWidth="0.5" />
      <line x1="74" y1="78" x2="166" y2="78" stroke={stroke} strokeWidth="0.5" />
      {/* Trend line across the globe */}
      <polyline
        points="86,96 100,78 114,88 128,64 142,74 154,58"
        stroke={stroke}
        strokeWidth="1.2"
        fill="none"
      />
      {[
        [86, 96],
        [100, 78],
        [114, 88],
        [128, 64],
        [142, 74],
        [154, 58],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="2" fill={stroke} />
      ))}
      {/* Year slider */}
      <line x1="46" y1="152" x2="194" y2="152" stroke={stroke} strokeWidth="0.75" />
      <rect x="118" y="146" width="10" height="12" rx="1" stroke={stroke} strokeWidth="0.75" fill={fill} />
      <line x1="46" y1="164" x2="194" y2="164" stroke={stroke} strokeWidth="0.5" opacity="0.4" />
      <circle cx="46" cy="164" r="1.5" fill={stroke} opacity="0.6" />
      <circle cx="120" cy="164" r="1.5" fill={stroke} opacity="0.6" />
      <circle cx="194" cy="164" r="1.5" fill={stroke} opacity="0.6" />
    </svg>
  );
}

/* Little Lemon: phone UI with menu cards */
function MobileAppPreview({ stroke, fill }: { stroke: string; fill: string }) {
  return (
    <svg className="h-full w-full p-6" viewBox="0 0 240 180" fill="none" aria-hidden="true">
      {/* Phone body */}
      <rect x="88" y="14" width="64" height="152" rx="8" stroke={stroke} strokeWidth="0.9" fill={fill} />
      <line x1="106" y1="22" x2="134" y2="22" stroke={stroke} strokeWidth="0.75" />
      {/* Header */}
      <rect x="96" y="32" width="48" height="16" rx="2" stroke={stroke} strokeWidth="0.5" />
      <line x1="100" y1="40" x2="128" y2="40" stroke={stroke} strokeWidth="0.75" />
      {/* Menu cards */}
      <rect x="96" y="54" width="48" height="22" rx="2" stroke={stroke} strokeWidth="0.5" />
      <circle cx="104" cy="65" r="4" stroke={stroke} strokeWidth="0.5" />
      <line x1="112" y1="61" x2="138" y2="61" stroke={stroke} strokeWidth="0.5" opacity="0.7" />
      <line x1="112" y1="68" x2="132" y2="68" stroke={stroke} strokeWidth="0.5" opacity="0.5" />
      <rect x="96" y="82" width="48" height="22" rx="2" stroke={stroke} strokeWidth="0.5" />
      <circle cx="104" cy="93" r="4" stroke={stroke} strokeWidth="0.5" />
      <line x1="112" y1="89" x2="138" y2="89" stroke={stroke} strokeWidth="0.5" opacity="0.7" />
      <line x1="112" y1="96" x2="132" y2="96" stroke={stroke} strokeWidth="0.5" opacity="0.5" />
      <rect x="96" y="110" width="48" height="22" rx="2" stroke={stroke} strokeWidth="0.5" />
      <circle cx="104" cy="121" r="4" stroke={stroke} strokeWidth="0.5" />
      <line x1="112" y1="117" x2="138" y2="117" stroke={stroke} strokeWidth="0.5" opacity="0.7" />
      <line x1="112" y1="124" x2="132" y2="124" stroke={stroke} strokeWidth="0.5" opacity="0.5" />
      {/* Reserve button */}
      <rect x="96" y="140" width="48" height="14" rx="2" stroke={stroke} strokeWidth="0.75" />
      <line x1="110" y1="147" x2="130" y2="147" stroke={stroke} strokeWidth="0.75" />
      {/* Lemon accents */}
      <circle cx="52" cy="52" r="10" stroke={stroke} strokeWidth="0.75" />
      <line x1="46" y1="49" x2="58" y2="49" stroke={stroke} strokeWidth="0.5" opacity="0.6" />
      <line x1="46" y1="53" x2="58" y2="53" stroke={stroke} strokeWidth="0.5" opacity="0.6" />
      <circle cx="188" cy="120" r="7" stroke={stroke} strokeWidth="0.75" />
      <line x1="184" y1="118" x2="192" y2="118" stroke={stroke} strokeWidth="0.5" opacity="0.6" />
      <line x1="184" y1="121" x2="192" y2="121" stroke={stroke} strokeWidth="0.5" opacity="0.6" />
    </svg>
  );
}

/* TripWise: map with route and itinerary stops */
function TripRoutePreview({ stroke, fill }: { stroke: string; fill: string }) {
  return (
    <svg className="h-full w-full p-6" viewBox="0 0 240 180" fill="none" aria-hidden="true">
      {/* Map grid */}
      <rect x="24" y="24" width="192" height="132" rx="2" stroke={stroke} strokeWidth="0.75" fill={fill} />
      <line x1="24" y1="68" x2="216" y2="68" stroke={stroke} strokeWidth="0.4" opacity="0.4" />
      <line x1="24" y1="112" x2="216" y2="112" stroke={stroke} strokeWidth="0.4" opacity="0.4" />
      <line x1="72" y1="24" x2="72" y2="156" stroke={stroke} strokeWidth="0.4" opacity="0.4" />
      <line x1="120" y1="24" x2="120" y2="156" stroke={stroke} strokeWidth="0.4" opacity="0.4" />
      <line x1="168" y1="24" x2="168" y2="156" stroke={stroke} strokeWidth="0.4" opacity="0.4" />
      {/* Route */}
      <path
        d="M 48 132 C 76 108, 88 122, 110 96 S 156 62, 190 48"
        stroke={stroke}
        strokeWidth="1.2"
        strokeDasharray="4 3"
        fill="none"
      />
      {/* Start pin */}
      <circle cx="48" cy="132" r="4" fill={stroke} />
      {/* Waypoint */}
      <circle cx="110" cy="96" r="3" stroke={stroke} strokeWidth="0.75" fill={fill} />
      {/* Destination pin */}
      <path d="M 190 40 c -5 0 -8 4 -8 8 c 0 6 8 14 8 14 c 0 0 8 -8 8 -14 c 0 -4 -3 -8 -8 -8 Z" stroke={stroke} strokeWidth="0.9" fill={fill} />
      <circle cx="190" cy="48" r="2" fill={stroke} />
      {/* Calendar chip */}
      <rect x="30" y="34" width="34" height="24" rx="2" stroke={stroke} strokeWidth="0.5" />
      <line x1="30" y1="42" x2="64" y2="42" stroke={stroke} strokeWidth="0.5" />
      <line x1="38" y1="31" x2="38" y2="36" stroke={stroke} strokeWidth="0.5" />
      <line x1="56" y1="31" x2="56" y2="36" stroke={stroke} strokeWidth="0.5" />
      <circle cx="40" cy="50" r="1.2" fill={stroke} />
      <circle cx="48" cy="50" r="1.2" fill={stroke} />
      <circle cx="56" cy="50" r="1.2" fill={stroke} />
    </svg>
  );
}

/* Rainwater management: rain, terrain grid, coordinated agent nodes */
function FloodSimPreview({ stroke, fill }: { stroke: string; fill: string }) {
  return (
    <svg className="h-full w-full p-6" viewBox="0 0 240 180" fill="none" aria-hidden="true">
      {/* Cloud */}
      <path
        d="M 88 36 a 14 14 0 0 1 27 -4 a 11 11 0 0 1 13 11 H 84 a 10 10 0 0 1 4 -7 Z"
        stroke={stroke}
        strokeWidth="0.9"
        fill={fill}
      />
      {/* Rain */}
      {[
        [96, 58],
        [112, 54],
        [128, 60],
      ].map(([x, y], i) => (
        <line key={i} x1={x} y1={y} x2={x - 4} y2={y + 12} stroke={stroke} strokeWidth="0.75" />
      ))}
      {/* Terrain grid */}
      <rect x="28" y="104" width="184" height="44" rx="2" stroke={stroke} strokeWidth="0.75" fill={fill} />
      <line x1="74" y1="104" x2="74" y2="148" stroke={stroke} strokeWidth="0.4" opacity="0.4" />
      <line x1="120" y1="104" x2="120" y2="148" stroke={stroke} strokeWidth="0.4" opacity="0.4" />
      <line x1="166" y1="104" x2="166" y2="148" stroke={stroke} strokeWidth="0.4" opacity="0.4" />
      {/* Agent nodes on grid */}
      {[
        [51, 126],
        [97, 126],
        [143, 126],
        [189, 126],
      ].map(([x, y], i) => (
        <g key={i}>
          <rect x={x - 7} y={y - 7} width="14" height="14" rx="2" stroke={stroke} strokeWidth="0.9" fill={fill} />
          <circle cx={x} cy={y} r="1.5" fill={stroke} />
        </g>
      ))}
      {/* Coordination links between agents */}
      <line x1="58" y1="126" x2="90" y2="126" stroke={stroke} strokeWidth="0.5" strokeDasharray="3 3" />
      <line x1="104" y1="126" x2="136" y2="126" stroke={stroke} strokeWidth="0.5" strokeDasharray="3 3" />
      <line x1="150" y1="126" x2="182" y2="126" stroke={stroke} strokeWidth="0.5" strokeDasharray="3 3" />
      {/* Water level line */}
      <path d="M 28 96 q 8 -6 16 0 t 16 0 t 16 0 t 16 0 t 16 0 t 16 0 t 16 0 t 16 0 t 16 0 t 16 0 t 16 0" stroke={stroke} strokeWidth="0.75" fill="none" opacity="0.8" />
    </svg>
  );
}

/* Car repair assistant: request intake, AI confidence check, branching to auto-approve or human review */
function WorkflowPreview({ stroke, fill }: { stroke: string; fill: string }) {
  return (
    <svg className="h-full w-full p-6" viewBox="0 0 240 180" fill="none" aria-hidden="true">
      {/* Intake box */}
      <rect x="16" y="78" width="42" height="26" rx="2" stroke={stroke} strokeWidth="0.9" fill={fill} />
      <line x1="23" y1="87" x2="51" y2="87" stroke={stroke} strokeWidth="0.5" opacity="0.7" />
      <line x1="23" y1="94" x2="43" y2="94" stroke={stroke} strokeWidth="0.5" opacity="0.5" />
      {/* Arrow to classifier */}
      <line x1="58" y1="91" x2="84" y2="91" stroke={stroke} strokeWidth="0.75" />
      <path d="M 80 87 L 86 91 L 80 95" stroke={stroke} strokeWidth="0.75" fill="none" />
      {/* AI confidence diamond */}
      <path
        d="M 116 66 L 144 91 L 116 116 L 88 91 Z"
        stroke={stroke}
        strokeWidth="0.9"
        fill={fill}
      />
      <text x="116" y="88" textAnchor="middle" fontSize="9" fill={stroke} fontFamily="monospace">
        AI
      </text>
      <text x="116" y="99" textAnchor="middle" fontSize="6" fill={stroke} fontFamily="monospace" opacity="0.8">
        score
      </text>
      {/* Branch: high confidence -> approved */}
      <line x1="144" y1="91" x2="150" y2="91" stroke={stroke} strokeWidth="0.75" />
      <path d="M 150 76 C 164 76, 170 60, 184 60" stroke={stroke} strokeWidth="0.75" fill="none" />
      <path d="M 180 57 L 186 60 L 180 63" stroke={stroke} strokeWidth="0.75" fill="none" />
      <circle cx="202" cy="60" r="12" stroke={stroke} strokeWidth="0.9" fill={fill} />
      <path d="M 196 60 l 4 4 l 8 -9" stroke={stroke} strokeWidth="1.1" fill="none" />
      {/* Branch: low confidence -> human review */}
      <path d="M 150 106 C 164 106, 170 124, 184 124" stroke={stroke} strokeWidth="0.75" fill="none" />
      <path d="M 180 121 L 186 124 L 180 127" stroke={stroke} strokeWidth="0.75" fill="none" />
      <rect x="192" y="112" width="24" height="24" rx="2" stroke={stroke} strokeWidth="0.9" fill={fill} />
      <circle cx="204" cy="121" r="3.2" stroke={stroke} strokeWidth="0.75" />
      <path d="M 198 131 q 6 -6 12 0" stroke={stroke} strokeWidth="0.75" fill="none" />
      {/* Confidence meter under the diamond */}
      <line x1="94" y1="140" x2="138" y2="140" stroke={stroke} strokeWidth="0.5" opacity="0.4" />
      <circle cx="94" cy="140" r="1.3" fill={stroke} opacity="0.6" />
      <circle cx="116" cy="140" r="1.3" fill={stroke} opacity="0.6" />
      <circle cx="138" cy="140" r="1.3" fill={stroke} opacity="0.6" />
      <rect x="94" y="137" width="24" height="6" rx="1" fill={stroke} opacity="0.35" />
    </svg>
  );
}

/* Exoplanet transfer: two scatter distributions (Kepler, TESS) linked by a model arrow, with a regression line and a gap marker */
function TransferLearningPreview({ stroke, fill }: { stroke: string; fill: string }) {
  const keplerPoints: [number, number][] = [
    [34, 120], [44, 108], [52, 128], [40, 96], [58, 112], [48, 134], [62, 100], [36, 140],
  ];
  const tessPoints: [number, number][] = [
    [182, 60], [194, 78], [206, 54], [190, 96], [202, 70], [212, 88], [184, 84], [198, 104],
  ];

  return (
    <svg className="h-full w-full p-6" viewBox="0 0 240 180" fill="none" aria-hidden="true">
      {/* Kepler panel */}
      <rect x="20" y="84" width="60" height="64" rx="2" stroke={stroke} strokeWidth="0.75" fill={fill} />
      <line x1="20" y1="148" x2="80" y2="148" stroke={stroke} strokeWidth="0.5" opacity="0.5" />
      <line x1="20" y1="84" x2="20" y2="148" stroke={stroke} strokeWidth="0.5" opacity="0.5" />
      <path d="M 28 138 L 72 100" stroke={stroke} strokeWidth="0.75" strokeDasharray="2 2" opacity="0.8" />
      {keplerPoints.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="2" fill={stroke} opacity="0.75" />
      ))}
      <text x="50" y="76" textAnchor="middle" fontSize="7" fill={stroke} fontFamily="monospace" opacity="0.8">
        KEPLER
      </text>

      {/* Model arrow */}
      <line x1="84" y1="110" x2="150" y2="90" stroke={stroke} strokeWidth="0.75" />
      <path d="M 145 85 L 152 90 L 146 96" stroke={stroke} strokeWidth="0.75" fill="none" />
      <text x="116" y="92" textAnchor="middle" fontSize="6" fill={stroke} fontFamily="monospace" opacity="0.7">
        model
      </text>

      {/* TESS panel */}
      <rect x="160" y="32" width="60" height="64" rx="2" stroke={stroke} strokeWidth="0.75" fill={fill} />
      <line x1="160" y1="96" x2="220" y2="96" stroke={stroke} strokeWidth="0.5" opacity="0.5" />
      <line x1="160" y1="32" x2="160" y2="96" stroke={stroke} strokeWidth="0.5" opacity="0.5" />
      {/* Predicted trend (dashed) vs actual spread, showing the gap */}
      <path d="M 166 88 L 214 44" stroke={stroke} strokeWidth="0.6" strokeDasharray="2 2" opacity="0.5" />
      {tessPoints.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="2" fill={stroke} opacity="0.9" />
      ))}
      <text x="190" y="24" textAnchor="middle" fontSize="7" fill={stroke} fontFamily="monospace" opacity="0.8">
        TESS
      </text>

      {/* Gap marker */}
      <line x1="118" y1="140" x2="226" y2="140" stroke={stroke} strokeWidth="0.4" opacity="0.3" />
      <text x="172" y="150" textAnchor="middle" fontSize="6" fill={stroke} fontFamily="monospace" opacity="0.6">
        transfer gap
      </text>
    </svg>
  );
}

/* Case Study Modal */
function CaseStudyModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const accent = accentMap[project.accent];

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-ink-950/80 px-4 py-10 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} case study`}
    >
      <div
        className="relative w-full max-w-2xl border border-hairline bg-ink-900 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-hairline px-6 py-4">
          <div className="flex items-center gap-3">
            <span className={`border px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest ${statusClasses(project.status)}`}>
              {statusLabel(project.status)}
            </span>
            <span className={`font-mono text-xs uppercase tracking-widest ${accent.text}`}>
              {project.tagline}
            </span>
          </div>
          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center text-bone-300 transition-colors hover:text-bone-50"
            aria-label="Close case study"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-8">
          <h3 className="mb-4 font-display text-2xl font-medium text-bone-50">{project.title}</h3>

          <p className="mb-8 text-sm leading-relaxed text-bone-300">{project.description}</p>

          {/* Case study sections */}
          <div className="mb-8 space-y-6">
            {project.caseStudy.map((section, i) => (
              <div key={i} className="border-l-2 border-lavender-400/20 pl-4">
                <h4 className="mb-2 font-mono text-xs uppercase tracking-widest text-lavender-200">
                  {section.heading}
                </h4>
                <p className="text-sm leading-relaxed text-bone-200">{section.body}</p>
              </div>
            ))}
          </div>

          {/* Technologies */}
          <div className="mb-6">
            <h4 className="mb-3 font-mono text-xs uppercase tracking-widest text-bone-400">Technologies</h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="border border-hairline bg-ink-800/50 px-2.5 py-1 font-mono text-xs text-bone-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Source link */}
          <div className="flex items-center border-t border-hairline pt-4">
            {project.sourceUrl && (
              <a
                href={project.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 font-mono text-sm text-bone-200 transition-colors hover:text-lavender-200"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                View source
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
