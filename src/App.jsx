import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Bike,
  CalendarClock,
  ChefHat,
  ChevronDown,
  Clock,
  MapPin,
  Phone,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  Store,
  UtensilsCrossed,
} from 'lucide-react';
import Navbar from './components/Navbar';
import { AnimatedDeliveryRoad, HeroMealIllustration } from './components/HeroScene';
import MealPlanCalculator from './components/MealPlanCalculator';
import ActionModal from './components/ActionModal';
import { COPY } from './data/content';

export default function App() {
  const [lang, setLang] = useState('en');
  const [theme, setTheme] = useState('light');
  const [searchQuery, setSearchQuery] = useState('');
  const [openFaq, setOpenFaq] = useState(0);
  const [modal, setModal] = useState(null);

  const copy = COPY[lang];

  // Sync dark mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  // Smooth scroll reveal via IntersectionObserver (low threshold so no section stays blank)
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.reveal-section'));
    const revealVisible = () => {
      els.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight + 80) {
          el.classList.add('is-visible');
        }
      });
    };

    revealVisible();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '0px 0px 80px 0px' }
    );
    els.forEach((el) => observer.observe(el));
    window.addEventListener('scroll', revealVisible, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', revealVisible);
    };
  }, []);

  const handleHeroSearch = (e) => {
    e.preventDefault();
    setModal({ type: 'search', query: searchQuery.trim() || 'Mirpur, Dhaka' });
  };

  const serviceIcons = [Sparkles, Clock, UtensilsCrossed, CalendarClock];
  const pillarIcons = [Sparkles, ShieldCheck, Bike, SlidersHorizontal];

  return (
    <div id="top" className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <Navbar
        lang={lang}
        setLang={setLang}
        theme={theme}
        setTheme={setTheme}
        copy={copy}
        onOpenModal={(type) => setModal({ type })}
      />

      {/* HERO SECTION (Steadfast-inspired layout + Ahar identity) */}
      <section className="hero-diagonal-grid relative overflow-hidden pt-10 sm:pt-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left Column */}
            <div className="lg:col-span-7">
              <h1 className="font-display text-4xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
                {copy.hero.titleStart}
                <br />
                <span className="text-[#e58e00] dark:text-[#fbbf24]">
                  {copy.hero.titleAccent}
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
                {copy.hero.subtitle}
              </p>

              {/* Floating Pill Search Bar */}
              <form
                onSubmit={handleHeroSearch}
                className="mt-8 flex max-w-xl items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1.5 shadow-[0_10px_30px_rgba(17,24,39,0.06)] transition-shadow focus-within:shadow-[0_12px_36px_rgba(245,158,11,0.14)]"
              >
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={copy.hero.placeholder}
                  aria-label="Search Dhaka area or order code"
                  className="min-w-0 flex-1 bg-transparent px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none sm:px-5"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-full bg-[#f59e0b] px-5 py-2.5 text-sm font-bold text-[#111827] transition-all hover:bg-[#d97706] hover:text-white active:scale-[0.98] sm:px-7 cursor-pointer"
                >
                  {copy.hero.searchBtn}
                </button>
              </form>

              <p className="mt-3 text-xs text-[var(--text-muted)]">
                {copy.hero.helper}{' '}
                <button
                  type="button"
                  onClick={() => setModal({ type: 'kitchen' })}
                  className="font-semibold text-[var(--text-primary)] underline decoration-[#f59e0b] underline-offset-4 hover:text-[#d97706] cursor-pointer"
                >
                  {copy.hero.helperLink}
                </button>
              </p>

              {/* 3 Stat Pills (Steadfast style) */}
              <div className="mt-7 flex flex-wrap gap-3">
                {copy.hero.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 text-xs shadow-2xs"
                  >
                    <span className="font-bold text-[var(--text-primary)]">{stat.value}</span>
                    <span className="text-[var(--text-secondary)]">{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Floating Illustration + Live Status Card */}
            <div className="lg:col-span-5">
              <HeroMealIllustration
                statusBadge={copy.hero.statusBadge}
                statusSub={copy.hero.statusSub}
                deals={copy.hero.deals}
              />
            </div>
          </div>
        </div>

        {/* Signature Animated Delivery Road */}
        <AnimatedDeliveryRoad />
      </section>

      {/* 4 MEAL MODES GRID */}
      <section id="services" className="reveal-section py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#16a34a]">
              {copy.services.eyebrow}
            </span>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              {copy.services.title}
            </h2>
            <p className="mt-3 text-base text-[var(--text-secondary)]">
              {copy.services.subtitle}
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {copy.services.items.map((item, idx) => {
              const Icon = serviceIcons[idx];
              return (
                <div
                  key={item.id}
                  className="group flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#f59e0b]/60 hover:shadow-lg"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#f59e0b]/15 text-[#d97706] dark:text-[#fbbf24]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="rounded-full bg-[var(--bg-muted)] px-2.5 py-1 text-[11px] font-semibold text-[var(--text-secondary)]">
                        {item.badge}
                      </span>
                    </div>
                    <h3 className="font-display mt-5 text-xl font-bold text-[var(--text-primary)]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-[#16a34a]">{item.tagline}</p>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {item.desc}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setModal({ type: 'subscribe' })}
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-[var(--text-primary)] transition-colors group-hover:text-[#d97706] cursor-pointer"
                  >
                    {item.cta}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section
        id="how-it-works"
        className="reveal-section border-y border-[var(--border-subtle)] bg-[var(--bg-surface)] py-12 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#d97706] dark:text-[#fbbf24]">
              {copy.howItWorks.eyebrow}
            </span>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              {copy.howItWorks.title}
            </h2>
            <p className="mt-3 text-base text-[var(--text-secondary)]">
              {copy.howItWorks.subtitle}
            </p>
          </div>

          <div className="relative mt-10 grid gap-6 md:grid-cols-3">
            {/* Subtle connecting line on desktop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-12 right-12 top-11 hidden h-0.5 border-t-2 border-dashed border-[#f59e0b]/35 md:block"
            />
            {copy.howItWorks.steps.map((step, idx) => {
              const StepIcon = [ShieldCheck, SlidersHorizontal, Bike][idx];
              return (
                <div
                  key={step.num}
                  className="group relative rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#f59e0b]/60 hover:shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#f59e0b] text-sm font-extrabold text-[#111827] shadow-xs">
                      {step.num}
                    </span>
                    <StepIcon className="h-5 w-5 text-[#16a34a] transition-transform duration-300 group-hover:scale-110" />
                  </div>
                  <h3 className="font-display mt-5 text-lg font-bold text-[var(--text-primary)]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* INTERACTIVE MEAL PLAN CALCULATOR */}
      <MealPlanCalculator
        copy={copy}
        onSelectPlan={(plan) => setModal({ type: 'subscribe', plan })}
      />

      {/* FOOD SAFETY & TRUST PILLARS */}
      <section className="reveal-section border-y border-[var(--border-subtle)] bg-[var(--bg-surface)] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-[#16a34a]">
              {copy.pillars.eyebrow}
            </span>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              {copy.pillars.title}
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {copy.pillars.items.map((pillar, i) => {
              const Icon = pillarIcons[i];
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-6"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#16a34a]/15 text-[#16a34a]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display mt-4 text-base font-bold text-[var(--text-primary)]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PARTNER ECOSYSTEM (KITCHEN HUB & SMART RIDER) */}
      <section id="partners" className="reveal-section py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Kitchen Hub Card */}
            <div className="flex flex-col justify-between rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8 transition-all hover:border-[#f59e0b]/60">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-[#f59e0b]/15 px-3 py-1 text-xs font-bold text-[#d97706] dark:text-[#fbbf24]">
                  <Store className="h-3.5 w-3.5" />
                  {copy.partners.kitchen.tag}
                </div>
                <h3 className="font-display mt-4 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                  {copy.partners.kitchen.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  {copy.partners.kitchen.desc}
                </p>
              </div>
              <div className="mt-8 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setModal({ type: 'kitchen' })}
                  className="inline-flex items-center gap-2 rounded-full bg-[#111827] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#f59e0b] hover:text-[#111827] dark:bg-white dark:text-[#111827] dark:hover:bg-[#f59e0b] cursor-pointer"
                >
                  {copy.partners.kitchen.cta}
                  <ArrowRight className="h-4 w-4" />
                </button>
                <ChefHat className="h-12 w-12 text-[#f59e0b]/35" />
              </div>
            </div>

            {/* Smart Rider Card */}
            <div className="flex flex-col justify-between rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8 transition-all hover:border-[#16a34a]/60">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-[#16a34a]/15 px-3 py-1 text-xs font-bold text-[#16a34a]">
                  <Bike className="h-3.5 w-3.5" />
                  {copy.partners.rider.tag}
                </div>
                <h3 className="font-display mt-4 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                  {copy.partners.rider.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  {copy.partners.rider.desc}
                </p>
              </div>
              <div className="mt-8 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setModal({ type: 'rider' })}
                  className="inline-flex items-center gap-2 rounded-full bg-[#16a34a] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#15803d] cursor-pointer"
                >
                  {copy.partners.rider.cta}
                  <ArrowRight className="h-4 w-4" />
                </button>
                <Bike className="h-12 w-12 text-[#16a34a]/35" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* APP DOWNLOAD BANNER */}
      <section className="reveal-section pb-12 sm:pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 rounded-3xl bg-[#0a0b0d] p-8 text-white sm:p-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f59e0b]/20 px-3 py-1 text-xs font-semibold text-[#fbbf24]">
                <Smartphone className="h-3.5 w-3.5" />
                {copy.app.eyebrow}
              </span>
              <h2 className="font-display mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                {copy.app.title}
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-base">
                {copy.app.desc}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="https://play.google.com"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-[#f59e0b] px-6 py-3.5 text-sm font-bold text-[#111827] transition-colors hover:bg-[#fbbf24]"
                >
                  {copy.app.playStore}
                </a>
                <span className="rounded-full border border-white/20 px-6 py-3.5 text-sm font-semibold text-zinc-300">
                  {copy.app.appStore}
                </span>
              </div>
            </div>

            {/* Interactive Mini Phone Preview */}
            <div className="lg:col-span-5">
              <div className="mx-auto max-w-[290px] rounded-3xl border border-white/15 bg-[#13171c] p-5 shadow-2xl">
                <div className="flex items-center justify-between">
                  <img src="/whiteLogo.png" alt="Ahar App" className="h-6 w-auto object-contain" />
                  <span className="rounded-full bg-[#16a34a]/20 px-2.5 py-0.5 text-[10px] font-bold text-[#4ade80]">
                    LIVE
                  </span>
                </div>
                <div className="mt-4 rounded-2xl bg-white/5 p-3.5">
                  <p className="text-[11px] font-medium text-zinc-400">Today&apos;s Lunch</p>
                  <p className="mt-0.5 text-sm font-bold text-white">Homestyle Chicken &amp; Rice</p>
                  <div className="mt-2.5 flex items-center justify-between text-xs">
                    <span className="text-[#fbbf24]">Arriving 1:15 PM</span>
                    <span className="text-[#4ade80]">On Time</span>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between rounded-xl border border-white/10 px-3.5 py-2.5 text-xs">
                  <span className="text-zinc-300">Auto-deliver weekdays</span>
                  <span className="inline-flex h-5 w-9 items-center rounded-full bg-[#16a34a] p-0.5">
                    <span className="ml-auto h-4 w-4 rounded-full bg-white" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ ACCORDION */}
      <section
        id="faq"
        className="reveal-section border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] py-12 sm:py-16"
      >
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-[#d97706] dark:text-[#fbbf24]">
              {copy.faq.eyebrow}
            </span>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              {copy.faq.title}
            </h2>
          </div>

          <div className="mt-10 space-y-3">
            {copy.faq.items.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left cursor-pointer"
                  >
                    <span className="text-sm font-semibold text-[var(--text-primary)] sm:text-base">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#f59e0b]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-[var(--border-subtle)] px-6 py-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#0a0b0d] py-14 text-zinc-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-4">
            <div className="md:col-span-2">
              <img
                src="/whiteLogo.png"
                alt="Ahar — Food Safety. Our Priority."
                className="h-10 w-auto object-contain"
              />
              <p className="mt-3 text-sm font-semibold text-[#16a34a]">{copy.footer.tagline}</p>
              <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-zinc-400">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#f59e0b]" />
                {copy.footer.address}
              </p>
              <p className="mt-2 flex items-center gap-2 text-xs text-zinc-400">
                <Phone className="h-4 w-4 shrink-0 text-[#f59e0b]" />
                Hotline: ahar.com.bd
              </p>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                {copy.footer.company}
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm text-zinc-400">
                <li>
                  <a href="#services" className="hover:text-white">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#partners" className="hover:text-white">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-white">
                    Help / FAQ
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setModal({ type: 'kitchen' })}
                    className="hover:text-white cursor-pointer"
                  >
                    Contact Us
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                {copy.footer.policies}
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm text-zinc-400">
                <li>
                  <a href="https://ahar.com.bd" target="_blank" rel="noreferrer" className="hover:text-white">
                    Subscription Policy
                  </a>
                </li>
                <li>
                  <a href="https://ahar.com.bd" target="_blank" rel="noreferrer" className="hover:text-white">
                    Refund / Cancellation Policy
                  </a>
                </li>
                <li>
                  <a href="https://ahar.com.bd" target="_blank" rel="noreferrer" className="hover:text-white">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="https://ahar.com.bd" target="_blank" rel="noreferrer" className="hover:text-white">
                    Terms &amp; Conditions
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 border-t border-white/10 pt-6 text-xs text-zinc-500">
            {copy.footer.copyright}
          </div>
        </div>
      </footer>

      <ActionModal modal={modal} onClose={() => setModal(null)} />
    </div>
  );
}
