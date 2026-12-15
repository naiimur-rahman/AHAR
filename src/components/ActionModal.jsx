import { useState } from 'react';
import { CheckCircle2, MapPin, X } from 'lucide-react';
import { DHAKA_AREAS } from '../data/content';

export default function ActionModal({ modal, onClose }) {
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');
  const [area, setArea] = useState('Mirpur & Rupnagar');
  const [submitted, setSubmitted] = useState(false);

  if (!modal) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!phone.trim()) return;
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setPhone('');
    setName('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-full max-w-md rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-muted)] hover:text-[var(--text-primary)] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {modal.type === 'search' ? (
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#16a34a]/15 px-3 py-1 text-xs font-semibold text-[#16a34a]">
              <MapPin className="h-3.5 w-3.5" />
              Live Kitchen Availability
            </span>
            <h3 className="font-display mt-3 text-xl font-bold text-[var(--text-primary)]">
              Results for “{modal.query || 'Dhaka'}”
            </h3>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Verified Ahar kitchens ready for 30-minute delivery or subscription.
            </p>
            <div className="mt-5 space-y-3">
              {DHAKA_AREAS.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5"
                >
                  <div>
                    <p className="text-sm font-semibold text-[var(--text-primary)]">{item.name}</p>
                    <p className="text-xs text-[var(--text-muted)]">
                      {item.kitchens} verified kitchens · {item.popular}
                    </p>
                  </div>
                  <span className="rounded-full bg-[#f59e0b]/15 px-2.5 py-1 text-xs font-bold text-[#d97706] dark:text-[#fbbf24]">
                    {item.eta}
                  </span>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={resetAndClose}
              className="mt-6 w-full rounded-full bg-[#f59e0b] py-3 text-sm font-bold text-[#111827] hover:bg-[#d97706] hover:text-white cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : submitted ? (
          <div className="py-4 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#16a34a]/15 text-[#16a34a]">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <h3 className="font-display mt-4 text-xl font-bold text-[var(--text-primary)]">
              Request Received
            </h3>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              Thank you{name ? `, ${name}` : ''}. Our Ahar team will contact{' '}
              <span className="font-semibold text-[var(--text-primary)]">{phone}</span> shortly.
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="mt-6 w-full rounded-full bg-[#111827] py-3 text-sm font-semibold text-white dark:bg-white dark:text-[#111827] cursor-pointer"
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <span className="inline-block rounded-full bg-[#f59e0b]/15 px-3 py-1 text-xs font-semibold text-[#d97706] dark:text-[#fbbf24]">
              Ahar Network
            </span>
            <h3 className="font-display mt-3 text-2xl font-bold text-[var(--text-primary)]">
              {modal.type === 'login' && 'Log in to Ahar'}
              {modal.type === 'subscribe' && 'Start Your Meal Plan'}
              {modal.type === 'kitchen' && 'Become a Kitchen Owner'}
              {modal.type === 'rider' && 'Become a Smart Rider'}
            </h3>
            {modal.plan && (
              <p className="mt-1 text-xs font-medium text-[#16a34a]">
                Selected: {modal.plan.frequency} · {modal.plan.totalMeals} meals (৳
                {modal.plan.totalBdt.toLocaleString()})
              </p>
            )}

            <div className="mt-5 space-y-4">
              {modal.type !== 'login' && (
                <div>
                  <label className="block text-xs font-semibold text-[var(--text-secondary)]">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Naimur Rahman"
                    className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-2.5 text-sm text-[var(--text-primary)] focus:border-[#f59e0b] focus:outline-none"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)]">
                  Mobile Number (Bangladesh)
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="017XX-XXXXXX"
                  className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-2.5 text-sm text-[var(--text-primary)] focus:border-[#f59e0b] focus:outline-none"
                />
              </div>

              {modal.type !== 'login' && (
                <div>
                  <label className="block text-xs font-semibold text-[var(--text-secondary)]">
                    Dhaka Area
                  </label>
                  <select
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-2.5 text-sm text-[var(--text-primary)] focus:border-[#f59e0b] focus:outline-none"
                  >
                    {DHAKA_AREAS.map((a) => (
                      <option key={a.name} value={a.name}>
                        {a.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            <button
              type="submit"
              className="mt-6 w-full rounded-full bg-[#f59e0b] py-3 text-sm font-bold text-[#111827] shadow-sm transition-colors hover:bg-[#d97706] hover:text-white cursor-pointer"
            >
              {modal.type === 'login' ? 'Send OTP Code' : 'Continue'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
