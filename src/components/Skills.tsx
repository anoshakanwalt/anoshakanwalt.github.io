import { skillCategories } from '@/data/portfolio';
import { useInView } from '@/hooks/useInView';

export function Skills() {
  const [ref, inView] = useInView<HTMLDivElement>();

  return (
    <section id="skills" className="relative border-t border-hairline py-24 lg:py-32">
      <div className="grid-bg absolute inset-0 opacity-30" />

      <div ref={ref} className="relative mx-auto max-w-6xl px-6 lg:px-8">
        {/* Header */}
        <div className={`mb-16 ${inView ? 'animate-fade-in' : 'opacity-0'}`}>
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-12 bg-lavender-400/40" />
            <span className="section-label">04 — Skills</span>
          </div>
          <h2 className="font-display text-3xl font-medium tracking-tight text-bone-50 sm:text-4xl">
            Tools I work with.
          </h2>
          <p className="mt-4 max-w-2xl text-bone-300">
            A straightforward list of what I've used and learned — no invented proficiency percentages.
          </p>
        </div>

        {/* Grid */}
        <div className="grid gap-px border border-hairline bg-hairline sm:grid-cols-2">
          {skillCategories.map((category, i) => {
            const Icon = category.icon;
            const isTrailingOdd =
              skillCategories.length % 2 !== 0 && i === skillCategories.length - 1;
            return (
              <div
                key={category.label}
                className={`group bg-ink-850/60 p-8 transition-colors duration-300 hover:bg-ink-800/60 ${
                  isTrailingOdd ? 'sm:col-span-2' : ''
                } ${inView ? 'animate-fade-in' : 'opacity-0'}`}
                style={{ animationDelay: `${0.15 + i * 0.1}s` }}
              >
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center border border-lavender-400/20 bg-lavender-400/5 text-lavender-200 transition-colors group-hover:border-lavender-400/35">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-lg font-medium text-bone-50">{category.label}</h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="border border-hairline bg-ink-900/40 px-3 py-1.5 font-mono text-sm text-bone-200 transition-all duration-200 hover:border-lavender-400/25 hover:text-lavender-100"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
