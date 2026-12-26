import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
  appointmentCount: number;
  onBookClick: () => void;
}

const NAV_LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#doctors', label: 'Doctors' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#appointments', label: 'Appointments' },
];

export function Navbar({ isDark, onToggleTheme, appointmentCount, onBookClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#D5E3F0] bg-white/95 backdrop-blur-md dark:border-[#1E3A5F] dark:bg-[#071324]/95">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-tight text-[#0B1F3A] whitespace-nowrap shrink-0 dark:text-[#F1F6FB]"
        >
          Harborview Dental
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 text-sm font-medium text-[#475D75] md:flex dark:text-[#9CB3CC]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#0B1F3A] dark:hover:text-white"
            >
              {link.label}
              {link.href === '#appointments' && appointmentCount > 0 && (
                <span className="ml-1.5 font-mono text-xs text-[#2B7CB3] tabular-nums dark:text-[#68B8EA]">
                  ({appointmentCount})
                </span>
              )}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-[#2B7CB3] transition-transform duration-150 group-hover:scale-x-100 dark:bg-[#68B8EA]"
              />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#D5E3F0] text-[#0B1F3A] transition-colors hover:bg-[#EAF3FB] dark:border-[#1E3A5F] dark:text-[#CBE7FA] dark:hover:bg-[#112B4F]"
          >
            {isDark ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
          </button>

          <button
            type="button"
            onClick={onBookClick}
            className="hidden h-10 items-center justify-center rounded-lg bg-[#0B1F3A] px-4 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#16345C] sm:inline-flex dark:bg-[#68B8EA] dark:text-[#071324] dark:hover:bg-[#8ACAF1]"
          >
            Book Visit
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#D5E3F0] text-[#0B1F3A] transition-colors hover:bg-[#EAF3FB] md:hidden dark:border-[#1E3A5F] dark:text-[#F1F6FB] dark:hover:bg-[#112B4F]"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#D5E3F0] bg-white px-4 py-4 md:hidden dark:border-[#1E3A5F] dark:bg-[#0D1E36]"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center justify-between rounded-lg px-3 text-sm font-medium text-[#0B1F3A] transition-colors hover:bg-[#EAF3FB] dark:text-[#F1F6FB] dark:hover:bg-[#132946]"
              >
                <span>{link.label}</span>
                {link.href === '#appointments' && appointmentCount > 0 && (
                  <span className="font-mono text-xs text-[#2B7CB3] tabular-nums dark:text-[#68B8EA]">
                    {appointmentCount} saved
                  </span>
                )}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onBookClick();
              }}
              className="mt-2 flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#0B1F3A] px-4 text-sm font-medium text-white transition-colors hover:bg-[#16345C] dark:bg-[#68B8EA] dark:text-[#071324] dark:hover:bg-[#8ACAF1]"
            >
              Book Visit
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
