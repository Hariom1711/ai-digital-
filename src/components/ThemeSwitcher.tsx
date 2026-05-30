import { useState, useEffect, useRef } from 'react';

type Theme = 'default' | 'sage' | 'saas';

const themes: { id: Theme; label: string; desc: string; dot: string; ring: string }[] = [
  {
    id: 'default',
    label: 'Classic Blue',
    desc: 'Professional & bold',
    dot: 'linear-gradient(135deg,#1a6dcc,#5ba4f0)',
    ring: '#1a6dcc',
  },
  {
    id: 'sage',
    label: 'Sage Green',
    desc: 'Fresh & trustworthy',
    dot: 'linear-gradient(135deg,#2d6a4f,#52b788)',
    ring: '#2d6a4f',
  },
  {
    id: 'saas',
    label: 'Dark SaaS',
    desc: 'Modern & sleek',
    dot: 'linear-gradient(135deg,#7c3aed,#a78bfa)',
    ring: '#7c3aed',
  },
];

function PaletteIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
      <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
      <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
      <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
      <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.042a1.8 1.8 0 0 1 1.877-1.884h2.102c3.147 0 4.248-2.514 4.248-4.524C21 6.503 16.971 2 12 2z" />
    </svg>
  );
}

export default function ThemeSwitcher() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState<Theme>(() => {
    return (localStorage.getItem('theme') as Theme) || 'default';
  });
  const ref = useRef<HTMLDivElement>(null);

  // Apply theme on mount + change
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', current);
    localStorage.setItem('theme', current);
  }, [current]);

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const active = themes.find((t) => t.id === current)!;

  return (
    <div ref={ref} className="relative flex-shrink-0">
      {/* Trigger button */}
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Change theme"
        title="Change theme"
        className="flex items-center gap-2 px-3 py-2 rounded-xl border transition-all duration-200 cursor-pointer"
        style={{
          borderColor: open ? active.ring : 'rgba(203,213,225,0.6)',
          background: open ? `${active.ring}14` : 'transparent',
          color: open ? active.ring : 'var(--color-nav-link)',
          boxShadow: open ? `0 0 0 3px ${active.ring}22` : 'none',
        }}
      >
        <PaletteIcon />
        {/* Active theme dot */}
        <span
          className="w-2.5 h-2.5 rounded-full flex-shrink-0"
          style={{ background: active.dot }}
        />
        <svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          style={{
            transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform 0.25s ease',
          }}
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      {/* Dropdown panel */}
      {open && (
        <div
          className="absolute right-0 top-[calc(100%+10px)] w-56 rounded-2xl border shadow-2xl overflow-hidden z-[300] animate-theme-pop"
          style={{
            background: 'var(--color-page-bg)',
            borderColor: 'var(--color-card-border)',
            boxShadow: '0 16px 48px rgba(0,0,0,0.18), 0 4px 12px rgba(0,0,0,0.08)',
          }}
        >
          {/* Header */}
          <div
            className="px-4 py-3 border-b"
            style={{
              borderColor: 'var(--color-card-border)',
              background: 'var(--color-section-alt)',
            }}
          >
            <p
              className="text-[0.7rem] font-bold tracking-[0.08em] uppercase"
              style={{ color: 'var(--color-accent)' }}
            >
              Choose Theme
            </p>
          </div>

          {/* Theme options */}
          <div className="p-2">
            {themes.map((t) => {
              const isActive = t.id === current;
              return (
                <button
                  key={t.id}
                  onClick={() => { setCurrent(t.id); setOpen(false); }}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all duration-150 cursor-pointer border"
                  style={{
                    background: isActive ? `${t.ring}12` : 'transparent',
                    borderColor: isActive ? `${t.ring}40` : 'transparent',
                  }}
                >
                  {/* Gradient circle */}
                  <span
                    className="w-8 h-8 rounded-full flex-shrink-0 shadow-sm"
                    style={{ background: t.dot }}
                  />
                  <span className="flex flex-col flex-1 min-w-0">
                    <span
                      className="text-[0.85rem] font-semibold leading-tight"
                      style={{ color: isActive ? t.ring : 'var(--color-text-dark)' }}
                    >
                      {t.label}
                    </span>
                    <span
                      className="text-[0.72rem] leading-tight mt-0.5"
                      style={{ color: 'var(--color-text-body)', opacity: 0.7 }}
                    >
                      {t.desc}
                    </span>
                  </span>
                  {/* Check mark */}
                  {isActive && (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={t.ring} strokeWidth="2.5">
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                  )}
                </button>
              );
            })}
          </div>

          {/* Footer hint */}
          <div
            className="px-4 py-2.5 border-t text-center"
            style={{
              borderColor: 'var(--color-card-border)',
              background: 'var(--color-section-alt)',
            }}
          >
            <p
              className="text-[0.68rem]"
              style={{ color: 'var(--color-text-body)', opacity: 0.55 }}
            >
              Preference saved automatically
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
