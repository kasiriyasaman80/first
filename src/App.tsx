import { useCallback, useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { CONTACT_EMAIL } from './data/portfolioData';
import { CaseStudy, ThemeMode } from './types/portfolio';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MarqueeStrip } from './components/MarqueeStrip';
import { SelectedWorks } from './components/SelectedWorks';
import { AboutAndContact } from './components/AboutAndContact';
import { ShowreelLightbox } from './components/ShowreelLightbox';
import { CaseStudyModal } from './components/CaseStudyModal';
import { InquiryModal } from './components/InquiryModal';

const THEME_STORAGE_KEY = 'motion_portfolio_theme_v1';

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // Ignore storage access errors
    }
    return 'dark'; // Default to Dark Cinema on initial load
  });

  const [showreelOpen, setShowreelOpen] = useState(false);
  const [activeCaseStudy, setActiveCaseStudy] = useState<CaseStudy | null>(null);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryService, setInquiryService] = useState<string | undefined>(undefined);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Sync Tailwind .dark class on <html> and persist preference
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage write errors
    }
  }, [theme]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(CONTACT_EMAIL);
      } else {
        const tempInput = document.createElement('input');
        tempInput.value = CONTACT_EMAIL;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
      }
      setCopiedEmail(true);
      showToast('نشانی ایمیل با موفقیت کپی شد');
      window.setTimeout(() => setCopiedEmail(false), 2600);
    } catch {
      showToast(`ایمیل تماس: ${CONTACT_EMAIL}`);
    }
  }, [showToast]);

  const handleOpenInquiry = useCallback((defaultCat?: string) => {
    setInquiryService(defaultCat);
    setInquiryOpen(true);
  }, []);

  const handleRequestSimilarFromCaseStudy = useCallback((categoryLabel: string) => {
    setActiveCaseStudy(null);
    setInquiryService(categoryLabel);
    setInquiryOpen(true);
  }, []);

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--fg-primary)] transition-colors duration-300">
      <Header
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onOpenInquiry={() => handleOpenInquiry()}
      />

      <main>
        <HeroSection
          theme={theme}
          onOpenShowreel={() => setShowreelOpen(true)}
        />

        <MarqueeStrip />

        <SelectedWorks
          theme={theme}
          onSelectProject={(project) => setActiveCaseStudy(project)}
        />

        <AboutAndContact
          copiedEmail={copiedEmail}
          onCopyEmail={handleCopyEmail}
          onOpenInquiry={() => handleOpenInquiry()}
        />
      </main>

      {/* Full-Screen Interactive Showreel Lightbox */}
      <ShowreelLightbox
        isOpen={showreelOpen}
        theme={theme}
        onClose={() => setShowreelOpen(false)}
      />

      {/* Case Study Slide-Over Drawer */}
      <CaseStudyModal
        project={activeCaseStudy}
        theme={theme}
        onClose={() => setActiveCaseStudy(null)}
        onRequestSimilar={handleRequestSimilarFromCaseStudy}
      />

      {/* Quick Project Inquiry Modal */}
      <InquiryModal
        isOpen={inquiryOpen}
        defaultService={inquiryService}
        onClose={() => setInquiryOpen(false)}
        onSubmitted={() => showToast('درخواست پروژه شما با موفقیت ثبت شد')}
      />

      {/* Clean Accessible Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[60] flex items-center gap-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface-elevated)] px-5 py-3 text-xs sm:text-sm font-semibold text-[var(--fg-primary)] shadow-2xl"
        >
          <Check className="w-4 h-4 text-[var(--accent)] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
