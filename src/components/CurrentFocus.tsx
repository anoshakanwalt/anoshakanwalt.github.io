import { currentFocus } from '@/data/portfolio';
import { useInView } from '@/hooks/useInView';

export function CurrentFocus() {
  const [ref, inView] = useInView<HTMLDivElement>();

  return (
    <section className="relative border-t border-hairline py-24 lg:py-32">
      <div className="grid-bg absolute inset-0 opacity-30" />

      <div ref={ref} className="relative mx-auto max-w-6xl px-6 lg:px-8">
        <div className={`mb-16 ${inView ? 'animate-fade-in' : 'opacity-0'}`}>
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-12 bg-lavender-400/40" />
            <span className="section-label">05 — Current Focus</span>
          </div>
          <h2 className="font-display text-3xl font-medium tracking-tight text-bone-50 sm:text-4xl">
            What I'm exploring now.
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {currentFocus.map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className={`group relative border border-hairline bg-ink-850/60 p-8 transition-colors duration-300 hover:border-lavender-400/20 ${
                  inView ? 'animate-fade-in' : 'opacity-0'
                }`}
                style={{ animationDelay: `${0.15 + i * 0.1}s` }}
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center border border-lavender-400/20 bg-lavender-400/5 text-lavender-200 transition-colors group-hover:border-lavender-400/35">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mb-2 font-display text-lg font-medium text-bone-50">{item.title}</h3>
                <p className="text-sm leading-relaxed text-bone-300">{item.detail}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
