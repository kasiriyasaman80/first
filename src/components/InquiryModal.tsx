import { useEffect, useState } from 'react';
import { CheckCircle2, Send, X } from 'lucide-react';
import { ProjectCategory } from '../types/portfolio';

interface InquiryModalProps {
  isOpen: boolean;
  defaultService?: string;
  onClose: () => void;
  onSubmitted: () => void;
}

const SERVICE_OPTIONS: Exclude<ProjectCategory, 'همه'>[] = [
  'موشن‌گرافیک',
  'طراحی وب',
  'آموزش AI',
  'تامنیل',
];

const TIMELINE_OPTIONS = [
  'هماهنگی کلاس آموزش AI بچه‌ها',
  'پروژه تمرینی / همکاری کوتاه‌مدت',
  'طراحی سایت یا موشن‌گرافیک جدید',
];

export function InquiryModal({
  isOpen,
  defaultService,
  onClose,
  onSubmitted,
}: InquiryModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState<string>(defaultService || SERVICE_OPTIONS[0]);
  const [timeline, setTimeline] = useState<string>(TIMELINE_OPTIONS[2]);
  const [brief, setBrief] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (
      defaultService &&
      SERVICE_OPTIONS.includes(defaultService as (typeof SERVICE_OPTIONS)[number])
    ) {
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
      setErrorMsg('لطفاً نام، ایمیل و توضیح کوتاهی درباره درخواست را وارد کنید.');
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="liquid-glass w-full max-w-xl overflow-hidden rounded-[26px] bg-[#0B0B14]/95 text-white shadow-2xl"
      >
        <div className="flex items-center justify-between gap-4 border-b border-white/10 px-6 py-4">
          <div>
            <h2 id="inquiry-modal-title" className="text-lg font-extrabold">
              ارتباط و هماهنگی همکاری
            </h2>
            <p className="text-xs text-white/55 mt-0.5">
              برای پروژه موشن‌گرافیک، طراحی وب با AI یا کلاس‌های آموزش هوش مصنوعی پیام بگذارید
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن فرم پیام"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white hover:bg-white/12"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {submitted ? (
          <div className="flex flex-col items-center justify-center text-center px-6 py-12">
            <CheckCircle2 className="w-12 h-12 text-[#67E8F9] mb-4" />
            <h3 className="text-xl font-extrabold text-white">
              پیام شما ثبت شد
            </h3>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/75">
              ممنون {name} عزیز! پیام شما برای بخش «{service}» ثبت شد و پس از بررسی به نشانی{' '}
              <span className="font-tech text-xs text-white">{email}</span> پاسخ خواهم داد.
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="mt-7 rounded-full bg-white px-6 py-2.5 text-sm font-extrabold text-[#06060A] transition-transform hover:scale-[1.02]"
            >
              بازگشت به سایت
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-5" noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="inq-name"
                  className="block text-xs font-semibold text-white/75 mb-1.5"
                >
                  نام شما *
                </label>
                <input
                  id="inq-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="مثلاً: سارا محمدی"
                  className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#67E8F9] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="inq-email"
                  className="block text-xs font-semibold text-white/75 mb-1.5"
                >
                  ایمیل *
                </label>
                <input
                  id="inq-email"
                  type="email"
                  dir="ltr"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-sm font-tech text-left text-white placeholder:text-white/35 focus:border-[#67E8F9] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <span className="block text-xs font-semibold text-white/75 mb-2">
                موضوع مرتبط
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {SERVICE_OPTIONS.map((opt) => {
                  const active = service === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setService(opt)}
                      className={`rounded-full border px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                        active
                          ? 'border-[#67E8F9] bg-[#67E8F9]/20 text-white'
                          : 'border-white/15 bg-white/[0.04] text-white/65 hover:text-white'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="inq-timeline"
                className="block text-xs font-semibold text-white/75 mb-1.5"
              >
                نوع درخواست
              </label>
              <select
                id="inq-timeline"
                value={timeline}
                onChange={(e) => setTimeline(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-[#12121D] px-3.5 py-2.5 text-sm text-white focus:border-[#67E8F9] focus:outline-none"
              >
                {TIMELINE_OPTIONS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="inq-brief"
                className="block text-xs font-semibold text-white/75 mb-1.5"
              >
                توضیحات پیام *
              </label>
              <textarea
                id="inq-brief"
                rows={4}
                required
                value={brief}
                onChange={(e) => setBrief(e.target.value)}
                placeholder="درباره پروژه، کلاس آموزشی یا ایده خودتان بنویسید..."
                className="w-full resize-none rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-sm leading-relaxed text-white placeholder:text-white/35 focus:border-[#67E8F9] focus:outline-none"
              />
            </div>

            {errorMsg && (
              <p role="alert" className="text-xs font-semibold text-[#FCA5A5]">
                {errorMsg}
              </p>
            )}

            <div className="flex items-center justify-end gap-3 pt-1">
              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-white/15 px-4 py-2 text-xs sm:text-sm font-medium text-white/70 hover:text-white"
              >
                انصراف
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-xs sm:text-sm font-extrabold text-[#06060A] transition-transform hover:scale-[1.02]"
              >
                <Send className="w-4 h-4" />
                <span>ارسال پیام</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
