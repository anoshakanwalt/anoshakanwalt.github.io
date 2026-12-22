import { Github, Linkedin } from 'lucide-react';
import { profile, navLinks } from '@/data/portfolio';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-hairline bg-ink-950">
      <div className="ambient-glow-bottom absolute inset-0" />

      <div className="relative mx-auto max-w-6xl px-6 py-12 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          {/* Monogram + name */}
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full border border-lavender-400/30 bg-lavender-400/5">
              <img
                src={profile.photo}
                alt={profile.name}
                className="h-full w-full rounded-full object-cover object-top"
              />
            </span>
            <div>
              <p className="font-mono text-sm text-bone-100">{profile.name}</p>
              <p className="font-mono text-xs text-bone-400">
                {profile.role} — {profile.university}
              </p>
            </div>
          </div>

          {/* Quick links */}
          <div className="flex flex-wrap items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-mono text-sm text-bone-300 transition-colors hover:text-lavender-200"
              >
                {link.label}
              </a>
            ))}
            {profile.contact.github && (
              <a
                href={profile.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-bone-300 transition-colors hover:text-lavender-200"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </a>
            )}
            {profile.contact.linkedin && (
              <a
                href={profile.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-bone-300 transition-colors hover:text-lavender-200"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            )}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col gap-2 border-t border-hairline pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-xs text-bone-400">
            &copy; {year} {profile.name}. All rights reserved.
          </p>
          <p className="font-mono text-xs text-bone-400/60">
            Built with React, TypeScript & Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  );
}
