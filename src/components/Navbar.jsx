import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';

export default function Navbar({ lang, setLang, theme, setTheme, copy, onOpenModal }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: '#services', label: copy.nav.plans },
    { href: '#how-it-works', label: copy.nav.live },
    { href: '#calculator', label: copy.nav.catering },
    { href: '#partners', label: copy.nav.kitchens },
    { href: '#partners', label: copy.nav.riders },
    { href: '#faq', label: copy.nav.faq },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/90 backdrop-blur-md transition-colors">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Ahar Logo + Nav Links */}
        <div className="flex items-center gap-8">
          <a href="#top" className="flex items-center gap-2 focus:outline-none">
            <img
              src={theme === 'dark' ? '/whiteLogo.png' : '/logo.png'}
              alt="Ahar — Food Safety. Our Priority."
              className="h-9 w-auto object-contain"
            />
          </a>

          <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Right: Language Toggle, Theme Toggle, Log In, Primary CTA */}
        <div className="hidden items-center gap-3 md:flex">
          {/* Language Pill (Steadfast style) */}
          <div
            className="inline-flex items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-0.5 text-xs font-semibold"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => setLang('bn')}
              className={`rounded-full px-3 py-1 transition-colors cursor-pointer ${
                lang === 'bn'
                  ? 'bg-[#111827] text-white dark:bg-white dark:text-[#111827]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              বাংলা
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`rounded-full px-3 py-1 transition-colors cursor-pointer ${
                lang === 'en'
                  ? 'bg-[#111827] text-white dark:bg-white dark:text-[#111827]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              EN
            </button>
          </div>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {/* Log In */}
          <button
            type="button"
            onClick={() => onOpenModal('login')}
            className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-muted)] cursor-pointer"
          >
            {copy.nav.login}
          </button>

          {/* Primary CTA (Ahar Amber) */}
          <button
            type="button"
            onClick={() => onOpenModal('subscribe')}
            className="rounded-full bg-[#f59e0b] px-5 py-2 text-sm font-semibold text-[#111827] shadow-sm transition-all hover:bg-[#d97706] hover:text-white active:scale-[0.98] cursor-pointer"
          >
            {copy.nav.cta}
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label="Toggle theme"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-muted)] hover:text-[var(--text-primary)]"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3">
              <div className="inline-flex items-center rounded-full border border-[var(--border-subtle)] p-0.5 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setLang('bn')}
                  className={`rounded-full px-3 py-1 ${lang === 'bn' ? 'bg-[#111827] text-white dark:bg-white dark:text-[#111827]' : ''}`}
                >
                  বাংলা
                </button>
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  className={`rounded-full px-3 py-1 ${lang === 'en' ? 'bg-[#111827] text-white dark:bg-white dark:text-[#111827]' : ''}`}
                >
                  EN
                </button>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenModal('login');
                  }}
                  className="rounded-full border border-[var(--border-subtle)] px-4 py-2 text-xs font-semibold"
                >
                  {copy.nav.login}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenModal('subscribe');
                  }}
                  className="rounded-full bg-[#f59e0b] px-4 py-2 text-xs font-semibold text-[#111827]"
                >
                  {copy.nav.cta}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
