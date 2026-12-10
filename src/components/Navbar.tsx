import { useEffect, useState } from 'react';
import { Menu, X, Github, Sun, Moon } from 'lucide-react';
import { profile, navLinks } from '@/data/portfolio';
import { useTheme } from '@/hooks/useTheme';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [theme, toggleTheme] = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-ink-950/80 backdrop-blur-md border-b border-hairline'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 lg:px-8">
        {/* Monogram */}
        <a
          href="#home"
          className="group flex items-center gap-2.5"
          aria-label="Home"
        >
          <span className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-lavender-400/30 bg-lavender-400/5 transition-colors duration-200 group-hover:border-lavender-400/50">
            <img
              src={profile.photo}
              alt={profile.name}
              className="h-full w-full rounded-full object-cover object-top"
            />
          </span>
          <span className="font-mono text-sm text-bone-200 transition-colors group-hover:text-bone-50">
            {profile.name.toLowerCase().replace(/\s+/g, '_')}
          </span>
        </a>

        {/* Desktop nav */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-sm text-bone-300 transition-colors duration-200 hover:text-lavender-200"
            >
              {link.label}
            </a>
          ))}
          {profile.contact.github ? (
            <a
              href={profile.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 font-mono text-sm text-bone-300 transition-colors duration-200 hover:text-lavender-200"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
          ) : (
            <span className="flex items-center gap-1.5 font-mono text-sm text-bone-400/50">
              <Github className="h-4 w-4" />
              GitHub
            </span>
          )}
          <button
            onClick={toggleTheme}
            className="flex h-8 w-8 items-center justify-center border border-hairline text-bone-300 transition-colors duration-200 hover:border-lavender-400/40 hover:text-lavender-200"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={toggleTheme}
            className="flex h-10 w-10 items-center justify-center text-bone-200"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
          <button
            className="flex h-10 w-10 items-center justify-center text-bone-200"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden">
          <div className="flex flex-col gap-1 border-t border-hairline bg-ink-950/95 px-6 py-6 backdrop-blur-md">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 font-mono text-base text-bone-200 transition-colors hover:text-lavender-200"
              >
                {link.label}
              </a>
            ))}
            {profile.contact.github ? (
              <a
                href={profile.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 py-3 font-mono text-base text-bone-200 transition-colors hover:text-lavender-200"
              >
                <Github className="h-5 w-5" />
                GitHub
              </a>
            ) : (
              <span className="flex items-center gap-2 py-3 font-mono text-base text-bone-400/50">
                <Github className="h-5 w-5" />
                GitHub
              </span>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
