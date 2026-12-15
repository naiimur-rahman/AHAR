import { useState } from 'react';
import { Check, Flame, GraduationCap, Sparkles } from 'lucide-react';

export default function MealPlanCalculator({ copy, onSelectPlan }) {
  const [tier, setTier] = useState('student'); // 'student' | 'standard' | 'executive'
  const [frequency, setFrequency] = useState('monthly'); // 'weekly' | 'monthly'
  const [mealsPerDay, setMealsPerDay] = useState(1); // 1 | 2
  const [spice, setSpice] = useState('medium'); // 'mild' | 'medium' | 'spicy'

  const tierPrices = {
    student: frequency === 'monthly' ? 99 : 110,
    standard: frequency === 'monthly' ? 145 : 160,
    executive: frequency === 'monthly' ? 195 : 215,
  };

  const days = frequency === 'monthly' ? 22 : 5;
  const basePrice = tierPrices[tier];
  const totalMeals = days * mealsPerDay;
  const totalBdt = totalMeals * basePrice;

  const tierMenus = {
    student: ['Steamed Miniket Rice', 'Homestyle Chicken / Fish Curry', 'Thick Masoor Dal', 'Fresh Cucumber Salad'],
    standard: ['Miniket Rice / Polao', 'Signature Fish or Chicken', '2 Deshi Bhortas & Dal', 'Seasonal Dessert'],
    executive: ['Premium Polao / Rice', 'Roast / Mutton / Rui Kalia', 'Shami Kebab & Salad', 'Borhani / Fresh Drink'],
  };

  return (
    <section id="calculator" className="reveal-section py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-sm sm:p-10 lg:grid-cols-12">
          {/* Left Controls */}
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f59e0b]/15 px-3 py-1 text-xs font-semibold text-[#d97706] dark:text-[#fbbf24]">
              <Sparkles className="h-3.5 w-3.5" />
              {copy.calculator.eyebrow}
            </span>
            <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              {copy.calculator.title}
            </h2>
            <p className="mt-2 text-base text-[var(--text-secondary)]">
              {copy.calculator.subtitle}
            </p>

            <div className="mt-8 space-y-6">
              {/* Plan Tier (Including Student Budget Deal) */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Meal Tier
                </label>
                <div className="mt-2 grid gap-3 sm:grid-cols-3">
                  {[
                    { id: 'student', label: 'Student Budget', price: '৳99', badge: true },
                    { id: 'standard', label: 'Homestyle', price: '৳145', badge: false },
                    { id: 'executive', label: 'Executive', price: '৳195', badge: false },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setTier(opt.id)}
                      className={`relative rounded-xl border px-3.5 py-3 text-left transition-all cursor-pointer ${
                        tier === opt.id
                          ? 'border-[#f59e0b] bg-[#f59e0b]/10 text-[var(--text-primary)]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--text-muted)]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold">{opt.label}</span>
                        {opt.badge && <GraduationCap className="h-3.5 w-3.5 text-[#16a34a]" />}
                      </div>
                      <p className="mt-1 text-xs font-semibold text-[var(--text-muted)]">
                        From {opt.price}/meal
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Billing Cycle */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  {copy.calculator.frequencyLabel}
                </label>
                <div className="mt-2 grid grid-cols-2 gap-3">
                  {[
                    { id: 'weekly', label: copy.calculator.weekly },
                    { id: 'monthly', label: copy.calculator.monthly },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setFrequency(opt.id)}
                      className={`rounded-xl border px-4 py-3 text-left text-sm font-semibold transition-all cursor-pointer ${
                        frequency === opt.id
                          ? 'border-[#f59e0b] bg-[#f59e0b]/10 text-[var(--text-primary)]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--text-muted)]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Meals per Day */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  {copy.calculator.mealsLabel}
                </label>
                <div className="mt-2 grid grid-cols-2 gap-3">
                  {[
                    { val: 1, label: copy.calculator.lunchOnly },
                    { val: 2, label: copy.calculator.lunchDinner },
                  ].map((opt) => (
                    <button
                      key={opt.val}
                      type="button"
                      onClick={() => setMealsPerDay(opt.val)}
                      className={`rounded-xl border px-4 py-3 text-left text-sm font-semibold transition-all cursor-pointer ${
                        mealsPerDay === opt.val
                          ? 'border-[#16a34a] bg-[#16a34a]/10 text-[var(--text-primary)]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--text-muted)]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Spice Preference */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  {copy.calculator.spiceLabel}
                </label>
                <div className="mt-2 grid grid-cols-3 gap-3">
                  {[
                    { id: 'mild', label: copy.calculator.mild },
                    { id: 'medium', label: copy.calculator.medium },
                    { id: 'spicy', label: copy.calculator.spicy },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSpice(opt.id)}
                      className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-semibold transition-all sm:text-sm cursor-pointer ${
                        spice === opt.id
                          ? 'border-[#f59e0b] bg-[#f59e0b]/10 text-[var(--text-primary)]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]'
                      }`}
                    >
                      <Flame className="h-3.5 w-3.5 text-[#f59e0b]" />
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Summary Card */}
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-6 sm:p-8 lg:col-span-5">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#16a34a]/15 px-3 py-1 text-xs font-semibold text-[#16a34a]">
              <Check className="h-3.5 w-3.5" />
              {copy.calculator.saveBadge}
            </div>

            <div className="mt-6 flex items-baseline gap-2">
              <span className="font-display text-4xl font-extrabold text-[var(--text-primary)] sm:text-5xl">
                ৳{basePrice}
              </span>
              <span className="text-sm font-medium text-[var(--text-muted)]">
                / {copy.calculator.perMeal}
              </span>
            </div>

            <div className="mt-5 space-y-2.5 border-t border-[var(--border-subtle)] pt-4 text-sm">
              <div className="flex justify-between">
                <span className="text-[var(--text-secondary)]">Total Meals</span>
                <span className="font-semibold text-[var(--text-primary)]">{totalMeals} meals</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--text-secondary)]">Delivery Fee</span>
                <span className="font-semibold text-[#16a34a]">Free</span>
              </div>
              <div className="flex justify-between border-t border-[var(--border-subtle)] pt-3 text-base">
                <span className="font-semibold text-[var(--text-primary)]">Estimated Total</span>
                <span className="font-display font-bold text-[var(--text-primary)]">
                  ৳{totalBdt.toLocaleString()}
                </span>
              </div>
            </div>

            {/* Live Sample Menu Box */}
            <div className="mt-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                Sample Meal Box
              </p>
              <ul className="mt-2 grid grid-cols-1 gap-1.5 text-xs text-[var(--text-secondary)] sm:grid-cols-2">
                {tierMenus[tier].map((dish) => (
                  <li key={dish} className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#16a34a]" />
                    <span>{dish}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() =>
                onSelectPlan({
                  frequency,
                  mealsPerDay,
                  spice,
                  totalMeals,
                  totalBdt,
                })
              }
              className="mt-6 w-full rounded-full bg-[#f59e0b] px-6 py-3.5 text-sm font-bold text-[#111827] shadow-sm transition-all hover:bg-[#d97706] hover:text-white active:scale-[0.99] cursor-pointer"
            >
              {copy.calculator.cta}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
