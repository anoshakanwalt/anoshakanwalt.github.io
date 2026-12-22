import { MapPin, GraduationCap } from 'lucide-react';
import { profile, timeline } from '@/data/portfolio';
import { useInView } from '@/hooks/useInView';

export function About() {
  const [ref, inView] = useInView<HTMLDivElement>();

  return (
    <section id="about" className="relative border-t border-hairline py-24 lg:py-32">
      <div className="grid-bg absolute inset-0 opacity-30" />

      <div ref={ref} className="relative mx-auto max-w-6xl px-6 lg:px-8">
        {/* Section header */}
        <div className={`mb-16 flex items-end justify-between ${inView ? 'animate-fade-in' : 'opacity-0'}`}>
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-12 bg-lavender-400/40" />
              <span className="section-label">01 — About</span>
            </div>
            <h2 className="font-display text-3xl font-medium tracking-tight text-bone-50 sm:text-4xl">
              The student behind the screen.
            </h2>
          </div>
        </div>

        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          {/* Left: intro */}
          <div className={`space-y-6 ${inView ? 'animate-fade-in' : 'opacity-0'}`} style={{ animationDelay: '0.1s' }}>
            <div className="flex flex-wrap items-center gap-4 font-mono text-sm text-bone-400">
              <span className="flex items-center gap-1.5">
                <GraduationCap className="h-4 w-4 text-lavender-300" />
                {profile.role}
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-lavender-300" />
                {profile.location}
              </span>
            </div>

            <p className="text-lg leading-relaxed text-bone-200">{profile.about}</p>

            <div className="flex items-center gap-3 pt-2">
              <span className="h-px w-8 bg-lavender-400/30" />
              <span className="font-mono text-sm text-lavender-200">{profile.university}</span>
            </div>
          </div>

          {/* Right: timeline */}
          <div className={`relative ${inView ? 'animate-fade-in' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
            <div className="mb-6 flex items-center gap-3">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-bone-400">Learning Timeline</span>
              <span className="h-px flex-1 bg-hairline" />
            </div>

            <div className="relative space-y-8 before:absolute before:left-[7px] before:top-2 before:h-full before:w-px before:bg-gradient-to-b before:from-lavender-400/70 before:via-lavender-400/55 before:to-lavender-400/30">
              {timeline.map((entry, i) => (
                <TimelineNode key={i} entry={entry} index={i} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TimelineNode({ entry, index }: { entry: (typeof timeline)[0]; index: number }) {
  const statusDot =
    entry.status === 'completed'
      ? 'bg-lavender-400 border-lavender-200'
      : entry.status === 'current'
        ? 'bg-lavender-300 border-bone-50 ring-2 ring-lavender-400/20'
        : 'bg-ink-700 border-bone-400/40';

  return (
    <div
      className="relative pl-8 transition-all duration-500"
      style={{ animationDelay: `${0.3 + index * 0.1}s` }}
    >
      <span
        className={`absolute left-0 top-1.5 h-3.5 w-3.5 rounded-full border-2 transition-all ${statusDot}`}
      />
      <div className="mb-1 flex items-baseline gap-3">
        <span className="font-mono text-sm font-medium text-lavender-200">{entry.year}</span>
        {entry.status === 'current' && (
          <span className="font-mono text-[10px] uppercase tracking-widest text-lavender-300">
            ◆ Current
          </span>
        )}
      </div>
      <h3 className="mb-1.5 text-base font-medium text-bone-100">{entry.title}</h3>
      <p className="text-sm leading-relaxed text-bone-300">{entry.description}</p>
    </div>
  );
}
