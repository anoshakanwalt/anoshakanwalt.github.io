import { Mail, Github, Linkedin, Briefcase, Users } from 'lucide-react';
import { profile } from '@/data/portfolio';
import { useInView } from '@/hooks/useInView';

export function Contact() {
  const [ref, inView] = useInView<HTMLDivElement>();

  return (
    <section id="contact" className="relative overflow-hidden border-t border-hairline py-24 lg:py-32">
      <div className="grid-bg absolute inset-0 opacity-30" />
      <div className="ambient-glow-bottom absolute inset-0" />

      <div ref={ref} className="relative mx-auto max-w-6xl px-6 lg:px-8">
        <div className={`mb-16 ${inView ? 'animate-fade-in' : 'opacity-0'}`}>
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-12 bg-lavender-400/40" />
            <span className="section-label">06 — Contact</span>
          </div>
          <h2 className="font-display text-3xl font-medium tracking-tight text-bone-50 sm:text-4xl">
            Let's build something together.
          </h2>
          <p className="mt-4 max-w-2xl text-bone-300">
            Open to internship opportunities, collaborations, and conversations about software, data, and ideas.
          </p>
        </div>

        <div className="grid gap-px border border-hairline bg-hairline sm:grid-cols-2">
          {/* Internship */}
          <div className={`bg-ink-850/60 p-8 ${inView ? 'animate-fade-in' : 'opacity-0'}`} style={{ animationDelay: '0.15s' }}>
            <div className="mb-5 flex h-12 w-12 items-center justify-center border border-lavender-400/20 bg-lavender-400/5 text-lavender-200">
              <Briefcase className="h-6 w-6" />
            </div>
            <h3 className="mb-2 font-display text-lg font-medium text-bone-50">Internship Opportunities</h3>
            <p className="text-sm leading-relaxed text-bone-300">
              Seeking a hands-on internship where I can contribute, learn from experienced engineers, and grow. If
              you're hiring or know of an opportunity, I'd love to hear from you.
            </p>
          </div>

          {/* Collaborations */}
          <div className={`bg-ink-850/60 p-8 ${inView ? 'animate-fade-in' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
            <div className="mb-5 flex h-12 w-12 items-center justify-center border border-lavender-400/20 bg-lavender-400/5 text-lavender-200">
              <Users className="h-6 w-6" />
            </div>
            <h3 className="mb-2 font-display text-lg font-medium text-bone-50">Collaborations</h3>
            <p className="text-sm leading-relaxed text-bone-300">
              Interested in working together on a project, a hackathon, or an open-source contribution? Always happy to
              connect and explore ideas.
            </p>
          </div>
        </div>

        {/* Contact links */}
        <div className={`mt-12 ${inView ? 'animate-fade-in' : 'opacity-0'}`} style={{ animationDelay: '0.25s' }}>
          <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            {profile.contact.email ? (
              <a
                href={`mailto:${profile.contact.email}`}
                className="group flex items-center gap-3 border border-hairline bg-ink-850/60 px-6 py-4 transition-all duration-200 hover:border-lavender-400/30 hover:bg-ink-800/60"
              >
                <Mail className="h-5 w-5 text-lavender-200" />
                <div>
                  <span className="block font-mono text-xs uppercase tracking-widest text-bone-400">Email</span>
                  <span className="font-mono text-sm text-bone-100 group-hover:text-lavender-100">{profile.contact.email}</span>
                </div>
              </a>
            ) : (
              <div className="flex items-center gap-3 border border-hairline bg-ink-850/40 px-6 py-4 opacity-50">
                <Mail className="h-5 w-5 text-bone-400" />
                <div>
                  <span className="block font-mono text-xs uppercase tracking-widest text-bone-400">Email</span>
                  <span className="font-mono text-sm text-bone-400">Add your email in portfolio.ts</span>
                </div>
              </div>
            )}

            {profile.contact.github ? (
              <a
                href={profile.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 border border-hairline bg-ink-850/60 px-6 py-4 transition-all duration-200 hover:border-lavender-400/30 hover:bg-ink-800/60"
              >
                <Github className="h-5 w-5 text-lavender-200" />
                <div>
                  <span className="block font-mono text-xs uppercase tracking-widest text-bone-400">GitHub</span>
                  <span className="font-mono text-sm text-bone-100 group-hover:text-lavender-100">View repositories</span>
                </div>
              </a>
            ) : (
              <div className="flex items-center gap-3 border border-hairline bg-ink-850/40 px-6 py-4 opacity-50">
                <Github className="h-5 w-5 text-bone-400" />
                <div>
                  <span className="block font-mono text-xs uppercase tracking-widest text-bone-400">GitHub</span>
                  <span className="font-mono text-sm text-bone-400">Add your GitHub URL</span>
                </div>
              </div>
            )}

            {profile.contact.linkedin ? (
              <a
                href={profile.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 border border-hairline bg-ink-850/60 px-6 py-4 transition-all duration-200 hover:border-lavender-400/30 hover:bg-ink-800/60"
              >
                <Linkedin className="h-5 w-5 text-lavender-200" />
                <div>
                  <span className="block font-mono text-xs uppercase tracking-widest text-bone-400">LinkedIn</span>
                  <span className="font-mono text-sm text-bone-100 group-hover:text-lavender-100">Connect with me</span>
                </div>
              </a>
            ) : (
              <div className="flex items-center gap-3 border border-hairline bg-ink-850/40 px-6 py-4 opacity-50">
                <Linkedin className="h-5 w-5 text-bone-400" />
                <div>
                  <span className="block font-mono text-xs uppercase tracking-widest text-bone-400">LinkedIn</span>
                  <span className="font-mono text-sm text-bone-400">Add your LinkedIn URL</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
