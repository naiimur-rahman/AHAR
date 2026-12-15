import { useEffect, useState } from 'react';
import { Briefcase, CheckCircle2, GraduationCap, Home } from 'lucide-react';

const DEAL_ICONS = {
  student: GraduationCap,
  home: Home,
  corporate: Briefcase,
};

export function HeroMealIllustration({ statusBadge, statusSub, deals }) {
  const [dealIdx, setDealIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setDealIdx((prev) => (prev + 1) % deals.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [deals.length]);

  const activeDeal = deals[dealIdx] || deals[0];
  const DealIcon = DEAL_ICONS[activeDeal.id] || GraduationCap;

  return (
    <div className="relative mx-auto flex h-[330px] w-full max-w-[420px] items-center justify-center sm:h-[370px]">
      {/* Warm Soft Orbital Halo (Unique to Ahar) */}
      <div className="absolute h-64 w-64 rounded-full border border-dashed border-[#f59e0b]/35 sm:h-72 sm:w-72" />
      <div className="absolute h-52 w-52 rounded-full bg-[var(--bg-halo)] transition-colors sm:h-60 sm:w-60" />
      <div className="absolute bottom-8 left-6 h-28 w-28 rounded-full bg-[var(--bg-halo-secondary)] opacity-75 blur-xl" />

      {/* Rotating Floating Deal Pill (Student -> Homestyle -> Corporate) */}
      <div
        key={activeDeal.id}
        className="animate-float-card absolute right-1 top-6 z-20 flex min-w-[178px] items-center gap-2.5 rounded-2xl border border-[#f59e0b]/40 bg-[var(--bg-surface)] px-3.5 py-2.5 shadow-[0_10px_28px_rgba(245,158,11,0.14)] transition-all duration-300 sm:right-2"
      >
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#f59e0b]/15 text-[#d97706] dark:text-[#fbbf24]">
          <DealIcon className="h-4 w-4" />
        </span>
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#d97706] dark:text-[#fbbf24]">
            {activeDeal.tag}
          </p>
          <p className="text-xs font-extrabold text-[var(--text-primary)]">{activeDeal.price}</p>
        </div>
      </div>

      {/* Floating Geometric Meal Illustration (Changes with Active Deal: Bowl / Tiffin / Bento) */}
      <div key={`meal-${activeDeal.id}`} className="animate-float-gentle relative z-10 -mt-4">
        {activeDeal.id === 'student' && (
          <svg
            width="196"
            height="180"
            viewBox="0 0 196 180"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-label="Student budget homestyle meal bowl"
          >
            {/* Rising Steam */}
            <path d="M72 44C72 36 79 32 76 22" stroke="#f59e0b" strokeWidth="3.2" strokeLinecap="round" className="animate-steam-1" />
            <path d="M98 38C98 29 105 25 102 15" stroke="#16a34a" strokeWidth="3.2" strokeLinecap="round" className="animate-steam-2" />
            <path d="M124 44C124 36 131 32 128 22" stroke="#f59e0b" strokeWidth="3.2" strokeLinecap="round" className="animate-steam-3" />
            {/* Steaming Rice & Curry */}
            <path d="M52 86C52 67 72 54 98 54C124 54 144 67 144 86H52Z" fill="#ffffff" stroke="#111827" strokeWidth="3" />
            <circle cx="84" cy="74" r="10" fill="#f59e0b" />
            <circle cx="110" cy="72" r="8" fill="#16a34a" />
            <circle cx="98" cy="64" r="5" fill="#d97706" />
            {/* Chopsticks / Spoon */}
            <line x1="132" y1="48" x2="154" y2="76" stroke="#111827" strokeWidth="4" strokeLinecap="round" className="dark:stroke-zinc-200" />
            <line x1="142" y1="44" x2="160" y2="72" stroke="#d97706" strokeWidth="3.5" strokeLinecap="round" />
            {/* Bowl */}
            <path d="M36 86H160C160 120 133 144 98 144C63 144 36 120 36 86Z" fill="#f59e0b" />
            <path d="M98 86H160C160 120 133 144 98 144V86Z" fill="#d97706" />
            <rect x="32" y="84" width="132" height="10" rx="5" fill="#111827" className="dark:fill-zinc-200" />
            <rect x="72" y="142" width="52" height="8" rx="4" fill="#111827" className="dark:fill-zinc-200" />
            {/* Verified Seal */}
            <circle cx="150" cy="126" r="19" fill="#16a34a" stroke="#ffffff" strokeWidth="3.5" />
            <path d="M142 126.5L147.5 132L159 120.5" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}

        {activeDeal.id === 'home' && (
          <svg
            width="196"
            height="180"
            viewBox="0 0 196 180"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-label="Homestyle 3-tier tiffin carrier"
          >
            {/* Rising Steam */}
            <path d="M76 36C76 28 82 24 80 16" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" className="animate-steam-1" />
            <path d="M118 36C118 28 124 24 122 16" stroke="#16a34a" strokeWidth="3" strokeLinecap="round" className="animate-steam-2" />
            {/* Tiffin Handle & Side Clips */}
            <path d="M68 48C68 35 128 35 128 48" stroke="#111827" strokeWidth="5" strokeLinecap="round" className="dark:stroke-zinc-200" />
            <rect x="52" y="54" width="6" height="90" rx="3" fill="#111827" className="dark:fill-zinc-200" />
            <rect x="138" y="54" width="6" height="90" rx="3" fill="#111827" className="dark:fill-zinc-200" />
            {/* Top Lid */}
            <path d="M60 54C60 46 136 46 136 54H60Z" fill="#111827" className="dark:fill-zinc-200" />
            {/* Tier 1 (Amber) */}
            <rect x="60" y="56" width="76" height="28" rx="6" fill="#f59e0b" stroke="#111827" strokeWidth="2.5" />
            {/* Tier 2 (White/Cream) */}
            <rect x="60" y="86" width="76" height="28" rx="6" fill="#fef3c7" stroke="#111827" strokeWidth="2.5" />
            {/* Tier 3 (Green) */}
            <rect x="60" y="116" width="76" height="28" rx="6" fill="#16a34a" stroke="#111827" strokeWidth="2.5" />
            {/* Verified Seal */}
            <circle cx="146" cy="130" r="19" fill="#16a34a" stroke="#ffffff" strokeWidth="3.5" />
            <path d="M138 130.5L143.5 136L155 124.5" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}

        {activeDeal.id === 'corporate' && (
          <svg
            width="196"
            height="180"
            viewBox="0 0 196 180"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-label="Corporate executive bento meal box"
          >
            {/* Rising Steam */}
            <path d="M74 42C74 34 80 30 78 21" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" className="animate-steam-1" />
            <path d="M98 36C98 28 104 24 102 15" stroke="#16a34a" strokeWidth="3" strokeLinecap="round" className="animate-steam-2" />
            <path d="M122 42C122 34 128 30 126 21" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" className="animate-steam-3" />
            {/* Bento Box Outer Frame */}
            <rect x="34" y="54" width="128" height="90" rx="14" fill="#111827" />
            <rect x="40" y="60" width="116" height="78" rx="10" fill="#ffffff" />
            {/* Compartment 1: Rice */}
            <rect x="46" y="66" width="52" height="66" rx="7" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" />
            <circle cx="72" cy="99" r="16" fill="#ffffff" />
            <circle cx="72" cy="99" r="5" fill="#111827" />
            {/* Compartment 2: Main Curry */}
            <rect x="104" y="66" width="46" height="32" rx="7" fill="#f59e0b" />
            <circle cx="122" cy="82" r="7" fill="#d97706" />
            <circle cx="136" cy="80" r="4" fill="#ffffff" fillOpacity="0.7" />
            {/* Compartment 3: Fresh Salad */}
            <rect x="104" y="102" width="46" height="30" rx="7" fill="#dcfce7" stroke="#16a34a" strokeWidth="2" />
            <circle cx="120" cy="117" r="6" fill="#16a34a" />
            <circle cx="135" cy="117" r="5" fill="#f59e0b" />
            {/* Verified Seal */}
            <circle cx="154" cy="134" r="19" fill="#16a34a" stroke="#ffffff" strokeWidth="3.5" />
            <path d="M146 134.5L151.5 140L163 128.5" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </div>

      {/* Floating Live Status Card (Bottom Left) */}
      <div className="animate-float-card absolute bottom-10 left-0 z-20 flex items-center gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 shadow-[0_12px_32px_rgba(17,24,39,0.08)] sm:left-2">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#16a34a]/15 text-[#16a34a]">
          <CheckCircle2 className="h-5 w-5" />
        </span>
        <div>
          <p className="text-xs font-bold text-[var(--text-primary)]">{statusBadge}</p>
          <p className="text-[11px] font-medium text-[var(--text-muted)]">{statusSub}</p>
        </div>
      </div>
    </div>
  );
}

export function AnimatedDeliveryRoad() {
  return (
    <div className="relative mt-10 w-full overflow-hidden select-none" aria-hidden="true">
      {/* Balanced Scene Row: Cloud Kitchen -> Scooter 1 -> Ahar Hub -> Delivery Van -> Scooter 2 -> Customer */}
      <div className="relative z-10 mx-auto flex max-w-7xl items-end justify-between gap-2 px-4 sm:px-8">
        {/* 1. LEFT: Cloud Kitchen + Chef Cooking */}
        <div className="shrink-0">
          <svg width="142" height="108" viewBox="0 0 150 112" fill="none">
            <rect x="6" y="24" width="104" height="88" rx="6" fill="#111827" />
            <rect x="2" y="12" width="112" height="16" rx="4" fill="#16a34a" />
            <text
              x="58"
              y="23"
              textAnchor="middle"
              fill="#ffffff"
              fontSize="8.5"
              fontWeight="800"
              fontFamily="sans-serif"
            >
              CLOUD KITCHEN
            </text>
            <rect x="16" y="36" width="84" height="44" rx="4" fill="#fef3c7" />
            <rect x="24" y="68" width="38" height="6" rx="2" fill="#1f2937" />
            <path d="M38 68C38 63 43 60 43 56C46 60 48 63 48 68H38Z" fill="#f59e0b" />
            <g className="animate-pan-sizzle" style={{ transformOrigin: '43px 64px' }}>
              <rect x="30" y="57" width="26" height="9" rx="2" fill="#111827" />
              <rect x="56" y="59" width="12" height="3" rx="1.5" fill="#111827" />
              <path d="M38 54C38 49 41 47 40 42" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" className="animate-steam-1" />
              <path d="M47 54C47 49 50 47 49 42" stroke="#16a34a" strokeWidth="2" strokeLinecap="round" className="animate-steam-2" />
            </g>
            {/* Chef */}
            <path d="M72 44C69 44 68 38 73 37C75 34 81 34 83 37C88 38 87 44 84 44H72Z" fill="#ffffff" stroke="#111827" strokeWidth="1.5" />
            <rect x="72" y="44" width="12" height="4" fill="#ffffff" stroke="#111827" strokeWidth="1.2" />
            <circle cx="78" cy="54" r="6" fill="#f59e0b" />
            <rect x="70" y="61" width="16" height="19" rx="4" fill="#ffffff" stroke="#111827" strokeWidth="1.5" />
            <rect x="16" y="80" width="84" height="32" fill="#1f2937" />
          </svg>
        </div>

        {/* 2. Scooter Rider 1 (Ahar Amber, grounded firmly on road) */}
        <div className="animate-rider-bob relative -mb-[6px] hidden shrink-0 sm:block">
          <div className="relative h-[74px] w-[112px]">
            <svg width="112" height="74" viewBox="0 0 112 74" fill="none">
              <rect x="8" y="38" width="32" height="4" rx="2" fill="#111827" />
              <rect x="4" y="13" width="36" height="26" rx="5" fill="#ffffff" stroke="#111827" strokeWidth="2" />
              <path d="M22 42H54L60 50H26L22 42Z" fill="#f59e0b" />
              <rect x="38" y="36" width="20" height="6" rx="3" fill="#111827" />
              <circle cx="56" cy="14" r="7" fill="#f59e0b" />
              <path d="M58 11H63C63.5 14 62 16 58 16V11Z" fill="#111827" />
              <path d="M46 23C46 21 56 21 59 25L62 37H46V23Z" fill="#111827" />
              <path d="M56 26L74 28" stroke="#f59e0b" strokeWidth="4.5" strokeLinecap="round" />
              <path d="M51 36L56 49H64" stroke="#1f2937" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M68 25H78L88 50H74L68 25Z" fill="#f59e0b" />
              <path d="M72 25L77 21" stroke="#111827" strokeWidth="3.5" strokeLinecap="round" />
              <circle cx="81" cy="29" r="3" fill="#fef3c7" />
              <line x1="80" y1="35" x2="88" y2="57" stroke="#111827" strokeWidth="3.5" strokeLinecap="round" />
              <path d="M16 54C16 47 22 43 29 43C36 43 41 47 41 54" stroke="#111827" strokeWidth="3" strokeLinecap="round" />
              <circle cx="29" cy="57" r="10" fill="#111827" stroke="#ffffff" strokeWidth="2" />
              <circle cx="29" cy="57" r="4" fill="#e5e7eb" />
              <path d="M76 54C76 47 82 43 89 43C96 43 101 47 101 54" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
              <circle cx="89" cy="57" r="10" fill="#111827" stroke="#ffffff" strokeWidth="2" />
              <circle cx="89" cy="57" r="4" fill="#e5e7eb" />
            </svg>
            <img
              src="/logo.png"
              alt="Ahar"
              className="absolute left-[7px] top-[16px] h-[20px] w-[30px] object-contain"
            />
          </div>
        </div>

        {/* 3. MIDDLE: Ahar Hub with Actual Ahar Logo */}
        <div className="hidden shrink-0 items-end gap-2 md:flex">
          <div className="flex h-[104px] w-[140px] flex-col items-center justify-between rounded-t-xl border-2 border-[#111827] bg-[#111827] p-2.5 shadow-sm">
            <div className="flex w-full items-center justify-center rounded-lg bg-white px-3 py-1.5">
              <img src="/logo.png" alt="Ahar Hub" className="h-6 w-auto object-contain" />
            </div>
            <div className="mt-1.5 flex h-12 w-full flex-col justify-evenly rounded bg-[#fef3c7] px-2">
              <div className="h-0.5 w-full bg-[#f59e0b]/40" />
              <div className="h-0.5 w-full bg-[#f59e0b]/40" />
              <div className="h-0.5 w-full bg-[#f59e0b]/40" />
            </div>
          </div>
          <svg width="28" height="42" viewBox="0 0 30 44" fill="none">
            <rect x="2" y="24" width="24" height="20" rx="2" fill="#f59e0b" />
            <rect x="5" y="6" width="18" height="16" rx="2" fill="#16a34a" />
          </svg>
        </div>

        {/* 4. Ahar Delivery Van (Grounded firmly on road) */}
        <div className="animate-van-bob relative -mb-[3px] hidden shrink-0 lg:block">
          <div className="relative h-[72px] w-[168px]">
            <svg width="168" height="72" viewBox="0 0 168 72" fill="none">
              <rect x="6" y="12" width="108" height="44" rx="6" fill="#f59e0b" />
              <rect x="14" y="18" width="92" height="32" rx="4" fill="#ffffff" />
              <path d="M116 24H144L158 38V56H116V24Z" fill="#111827" />
              <path d="M122 28H140L150 38H122V28Z" fill="#fef3c7" />
              <circle cx="34" cy="60" r="9" fill="#111827" stroke="#ffffff" strokeWidth="2" />
              <circle cx="34" cy="60" r="3.5" fill="#e5e7eb" />
              <circle cx="136" cy="60" r="9" fill="#111827" stroke="#ffffff" strokeWidth="2" />
              <circle cx="136" cy="60" r="3.5" fill="#e5e7eb" />
            </svg>
            <img
              src="/logo.png"
              alt="Ahar"
              className="absolute left-[22px] top-[21px] h-[26px] w-[76px] object-contain"
            />
          </div>
        </div>

        {/* 5. Scooter Rider 2 (Grounded firmly on road) */}
        <div className="animate-rider-bob relative -mb-[6px] hidden shrink-0 xl:block">
          <div className="relative h-[74px] w-[112px]">
            <svg width="112" height="74" viewBox="0 0 112 74" fill="none">
              <rect x="8" y="38" width="32" height="4" rx="2" fill="#111827" />
              <rect x="4" y="13" width="36" height="26" rx="5" fill="#ffffff" stroke="#f59e0b" strokeWidth="2" />
              <path d="M22 42H54L60 50H26L22 42Z" fill="#f59e0b" />
              <rect x="38" y="36" width="20" height="6" rx="3" fill="#111827" />
              <circle cx="56" cy="14" r="7" fill="#f59e0b" />
              <path d="M58 11H63C63.5 14 62 16 58 16V11Z" fill="#111827" />
              <path d="M46 23C46 21 56 21 59 25L62 37H46V23Z" fill="#111827" />
              <path d="M56 26L74 28" stroke="#f59e0b" strokeWidth="4.5" strokeLinecap="round" />
              <path d="M51 36L56 49H64" stroke="#1f2937" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M68 25H78L88 50H74L68 25Z" fill="#f59e0b" />
              <path d="M72 25L77 21" stroke="#111827" strokeWidth="3.5" strokeLinecap="round" />
              <circle cx="81" cy="29" r="3" fill="#fef3c7" />
              <line x1="80" y1="35" x2="88" y2="57" stroke="#111827" strokeWidth="3.5" strokeLinecap="round" />
              <path d="M16 54C16 47 22 43 29 43C36 43 41 47 41 54" stroke="#111827" strokeWidth="3" strokeLinecap="round" />
              <circle cx="29" cy="57" r="10" fill="#111827" stroke="#ffffff" strokeWidth="2" />
              <circle cx="29" cy="57" r="4" fill="#e5e7eb" />
              <path d="M76 54C76 47 82 43 89 43C96 43 101 47 101 54" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
              <circle cx="89" cy="57" r="10" fill="#111827" stroke="#ffffff" strokeWidth="2" />
              <circle cx="89" cy="57" r="4" fill="#e5e7eb" />
            </svg>
            <img
              src="/logo.png"
              alt="Ahar"
              className="absolute left-[7px] top-[16px] h-[20px] w-[30px] object-contain"
            />
          </div>
        </div>

        {/* 6. RIGHT: Customer Receiving Food at Home/Desk */}
        <div className="flex shrink-0 items-end gap-2">
          <svg width="78" height="68" viewBox="0 0 78 68" fill="none">
            <circle cx="16" cy="14" r="6.5" fill="#16a34a" />
            <rect x="9" y="22" width="14" height="24" rx="5" fill="#111827" />
            <rect x="11" y="46" width="4" height="22" fill="#1f2937" />
            <rect x="17" y="46" width="4" height="22" fill="#1f2937" />
            <rect x="21" y="27" width="14" height="4" rx="2" fill="#111827" />
            <rect x="31" y="21" width="16" height="14" rx="3" fill="#f59e0b" stroke="#111827" strokeWidth="1.5" />
            <text x="39" y="30" textAnchor="middle" fill="#111827" fontSize="6" fontWeight="800" fontFamily="sans-serif">
              ahar
            </text>
            <rect x="44" y="27" width="14" height="4" rx="2" fill="#16a34a" />
            <circle cx="62" cy="14" r="6.5" fill="#f59e0b" />
            <rect x="55" y="22" width="14" height="24" rx="5" fill="#16a34a" />
            <rect x="57" y="46" width="4" height="22" fill="#1f2937" />
            <rect x="63" y="46" width="4" height="22" fill="#1f2937" />
          </svg>
          <svg width="96" height="96" viewBox="0 0 96 96" fill="none">
            <path d="M48 6L6 38H90L48 6Z" fill="#111827" />
            <rect x="14" y="38" width="68" height="58" fill="#fef3c7" />
            <rect x="38" y="56" width="20" height="40" rx="2" fill="#16a34a" />
            <circle cx="53" cy="75" r="2" fill="#ffffff" />
            <rect x="20" y="52" width="12" height="14" rx="2" fill="#f59e0b" />
            <rect x="64" y="52" width="12" height="14" rx="2" fill="#f59e0b" />
          </svg>
        </div>
      </div>

      {/* Asphalt Road Strip (Ahar Amber Curb) with Moving Dashed Lines & Traveling Curb Dot */}
      <div className="relative h-12 w-full border-t-4 border-[#f59e0b] bg-[#111827] sm:h-14">
        {/* Traveling Glowing Dot aligned to Cloud Kitchen -> Ahar Hub -> Customer */}
        <div className="pointer-events-none relative mx-auto max-w-7xl">
          <span
            className="animate-curb-dot absolute -top-[7px] z-30 h-2.5 w-2.5 rounded-full bg-[#fbbf24] shadow-[0_0_8px_#f59e0b]"
          />
        </div>
        <div className="animate-road-dashes flex h-full w-[200%] items-center">
          <div className="road-dashes-pattern h-[3px] w-full rounded-full" />
        </div>
      </div>
    </div>
  );
}
