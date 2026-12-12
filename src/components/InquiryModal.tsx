import { useEffect, useState } from 'react';
import { CheckCircle2, Send, X } from 'lucide-react';
import { CATEGORIES } from '../data/portfolioData';

interface InquiryModalProps {
  isOpen: boolean;
  defaultService?: string;
  onClose: () => void;
  onSubmitted: () => void;
}

const TIMELINE_OPTIONS = [
  'فوری (کمتر از ۲ هفته)',
  'معمولی (۳ تا ۵ هفته)',
  'بلندمدت / همکاری مستمر',
];

export function InquiryModal({
  isOpen,
  defaultService,
  onClose,
  onSubmitted,
}: InquiryModalProps) {
  const serviceOptions = CATEGORIES.filter((c) => c !== 'همه');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState<string>(defaultService || serviceOptions[0]);
  const [timeline, setTimeline] = useState<string>(TIMELINE_OPTIONS[1]);
  const [brief, setBrief] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (defaultService && serviceOptions.includes(defaultService as (typeof serviceOptions)[number])) {
      setService(defaultService);
    }
  }, [defaultService]);

  useEffect(() => {
    if (!isOpen) return;
    setSubmitted(false);
    setErrorMsg('');
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !brief.trim()) {
      setErrorMsg('لطفاً نام، ایمیل و توضیح کوتاهی درباره پروژه را وارد کنید.');
      return;
    }
    if (!email.includes('@')) {
      setErrorMsg('لطفاً یک نشانی ایمیل معتبر وارد کنید.');
      return;
    }

    setErrorMsg('');
    setSubmitted(true);
    onSubmitted();
  };

  const resetAndClose = () => {
    setName('');
    setEmail('');
    setBrief('');
    setSubmitted(false);
    setErrorMsg('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--fg-primary)] shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 border-b border-[var(--border-subtle)] px-6 py-4">
          <div>
            <h2 id="inquiry-modal-title" className="text-lg font-extrabold">
              رزرو و ثبت سفارش پروژه
            </h2>
            <p className="text-xs text-[var(--fg-muted)] mt-0.5">
              پاسخ‌گویی و ارسال برآورد زمان و هزینه ظرف ۲۴ ساعت کاری
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن فرم سفارش"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--fg-primary)] hover:border-[var(--border-strong)]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        {submitted ? (
          <div className="flex flex-col items-center justify-center text-center px-6 py-12">
            <CheckCircle2 className="w-12 h-12 text-[var(--accent)] mb-4" />
            <h3 className="text-xl font-extrabold text-[var(--fg-primary)]">
              پیام شما با موفقیت ثبت شد
            </h3>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-[var(--fg-secondary)]">
              سپاس {name} عزیز! درخواست شما برای بخش «{service}» دریافت شد و به‌زودی به ایمیل{' '}
              <span className="font-tech text-xs text-[var(--fg-primary)]">{email}</span> پاسخ خواهم داد.
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="mt-7 rounded-xl bg-[var(--accent)] px-6 py-2.5 text-sm font-bold text-[var(--accent-fg)] transition-opacity hover:opacity-90"
            >
              بازگشت به پورتفولیو
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-5" noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="inq-name"
                  className="block text-xs font-semibold text-[var(--fg-secondary)] mb-1.5"
                >
                  نام و نام خانوادگی *
                </label>
                <input
                  id="inq-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="مثلاً: آرش تهرانی"
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm text-[var(--fg-primary)] placeholder:text-[var(--fg-muted)] focus:border-[var(--accent)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="inq-email"
                  className="block text-xs font-semibold text-[var(--fg-secondary)] mb-1.5"
                >
                  نشانی ایمیل *
                </label>
                <input
                  id="inq-email"
                  type="email"
                  dir="ltr"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm font-tech text-left text-[var(--fg-primary)] placeholder:text-[var(--fg-muted)] focus:border-[var(--accent)] focus:outline-none"
                />
              </div>
            </div>

            {/* Service Selection */}
            <div>
              <span className="block text-xs font-semibold text-[var(--fg-secondary)] mb-2">
                نوع پروژه
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {serviceOptions.map((opt) => {
                  const active = service === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setService(opt)}
                      className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                        active
                          ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-fg)]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Timeline Selection */}
            <div>
              <label
                htmlFor="inq-timeline"
                className="block text-xs font-semibold text-[var(--fg-secondary)] mb-1.5"
              >
                بازه زمانی مدنظر
              </label>
              <select
                id="inq-timeline"
                value={timeline}
                onChange={(e) => setTimeline(e.target.value)}
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm text-[var(--fg-primary)] focus:border-[var(--accent)] focus:outline-none"
              >
                {TIMELINE_OPTIONS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            {/* Brief */}
            <div>
              <label
                htmlFor="inq-brief"
                className="block text-xs font-semibold text-[var(--fg-secondary)] mb-1.5"
              >
                خلاصه ایده و هدف پروژه *
              </label>
              <textarea
                id="inq-brief"
                rows={4}
                required
                value={brief}
                onChange={(e) => setBrief(e.target.value)}
                placeholder="درباره برند، مدت‌زمان تقریبی ویدیو یا خروجی‌های موردنیاز بنویسید..."
                className="w-full resize-none rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm leading-relaxed text-[var(--fg-primary)] placeholder:text-[var(--fg-muted)] focus:border-[var(--accent)] focus:outline-none"
              />
            </div>

            {errorMsg && (
              <p role="alert" className="text-xs font-semibold text-[#FF4D29]">
                {errorMsg}
              </p>
            )}

            <div className="flex items-center justify-end gap-3 pt-1">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-[var(--border-subtle)] px-4 py-2.5 text-sm font-medium text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]"
              >
                انصراف
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-6 py-2.5 text-sm font-bold text-[var(--accent-fg)] transition-opacity hover:opacity-90"
              >
                <Send className="w-4 h-4" />
                <span>ارسال درخواست</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
