import { useCallback, useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { CONTACT_EMAIL_VALUE } from './data/portfolioData';
import { CaseStudy } from './types/portfolio';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MarqueeStrip } from './components/MarqueeStrip';
import { WorksCarousel } from './components/WorksCarousel';
import { AboutAndSlots } from './components/AboutAndSlots';
import { StudioFooter } from './components/StudioFooter';
import { CaseStudyModal } from './components/CaseStudyModal';
import { InquiryModal } from './components/InquiryModal';

export default function App() {
  const [activeCaseStudy, setActiveCaseStudy] = useState<CaseStudy | null>(null);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryService, setInquiryService] = useState<string | undefined>(undefined);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const handleCopyEmail = useCallback(async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(CONTACT_EMAIL_VALUE);
      }
      setCopiedEmail(true);
      showToast('نشانی نمونه ایمیل کپی شد (از فایل portfolioData.ts قابل تغییر است)');
      window.setTimeout(() => setCopiedEmail(false), 2600);
    } catch {
      showToast(`ایمیل نمونه: ${CONTACT_EMAIL_VALUE}`);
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
    <div className="relative min-h-screen overflow-hidden bg-[#06060A] text-[#F4F4F7]">
      {/* Soft Ambient Gradient Blobs Behind Frosted Glass Layers */}
      <div
        aria-hidden="true"
        className="animate-float-slow pointer-events-none fixed top-[48vh] -right-36 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.18)_0%,rgba(56,189,248,0.07)_45%,transparent_72%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="animate-float-slow pointer-events-none fixed top-[72vh] -left-36 h-[580px] w-[580px] rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.14)_0%,rgba(167,139,250,0.09)_45%,transparent_72%)] blur-3xl"
      />

      <Header onOpenInquiry={() => handleOpenInquiry()} />

      <main className="relative z-10">
        <HeroSection />
        <MarqueeStrip />
        <WorksCarousel
          pauseAutoPlay={Boolean(activeCaseStudy) || inquiryOpen}
          onSelectProject={(project) => setActiveCaseStudy(project)}
        />
        <AboutAndSlots />
      </main>

      <StudioFooter
        copiedEmail={copiedEmail}
        onCopyEmail={handleCopyEmail}
        onOpenInquiry={() => handleOpenInquiry()}
      />

      <CaseStudyModal
        project={activeCaseStudy}
        onClose={() => setActiveCaseStudy(null)}
        onRequestSimilar={handleRequestSimilarFromCaseStudy}
      />

      <InquiryModal
        isOpen={inquiryOpen}
        defaultService={inquiryService}
        onClose={() => setInquiryOpen(false)}
        onSubmitted={() => showToast('پیام شما با موفقیت ثبت شد')}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="liquid-glass-pill fixed bottom-6 left-1/2 -translate-x-1/2 z-[60] flex items-center gap-2.5 rounded-full px-5 py-3 text-xs sm:text-sm font-semibold text-white"
        >
          <Check className="w-4 h-4 text-[#67E8F9] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
