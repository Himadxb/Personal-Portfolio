import { useState, useEffect, useRef } from 'react';
import { Sun, Moon, Monitor, Menu, X } from 'lucide-react';
import { useTheme, type ThemeChoice } from '../context/ThemeContext';
import { cn } from '../lib/utils';

const NAV_LINKS = [
  { label: 'Experience', href: '#experience' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Security Lab', href: '#lab' },
  { label: 'Research', href: '#research' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certifications', href: '#awards' },
  { label: 'Education', href: '#education' },
  { label: 'Leadership', href: '#volunteering' },
  { label: 'Contact', href: '#contact' },
  { label: 'Security portfolio', href: 'https://rajab-soc.vercel.app/' },
];
const PRIMARY = ['#experience', '#research', '#projects', '#contact', 'https://rajab-soc.vercel.app/'];
const isExt = (href: string) => href.startsWith('http');
const extProps = { target: '_blank', rel: 'noopener noreferrer' } as const;
const SECTION_IDS = ['home', ...NAV_LINKS.filter((l) => !isExt(l.href)).map((l) => l.href.slice(1))];

const THEMES: { value: ThemeChoice; label: string; Icon: typeof Sun }[] = [
  { value: 'system', label: 'System', Icon: Monitor },
  { value: 'light', label: 'Light', Icon: Sun },
  { value: 'dark', label: 'Dark', Icon: Moon },
];

const ThemeSwitch = ({ className }: { className?: string }) => {
  const { choice, setChoice } = useTheme();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const next = (i + d + THEMES.length) % THEMES.length;
    setChoice(THEMES[next].value);
    refs.current[next]?.focus();
  };
  return (
    <div role="radiogroup" aria-label="Colour theme" className={cn('inline-flex items-center rounded-md border border-line p-0.5 bg-surface', className)}>
      {THEMES.map(({ value, label, Icon }, i) => {
        const on = choice === value;
        return (
          <button
            key={value}
            ref={(el) => { refs.current[i] = el; }}
            role="radio"
            aria-checked={on}
            tabIndex={on ? 0 : -1}
            title={`${label} theme`}
            onClick={() => setChoice(value)}
            onKeyDown={(e) => onKey(e, i)}
            className={cn(
              'inline-flex items-center justify-center w-9 h-9 rounded-[5px] transition-colors',
              on ? 'bg-sunken text-ink' : 'text-subtle hover:text-ink'
            )}
          >
            <Icon className="w-4 h-4" aria-hidden="true" />
            <span className="sr-only">{label} theme</span>
          </button>
        );
      })}
    </div>
  );
};

export const Navbar = () => {
  const [active, setActive] = useState('#home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        let current = 'home';
        for (const id of SECTION_IDS) {
          const el = document.getElementById(id);
          if (el && el.getBoundingClientRect().top <= 120) current = id;
        }
        setActive(`#${current}`);
        setScrolled(window.scrollY > 8);
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setMenuOpen(false); menuBtn.current?.focus(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const go = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    setActive(href);
    setMenuOpen(false);
    const el = document.querySelector<HTMLElement>(href);
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    history.replaceState(null, '', href === '#home' ? location.pathname : href);
  };

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-md focus:bg-brand focus:text-onbrand"
      >
        Skip to content
      </a>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 bg-canvas/90 backdrop-blur border-b transition-colors',
          scrolled || menuOpen ? 'border-line' : 'border-transparent'
        )}
      >
        <div className="max-w-6xl mx-auto px-4 md:px-8 flex items-center justify-between gap-4 h-16">
          <a href="#home" onClick={(e) => go(e, '#home')} className="font-semibold text-[15px] text-ink tracking-tight">
            Rajab Shahzad
          </a>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-6">
              {NAV_LINKS.filter((l) => PRIMARY.includes(l.href)).map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    {...(isExt(href) ? extProps : { onClick: (e: React.MouseEvent) => go(e, href) })}
                    aria-current={active === href ? 'location' : undefined}
                    className={cn(
                      'relative py-5 text-sm transition-colors',
                      active === href ? 'text-ink font-medium after:absolute after:left-0 after:right-0 after:bottom-3 after:h-[2px] after:bg-brand' : 'text-ink-2 hover:text-ink'
                    )}
                  >
                    {label}{isExt(href) && <span className="sr-only"> (opens in a new tab)</span>}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <ThemeSwitch className="hidden sm:inline-flex" />
            <button
              ref={menuBtn}
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="site-menu"
              className="inline-flex items-center gap-2 h-10 px-3 rounded-md border border-line bg-surface text-sm text-ink hover:border-ink-2 transition-colors"
            >
              {menuOpen ? <X className="w-4 h-4" aria-hidden="true" /> : <Menu className="w-4 h-4" aria-hidden="true" />}
              <span>{menuOpen ? 'Close' : 'Sections'}</span>
            </button>
          </div>
        </div>

        <nav
          id="site-menu"
          aria-label="All sections"
          hidden={!menuOpen}
          className="border-t border-line bg-canvas"
        >
          <div className="max-w-6xl mx-auto px-4 md:px-8 py-4 max-h-[75dvh] overflow-y-auto">
            <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-6">
              {NAV_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    {...(isExt(href) ? extProps : { onClick: (e: React.MouseEvent) => go(e, href) })}
                    aria-current={active === href ? 'location' : undefined}
                    className={cn(
                      'flex items-center min-h-[44px] text-[15px] border-b border-line',
                      active === href ? 'text-brand font-medium' : 'text-ink-2 hover:text-ink'
                    )}
                  >
                    {label}{isExt(href) && <span className="sr-only"> (opens in a new tab)</span>}
                  </a>
                </li>
              ))}
            </ul>
            <div className="sm:hidden mt-4 flex items-center justify-between">
              <span className="text-sm text-subtle">Theme</span>
              <ThemeSwitch />
            </div>
          </div>
        </nav>
      </header>
    </>
  );
};
