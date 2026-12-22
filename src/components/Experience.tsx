import { Award, Briefcase, Languages } from 'lucide-react';
import { certifications, experience, languages } from '@/data/portfolio';
import { useInView } from '@/hooks/useInView';

export function Experience() {
  const [ref, inView] = useInView<HTMLDivElement>();

  return (
    <section id="experience" className="relative border-t border-hairline py-24 lg:py-32">
      <div className="grid-bg absolute inset-0 opacity-30" />

      <div ref={ref} className="relative mx-auto max-w-6xl px-6 lg:px-8">
        <div className={`mb-16 ${inView ? 'animate-fade-in' : 'opacity-0'}`}>
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-12 bg-lavender-400/40" />
            <span className="section-label">03 — Experience</span>
          </div>
          <h2 className="font-display text-3xl font-medium tracking-tight text-bone-50 sm:text-4xl">
            Beyond the classroom.
          </h2>
          <p className="mt-4 max-w-2xl text-bone-300">
            Technical community work, writing, and the certifications that have shaped how I learn.
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          <div className={`${inView ? 'animate-fade-in' : 'opacity-0'}`} style={{ animationDelay: '0.15s' }}>
            <div className="mb-6 flex items-center gap-3">
              <Briefcase className="h-4 w-4 text-lavender-300" />
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-bone-400">Experience</span>
              <span className="h-px flex-1 bg-hairline" />
            </div>
            <div className="space-y-8">
              {experience.map((entry) => (
                <article key={`${entry.role}-${entry.organization}`} className="relative border-l border-lavender-400/20 pl-6">
                  <span className="absolute -left-[5px] top-1 h-2.5 w-2.5 rounded-full border border-lavender-200 bg-lavender-400" />
                  <div className="mb-1 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                    <h3 className="font-medium text-bone-50">{entry.role}</h3>
                    <span className="font-mono text-xs text-lavender-200">{entry.period}</span>
                  </div>
                  <p className="mb-2 font-mono text-sm text-bone-300">{entry.organization}</p>
                  <p className="text-sm leading-relaxed text-bone-300">{entry.description}</p>
                </article>
              ))}
            </div>
          </div>

          <div className={`${inView ? 'animate-fade-in' : 'opacity-0'}`} style={{ animationDelay: '0.25s' }}>
            <div className="mb-6 flex items-center gap-3">
              <Award className="h-4 w-4 text-lavender-300" />
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-bone-400">Certifications</span>
              <span className="h-px flex-1 bg-hairline" />
            </div>
            <div className="space-y-4">
              {certifications.map((certification) => (
                <div key={certification.name} className="border border-hairline bg-ink-850/50 p-4 transition-colors hover:border-lavender-400/25">
                  <h3 className="text-sm font-medium text-bone-100">{certification.name}</h3>
                  <div className="mt-1 flex items-center justify-between gap-4 font-mono text-xs text-bone-400">
                    <span>{certification.issuer}</span>
                    <span className="text-lavender-200">{certification.date}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 border-t border-hairline pt-6">
              <div className="mb-4 flex items-center gap-3">
                <Languages className="h-4 w-4 text-lavender-300" />
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-bone-400">Languages</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {languages.map((language) => (
                  <span key={language} className="border border-hairline bg-ink-850/50 px-3 py-1.5 font-mono text-xs text-bone-200">
                    {language}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
