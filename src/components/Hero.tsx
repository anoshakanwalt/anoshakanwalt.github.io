import { useEffect, useState } from 'react';
import { ArrowRight, ArrowDown, Mail } from 'lucide-react';
import { profile } from '@/data/portfolio';

const TERMINAL_LINES = [
  { text: '$ whoami', className: 'text-lavender-300' },
  { text: 'cs_student @ effat university', className: 'text-bone-100' },
  { text: '$ cat focus.txt', className: 'text-lavender-300' },
  { text: '> software development', className: 'text-bone-200' },
  { text: '> data & algorithms', className: 'text-bone-200' },
  { text: '> real-world problem solving', className: 'text-bone-200' },
  { text: '$ echo "building beyond the classroom"', className: 'text-lavender-300' },
  { text: 'building beyond the classroom', className: 'text-emerald-300' },
];

export function Hero() {
  const [visibleLines, setVisibleLines] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVisibleLines(TERMINAL_LINES.length);
      return;
    }
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setVisibleLines(i);
      if (i >= TERMINAL_LINES.length) clearInterval(interval);
    }, 280);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24"
    >
      {/* Background layers */}
      <div className="grid-bg absolute inset-0 opacity-60" />
      <div className="ambient-glow absolute inset-0" />

      {/* Ambient corner glows */}
      <div className="absolute -left-40 top-1/4 h-96 w-96 rounded-full bg-lavender-400/20 blur-[120px]" />
      <div className="absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-lavender-400/15 blur-[100px]" />

      <div className="relative mx-auto grid w-full max-w-6xl gap-16 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:px-8">
        {/* Left: text */}
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <span className="h-px w-12 bg-lavender-400/40" />
            <span className="section-label">{profile.university}</span>
          </div>

          <h1 className="font-display text-4xl font-medium leading-[1.05] tracking-tightest text-bone-50 text-balance sm:text-5xl lg:text-6xl">
            Building beyond
            <br />
            the classroom.
          </h1>

          <p className="max-w-md text-lg leading-relaxed text-bone-300 text-balance">
            {profile.heroSubtitle}
          </p>

          <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#projects"
              className="group inline-flex items-center justify-center gap-2 border border-lavender-400/30 bg-lavender-400/10 px-6 py-3 font-mono text-sm text-lavender-100 transition-all duration-200 hover:bg-lavender-400/20 hover:border-lavender-400/50"
            >
              Explore my work
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-2 border border-bone-400/15 px-6 py-3 font-mono text-sm text-bone-200 transition-all duration-200 hover:border-bone-400/30 hover:text-bone-50"
            >
              <Mail className="h-4 w-4" />
              Get in touch
            </a>
          </div>
        </div>

        {/* Right: terminal visual */}
        <div className="relative">
          <TerminalVisual visibleLines={visibleLines} />

          {/* Decorative SVG architecture lines */}
          <svg
            className="pointer-events-none absolute -right-8 -top-8 hidden h-32 w-32 opacity-30 lg:block"
            viewBox="0 0 100 100"
            fill="none"
            aria-hidden="true"
          >
            <rect x="10" y="10" width="80" height="80" stroke="rgba(154,130,191,0.4)" strokeWidth="0.5" />
            <rect x="20" y="20" width="60" height="60" stroke="rgba(154,130,191,0.25)" strokeWidth="0.5" />
            <rect x="30" y="30" width="40" height="40" stroke="rgba(154,130,191,0.15)" strokeWidth="0.5" />
            <line x1="10" y1="10" x2="90" y2="90" stroke="rgba(154,130,191,0.2)" strokeWidth="0.3" />
            <line x1="90" y1="10" x2="10" y2="90" stroke="rgba(154,130,191,0.2)" strokeWidth="0.3" />
          </svg>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-bone-400/60 transition-colors hover:text-lavender-200 md:flex"
        aria-label="Scroll to about"
      >
        <span className="font-mono text-xs uppercase tracking-widest">Scroll</span>
        <ArrowDown className="h-4 w-4 animate-float" />
      </a>
    </section>
  );
}

function TerminalVisual({ visibleLines }: { visibleLines: number }) {
  return (
    <div className="relative border border-hairline bg-ink-900/80 backdrop-blur-sm shadow-2xl">
      {/* Title bar */}
      <div className="flex items-center justify-between border-b border-hairline px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-bone-400/30" />
          <span className="h-2.5 w-2.5 rounded-full bg-bone-400/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-bone-400/15" />
        </div>
        <span className="font-mono text-xs text-bone-400">~/portfolio — zsh</span>
      </div>

      {/* Terminal body */}
      <div className="grid-bg-fine min-h-[280px] p-5 font-mono text-sm leading-relaxed">
        {TERMINAL_LINES.slice(0, visibleLines).map((line, i) => (
          <div key={i} className={line.className}>
            {line.text}
          </div>
        ))}
        {visibleLines < TERMINAL_LINES.length && (
          <div className="mt-1 inline-block h-4 w-2 bg-lavender-300 animate-blink" />
        )}
      </div>
    </div>
  );
}
