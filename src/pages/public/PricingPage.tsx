import React, { useState } from 'react';
import {
  Check,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  Calculator,
  Sliders,
  MessageSquare,
  Clock,
  Layers,
  Globe,
  Palette,
  FileCheck,
  Image,
  Briefcase,
  HelpCircle,
  Lock,
  Star,
  Video,
  UserPlus
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';

interface PricingPageProps {
  onOpenOrderModal: (serviceId?: string) => void;
  onOpenAuthModal: (mode?: 'login' | 'register') => void;
}

export const PricingPage: React.FC<PricingPageProps> = ({ onOpenOrderModal, onOpenAuthModal }) => {
  const { user } = useAuth();
  const { t } = useLanguage();
  const [sliderAmount, setSliderAmount] = useState<number>(999);

  const calculatedAdvance = Math.round(sliderAmount * 0.5);
  const calculatedBalance = sliderAmount - calculatedAdvance;

  if (!user) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="p-8 sm:p-12 rounded-3xl bg-white dark:bg-[#0c1222] border border-slate-200 dark:border-slate-800 shadow-xl text-center space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 text-indigo-600 dark:text-cyan-400 flex items-center justify-center mx-auto border border-indigo-500/20">
            <Lock className="w-8 h-8" />
          </div>

          <div className="space-y-3 max-w-2xl mx-auto">
            <div className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-cyan-400">
              {t('ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಅಧಿಕೃತ ದರ ಪಟ್ಟಿ', 'Sandhya Enterprises Official Rate Card')}
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {t('ದರ ಪಟ್ಟಿಯನ್ನು ನೋಡಲು ಗ್ರಾಹಕ ಖಾತೆಗೆ ಲಾಗಿನ್ ಮಾಡಿ', 'Sign In to View Our Official Rate Card')}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {t(
                'ನಮ್ಮ ಸೇವಾ ದರಗಳು, ಮುಂಗಡ ಪಾವತಿ ವೇಳಾಪಟ್ಟಿ ಮತ್ತು ಕಸ್ಟಮ್ ಪ್ರಾಜೆಕ್ಟ್ ಪ್ಯಾಕೇಜ್‌ಗಳನ್ನು ನೋಡಲು ದಯವಿಟ್ಟು ನಿಮ್ಮ ಖಾತೆಗೆ ಲಾಗಿನ್ ಆಗಿ. ನಿಮ್ಮ ಅಗತ್ಯವನ್ನು ನಮಗೆ ತಿಳಿಸಿ—ನಮ್ಮ ತಂಡವು ಪ್ರತಿಯೊಂದು ಕೆಲಸವನ್ನು ಸ್ವತಃ ಸಿದ್ಧಪಡಿಸಿ ಪರಿಶೀಲಿಸುತ್ತದೆ.',
                'All service rates, milestone payment breakdowns, and custom package estimates are available strictly inside your member account. Tell us what you need and our team crafts every deliverable personally.'
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={() => onOpenAuthModal('login')}
              className="px-6 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-lg shadow-indigo-500/25 flex items-center gap-2 cursor-pointer transition-all"
            >
              <Lock className="w-4 h-4" />
              <span>{t('ಲಾಗಿನ್ ಮಾಡಿ ಮತ್ತು ದರ ನೋಡಿ', 'Sign In to View Rates')}</span>
            </button>
            <button
              onClick={() => onOpenAuthModal('register')}
              className="px-6 py-3.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-white font-bold text-xs flex items-center gap-2 cursor-pointer transition-all"
            >
              <UserPlus className="w-4 h-4 text-indigo-500 dark:text-cyan-400" />
              <span>{t('ಹೊಸ ಗ್ರಾಹಕ ಖಾತೆ ತೆರೆಯಿರಿ', 'Create Customer Account')}</span>
            </button>
          </div>

          <div className="pt-6 border-t border-slate-100 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left text-xs">
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800">
              <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <span>{t('ತಜ್ಞರ QA ಪರಿಶೀಲನೆ', 'Human QA Reviewed')}</span>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                {t('ಪ್ರತಿಯೊಂದು ವಿನ್ಯಾಸವನ್ನೂ ಅಂತಿಮ ವಿತರಣೆಗೂ ಮುನ್ನ ಪರಿಶೀಲಿಸಲಾಗುತ್ತದೆ.', 'Every deliverable is manually inspected before watermarked preview release.')}
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800">
              <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <Lock className="w-4 h-4 text-indigo-500" />
                <span>{t('50% ಮುಂಗಡ ಸುರಕ್ಷತೆ', '50% Milestone Split')}</span>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                {t('ಪ್ರಿವ್ಯೂ ಒಪ್ಪಿಗೆ ನೀಡಿದ ನಂತರವೇ ಉಳಿದ ಬಾಕಿ ಪಾವತಿಸಿ.', 'Settle final balance only after reviewing and approving your preview.')}
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800">
              <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <MessageSquare className="w-4 h-4 text-cyan-500" />
                <span>{t('ನೇರ ತಂಡದ ಬೆಂಬಲ', 'Direct Team Support')}</span>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                {t('ಅಧಿಕೃತ UPI (sandhya@ybl) ಮತ್ತು GST-ಸಿದ್ಧ ಇನ್‌ವಾಯ್ಸ್‌ಗಳು.', 'Verified official UPI settlement and itemized GST-ready invoices.')}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const starterGridServices = [
    {
      id: 'free-consultation',
      title: t('ಉಚಿತ ಸಮಾಲೋಚನೆ', 'Free Consultation'),
      category: t('ಸಲಹೆ ಮತ್ತು ಮಾರ್ಗದರ್ಶನ', 'Strategy & Advisory'),
      priceLabel: '₹0',
      subLabel: t('30 ನಿಮಿಷಗಳ ನೇರ ಸಲಹೆ', '30-Min 1-on-1 Session'),
      desc: t('ಒಂದು ರೂಪಾಯಿ ಖರ್ಚು ಮಾಡುವ ಮೊದಲು ನಿಮ್ಮ ವೆಬ್‌ಸೈಟ್ ಅಥವಾ ಡಿಜಿಟಲ್ ವ್ಯಾಪಾರದ ಬಗ್ಗೆ ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಜೊತೆ ಚರ್ಚಿಸಿ.', 'Discuss your website, design, or digital business roadmap with Sandhya Enterprises before spending a rupee.'),
      features: [t('ಅಗತ್ಯತೆಗಳ ಸ್ಪಷ್ಟೀಕರಣ', 'Requirements Scoping'), t('ಕೆಲಸದ ವಿಧಾನದ ವಿವರಣೆ', 'Studio Workflow Walkthrough'), t('ಪಾರದರ್ಶಕ ವೆಚ್ಚದ ಮಾಹಿತಿ', 'Transparent Cost Roadmap')],
      icon: HelpCircle,
      cta: t('ಉಚಿತ ಕರೆ ಬುಕ್ ಮಾಡಿ', 'Book Free Call'),
    },
    {
      id: 'posters',
      title: t('ಪ್ರಚಾರ ಪೋಸ್ಟರ್‌ಗಳು', 'Promotional Posters'),
      category: t('ಪೋಸ್ಟರ್ ವಿನ್ಯಾಸ', 'Poster & Flyer Design'),
      priceLabel: '₹99',
      subLabel: t('₹99 ರಿಂದ · 24 ಗಂಟೆಯಲ್ಲಿ', 'From ₹99 · 24h Delivery'),
      desc: t('ಅಂಗಡಿ ಆಫರ್‌ಗಳು, ಹಬ್ಬಗಳು ಮತ್ತು ವಾಟ್ಸಾಪ್ ಪ್ರಚಾರಕ್ಕಾಗಿ ಆಕರ್ಷಕ ಡಿಜಿಟಲ್ ಪೋಸ್ಟರ್‌ಗಳು.', 'High-impact digital posters for retail offers, festivals, events, and WhatsApp promotions.'),
      features: [t('1080x1080 ಮತ್ತು ಸ್ಟೋರಿ ಗಾತ್ರ', '1080x1080 & Story Formats'), t('300 DPI ಪ್ರಿಂಟ್ PDF', '300 DPI Print PDF'), t('ತಜ್ಞರಿಂದ ಪರಿಶೀಲಿತ ವಿನ್ಯಾಸ', 'Human-Reviewed Typography')],
      icon: Image,
      cta: t('ಪೋಸ್ಟರ್ ಆರ್ಡರ್ (₹99)', 'Order Poster (₹99)'),
    },
    {
      id: 'logo-design',
      title: t('ಲೋಗೋ ವಿನ್ಯಾಸ', 'Logo Design'),
      category: t('ಬ್ರ್ಯಾಂಡ್ ಗುರುತು', 'Brand Identity'),
      priceLabel: '₹199',
      subLabel: t('₹199 ರಿಂದ · 2 ದಿನಗಳಲ್ಲಿ', 'From ₹199 · 2-Day Turnaround'),
      desc: t('ನಮ್ಮ ವಿನ್ಯಾಸ ತಂಡದಿಂದ ಪರಿಷ್ಕರಿಸಲಾದ ಆಧುನಿಕ ವೆಕ್ಟರ್ ಲೋಗೋ ವಿನ್ಯಾಸ.', 'Modern vector logomark crafted with visual clarity and refined manually by our design team.'),
      features: [t('ವೆಕ್ಟರ್ SVG ಮತ್ತು PNG ಫೈಲ್', 'Scalable Vector SVG & PNG'), t('ಪಾರದರ್ಶಕ ಹಿನ್ನೆಲೆ', 'Transparent Background'), t('ಪೂರ್ಣ ವಾಣಿಜ್ಯ ಬಳಕೆ ಹಕ್ಕು', 'Full Commercial Rights')],
      icon: Palette,
      cta: t('ಲೋಗೋ ಆರ್ಡರ್ (₹199)', 'Order Logo (₹199)'),
    },
    {
      id: 'resume-design',
      title: t('ವೃತ್ತಿಪರ ರೆಸ್ಯೂಮ್ (ATS)', 'ATS-Friendly Resume'),
      category: t('ಉದ್ಯೋಗ ದಾಖಲೆಗಳು', 'Career Documents'),
      priceLabel: '₹199',
      subLabel: t('₹199 ರಿಂದ · 24 ಗಂಟೆಯಲ್ಲಿ', 'From ₹199 · 24h Delivery'),
      desc: t('ಉದ್ಯೋಗದಾತರ ಸಾಫ್ಟ್‌ವೇರ್‌ಗೆ (ATS) ಹೊಂದಿಕೆಯಾಗುವ ಸ್ವಚ್ಛ ಸಿವಿ ವಿನ್ಯಾಸ, Word ಮತ್ತು PDF ರೂಪದಲ್ಲಿ.', 'Recruiter-tested, ATS-compliant CV layouts delivered in editable Word and vector PDF.'),
      features: [t('100% ATS ಸ್ನೇಹಿ ವಿನ್ಯಾಸ', '100% ATS Parser Ready'), t('ಎಡಿಟ್ ಮಾಡಬಹುದಾದ .docx + PDF', 'Editable .docx + PDF'), t('ಸ್ಪಷ್ಟ ವೃತ್ತಿಪರ ಫಾರ್ಮ್ಯಾಟಿಂಗ್', 'Clean Executive Formatting')],
      icon: FileCheck,
      cta: t('ರೆಸ್ಯೂಮ್ ಆರ್ಡರ್ (₹199)', 'Order Resume (₹199)'),
    },
    {
      id: 'business-card',
      title: t('ಬ್ಯುಸಿನೆಸ್ ಕಾರ್ಡ್ ವಿನ್ಯಾಸ', 'Business Card Design'),
      category: t('ಪ್ರಿಂಟ್ ಮತ್ತು ಡಿಜಿಟಲ್ ಕಾರ್ಡ್', 'Print & Digital Identity'),
      priceLabel: '₹199',
      subLabel: t('₹199 ರಿಂದ · 24 ಗಂಟೆಯಲ್ಲಿ', 'From ₹199 · 24h Delivery'),
      desc: t('ನಿಮ್ಮ ವಾಟ್ಸಾಪ್ ಅಥವಾ ವೆಬ್‌ಸೈಟ್ QR ಕೋಡ್‌ನೊಂದಿಗೆ ಎರಡು ಬದಿಯ ವಿಸಿಟಿಂಗ್ ಕಾರ್ಡ್.', 'Double-sided business cards with dynamic QR codes linking directly to your WhatsApp or site.'),
      features: [t('ಎರಡು ಬದಿಯ CMYK ಪ್ರಿಂಟ್ PDF', 'Double-Sided CMYK Print PDF'), t('ಕಸ್ಟಮ್ ವಾಟ್ಸಾಪ್ QR ಕೋಡ್', 'Custom vCard / WhatsApp QR'), t('ಡಿಜಿಟಲ್ ಶೇರ್ ಮಾಡಬಹುದಾದ PNG', 'Digital Shareable PNG')],
      icon: Briefcase,
      cta: t('ಕಾರ್ಡ್ ಆರ್ಡರ್ (₹199)', 'Order Card (₹199)'),
    },
    {
      id: 'social-media-design',
      title: t('ಸೋಷಿಯಲ್ ಮೀಡಿಯಾ ವಿನ್ಯಾಸ', 'Social Media Design'),
      category: t('ಸೋಷಿಯಲ್ ಮೀಡಿಯಾ', 'Poster & Social Media'),
      priceLabel: '₹299',
      subLabel: t('₹299 ರಿಂದ · 48 ಗಂಟೆಯಲ್ಲಿ', 'From ₹299 · 48h Delivery'),
      desc: t('Instagram, Facebook ಮತ್ತು LinkedIn ಗಾಗಿ ಗ್ರಾಹಕರನ್ನು ಆಕರ್ಷಿಸುವ ಕ್ರಿಯೇಟಿವ್ ಪೋಸ್ಟ್‌ಗಳು.', 'Cohesive Instagram, Facebook, and LinkedIn posts engineered for engagement and mobile clarity.'),
      features: [t('ಫೀಡ್ ಮತ್ತು ಸ್ಟೋರಿ ಗಾತ್ರಗಳು', 'Feed & Story Dimensions'), t('ಬ್ರ್ಯಾಂಡ್ ಬಣ್ಣದ ಏಕರೂಪತೆ', 'Consistent Brand Styling'), t('ತಕ್ಷಣ ಪೋಸ್ಟ್ ಮಾಡಲು ಸಿದ್ಧ ಫೈಲ್', 'Ready-to-Post Exports')],
      icon: Layers,
      cta: t('ಸೋಷಿಯಲ್ ಕಿಟ್ ಆರ್ಡರ್ (₹299)', 'Order Social Kit (₹299)'),
    },
    {
      id: 'video-content-creation',
      title: t('ವಿಡಿಯೋ ಮತ್ತು ಕಂಟೆಂಟ್ ರಚನೆ', 'Video & Content Creation'),
      category: t('ರೀಲ್ಸ್, ಸ್ಕ್ರಿಪ್ಟ್ ಮತ್ತು ಬರಹ', 'Reels, Scripts & Copy'),
      priceLabel: '₹299',
      subLabel: t('₹299 ರಿಂದ · 48 ಗಂಟೆಯಲ್ಲಿ', 'From ₹299 · 48h Delivery'),
      desc: t('ಆಕರ್ಷಕ ಪ್ರಚಾರದ ವಿಡಿಯೋ ಸ್ಕ್ರಿಪ್ಟ್‌ಗಳು, ಸ್ಟೋರಿಬೋರ್ಡ್ ಮತ್ತು ವ್ಯಾಪಾರ ಬರಹಗಳು.', 'High-retention promotional video scripts, storyboard cues, ad copy, and SEO articles.'),
      features: [t('ರೀಲ್ಸ್ / ಶಾರ್ಟ್ಸ್ ಸ್ಕ್ರಿಪ್ಟ್', 'Reels / Shorts Script & Hooks'), t('ಜಾಹೀರಾತು ಬರಹ (Ad Copy)', 'Brand Voice Ad Copy'), t('ಕಂಟೆಂಟ್ ಲೀಡ್ ಪರಿಶೀಲನೆ', 'Reviewed by Content Lead')],
      icon: Video,
      cta: t('ಕಂಟೆಂಟ್ ಆರ್ಡರ್ (₹299)', 'Order Content (₹299)'),
    },
    {
      id: 'landing-page',
      title: t('ಲ್ಯಾಂಡಿಂಗ್ ಪೇಜ್ ವೆಬ್‌ಸೈಟ್', 'Landing Page Website'),
      category: t('ವೆಬ್‌ಸೈಟ್ ಅಭಿವೃದ್ಧಿ', 'Website Development'),
      priceLabel: '₹499',
      subLabel: t('₹499 ರಿಂದ · 3 ದಿನಗಳಲ್ಲಿ', 'From ₹499 · 3-Day Turnaround'),
      desc: t('ಗ್ರಾಹಕರ ವಿಚಾರಣೆ ಫಾರ್ಮ್ ಮತ್ತು ವಾಟ್ಸಾಪ್ ಬಟನ್ ಹೊಂದಿರುವ ವೇಗದ ಸಿಂಗಲ್-ಪೇಜ್ ವೆಬ್‌ಸೈಟ್.', 'Fast, responsive single-page launch website with lead capture form and WhatsApp button.'),
      features: [t('ಮೊಬೈಲ್ ಸ್ನೇಹಿ ವಿನ್ಯಾಸ', 'Mobile-First Responsive UI'), t('ವಾಟ್ಸಾಪ್ ಚಾಟ್ ಮತ್ತು ಫಾರ್ಮ್', 'WhatsApp Chat & Lead Form'), t('ಸಂಪೂರ್ಣ ಸೋರ್ಸ್ ಕೋಡ್ ವಿತರಣೆ', 'Full Source Code Delivery')],
      icon: Globe,
      cta: t('ಲ್ಯಾಂಡಿಂಗ್ ಪೇಜ್ ಆರ್ಡರ್ (₹499)', 'Order Landing Page (₹499)'),
    },
  ];

  const comparisonRows = [
    { feature: t('ಸೂಕ್ತ ಗ್ರಾಹಕರು', 'Target Audience'), starter: t('ವ್ಯಕ್ತಿಗಳು, ಅಂಗಡಿಗಳು, ಸ್ಟಾರ್ಟ್‌ಅಪ್‌ಗಳು', 'Individuals, Local Shops, Startups'), business: t('ಬೆಳೆಯುತ್ತಿರುವ ವ್ಯಾಪಾರ ಮತ್ತು ಬ್ರ್ಯಾಂಡ್‌ಗಳು', 'Growing Businesses & Brands'), custom: t('ದೊಡ್ಡ ಸಂಸ್ಥೆಗಳು ಮತ್ತು ಕಸ್ಟಮ್ ಪೋರ್ಟಲ್‌ಗಳು', 'Multi-Branch & Custom Platforms') },
    { feature: t('ಆರಂಭಿಕ ದರ', 'Starting Investment'), starter: t('₹499 (ಲ್ಯಾಂಡಿಂಗ್ ಪೇಜ್)', '₹499 (Landing Page)'), business: t('₹999 (ಒನ್-ಪೇಜ್ ವ್ಯಾಪಾರ ವೆಬ್‌ಸೈಟ್)', '₹999 (One-Page Business)'), custom: t('ಕಸ್ಟಮ್ ದರ (Custom Quote)', 'Custom Quote') },
    { feature: t('ಗುಣಮಟ್ಟ ಪರಿಶೀಲನೆ', 'Design & Quality Review'), starter: t('ಕ್ರಿಯೇಟಿವ್ ತಂಡ + ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ QA', 'Creative Team + Sandhya Enterprises QA'), business: t('ಕ್ರಿಯೇಟಿವ್ ತಂಡ + ವಿಶೇಷ QA', 'Creative Team + Dedicated QA'), custom: t('ಪೂರ್ಣ ಕಸ್ಟಮ್ ಅಭಿವೃದ್ಧಿ + QA', 'Full Bespoke Engineering + QA') },
    { feature: t('ಪ್ರಿವ್ಯೂ ಸುರಕ್ಷತೆ', 'Preview Protection'), starter: t('ಮೊದಲು ವಾಟರ್‌ಮಾರ್ಕ್ ಪ್ರಿವ್ಯೂ', 'Watermarked Preview First'), business: t('ಮೊದಲು ವಾಟರ್‌ಮಾರ್ಕ್ ಪ್ರಿವ್ಯೂ', 'Watermarked Preview First'), custom: t('ಹಂತ ಹಂತದ ಸ್ಟೇಜಿಂಗ್ ಪ್ರಿವ್ಯೂ', 'Milestone Staging & Preview') },
    { feature: t('ಸಂಪರ್ಕ ಮತ್ತು ವಾಟ್ಸಾಪ್', 'Contact & WhatsApp'), starter: t('ಸಂಪರ್ಕ ಫಾರ್ಮ್ + ವಾಟ್ಸಾಪ್ CTA', 'Contact Form + WhatsApp CTA'), business: t('ಇಂಟರ್ಯಾಕ್ಟಿವ್ ಫಾರ್ಮ್ + ಮ್ಯಾಪ್ ಪಿನ್', 'Interactive Forms + Map Pin'), custom: t('CRM / API ವಿಚಾರಣೆ ವ್ಯವಸ್ಥೆ', 'CRM / API Lead Routing') },
    { feature: t('SEO ಮತ್ತು ವೇಗ', 'SEO & Speed'), starter: t('ಮೂಲ ಮೆಟಾ ಟ್ಯಾಗ್‌ಗಳು + ವೇಗದ ಲೋಡ್', 'Basic Meta Tags + Fast Load'), business: t('ಆನ್-ಪೇಜ್ SEO + ಗೂಗಲ್ ಪ್ರೊಫೈಲ್ ಲಿಂಕ್', 'On-Page SEO + Google Profile Link'), custom: t('ಪೂರ್ಣ ಸ್ಕೀಮಾ ಮತ್ತು ವೇಗ ವರ್ಧನೆ', 'Full Schema & Performance Tuning') },
    { feature: t('ವಿತರಣಾ ಸಮಯ', 'Turnaround Time'), starter: t('3 ದಿನಗಳು', '3 Calendar Days'), business: t('4 ದಿನಗಳು', '4 Calendar Days'), custom: t('ಪ್ರಾಜೆಕ್ಟ್ ಅನುಸಾರ', 'Scoped Per Project') },
    { feature: t('ಅಧಿಕೃತ ರಸೀದಿ', 'Official Invoice'), starter: t('ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಇನ್‌ವಾಯ್ಸ್', 'Sandhya Enterprises Invoice'), business: t('ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಇನ್‌ವಾಯ್ಸ್', 'Sandhya Enterprises Invoice'), custom: t('ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಇನ್‌ವಾಯ್ಸ್', 'Sandhya Enterprises Invoice') },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-20">
      
      {/* 1. Header & Trust Anchor */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex flex-wrap items-center justify-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
          <span className="text-indigo-600 dark:text-cyan-400 font-bold">{t('ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ದರ ಪಟ್ಟಿ', 'Sandhya Enterprises Pricing')}</span>
          <span aria-hidden="true">·</span>
          <span>{t('ನಿಮ್ಮ ಎಲ್ಲಾ ಆನ್‌ಲೈನ್ ಸೇವೆಗಳಿಗೆ ನಂಬಿಕೆಯ ಸ್ಥಳ', 'A Trusted Place for All Your Online Services')}</span>
          <span aria-hidden="true">·</span>
          <span>{t('ಯಾವುದೇ ಗುಪ್ತ ಶುಲ್ಕವಿಲ್ಲ', 'Zero Hidden Fees')}</span>
        </div>

        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.12]">
          {t('₹1,000 ಒಳಗಿನ ಪಾರದರ್ಶಕ ಆರಂಭಿಕ ದರಗಳು', 'Transparent Starter Pricing Under ₹1,000')}
        </h1>

        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl mx-auto">
          {t(
            'ಉಚಿತ ಸಮಾಲೋಚನೆಯೊಂದಿಗೆ (₹0) ಆರಂಭಿಸಿ ಅಥವಾ ₹99 ರಿಂದ ಪೋಸ್ಟರ್‌ಗಳು, ₹199 ರಿಂದ ಲೋಗೋಗಳು ಮತ್ತು ₹499 ರಿಂದ ವೆಬ್‌ಸೈಟ್‌ಗಳನ್ನು ಪಡೆಯಿರಿ. ಅಂತಿಮ ವಿತರಣೆಗೂ ಮುನ್ನ ಪ್ರತಿಯೊಂದು ಪ್ರಾಜೆಕ್ಟ್ ಅನ್ನು ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಪರಿಶೀಲಿಸಿ ಅನುಮೋದಿಸುತ್ತದೆ.',
            'Start with a Free Consultation (₹0) or launch digital posters from ₹99, logos from ₹199, and websites from ₹499. Every project is reviewed and approved by Sandhya Enterprises before final delivery.'
          )}
        </p>

        {/* 3 Core Trust Guarantees */}
        <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-left">
          <div className="p-3.5 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200/60 dark:border-indigo-800/60 flex items-start gap-2.5">
            <ShieldCheck className="w-4 h-4 text-indigo-600 dark:text-cyan-400 shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-bold text-slate-900 dark:text-white">
                {t('ತಜ್ಞರಿಂದ ಪರಿಶೀಲಿತ ಗುಣಮಟ್ಟ', 'Human-Reviewed Quality')}
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                {t('ನಿಮಗೆ ಪ್ರಿವ್ಯೂ ಕಳುಹಿಸುವ ಮೊದಲು ಪ್ರತಿಯೊಂದು ಡ್ರಾಫ್ಟ್ ಅನ್ನು ಅಡ್ಮಿನ್ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ನಲ್ಲಿ ಪರಿಶೀಲಿಸಲಾಗುತ್ತದೆ.', 'Every studio draft is inspected in our Admin Dashboard before you see a preview.')}
              </div>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-200/60 dark:border-emerald-800/60 flex items-start gap-2.5">
            <Lock className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-bold text-slate-900 dark:text-white">
                {t('ಮೊದಲು ವಾಟರ್‌ಮಾರ್ಕ್ ಪ್ರಿವ್ಯೂ', 'Watermarked Preview First')}
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                {t('ಪ್ರಿವ್ಯೂ ಪರಿಶೀಲಿಸಿ, ತಿದ್ದುಪಡಿ ಕೇಳಿ ಮತ್ತು UPI ದೃಢೀಕರಣದ ನಂತರ ಮುಖ್ಯ ಫೈಲ್‌ಗಳನ್ನು ಪಡೆಯಿರಿ.', 'Inspect your preview, request revisions, and unlock master files after UPI verification.')}
              </div>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-amber-50/70 dark:bg-amber-950/40 border border-amber-200/60 dark:border-amber-800/60 flex items-start gap-2.5">
            <Calculator className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-bold text-slate-900 dark:text-white">
                {t('ದೊಡ್ಡ ಪ್ರಾಜೆಕ್ಟ್‌ಗಳಿಗೆ ಕಸ್ಟಮ್ ದರ', 'Custom Quote for Advanced')}
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                {t('ಬಹು-ಪುಟದ ಪೋರ್ಟಲ್‌ಗಳು ಅಥವಾ ವಿಶೇಷ ವ್ಯವಸ್ಥೆಗಳು ಬೇಕೇ? 10 ಸೆಕೆಂಡ್‌ನಲ್ಲಿ ಅಂದಾಜು ಪಡೆಯಿರಿ.', 'Need multi-page portals or custom business systems? Calculate an estimate in 10 seconds.')}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Core Website & Custom Flagship Tiers (₹499 / ₹999 / Custom Quote) */}
      <div className="space-y-6">
        <div className="text-center space-y-1">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-cyan-400">
            {t('ವೆಬ್‌ಸೈಟ್ ಅಭಿವೃದ್ಧಿ ಮತ್ತು ಕಸ್ಟಮ್ ಪರಿಹಾರಗಳು', 'Website Development & Custom Solutions')}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            {t('ಇಂದೇ ನಿಮ್ಮ ವ್ಯಾಪಾರವನ್ನು ಆನ್‌ಲೈನ್‌ಗೆ ತಂದುಕೊಳ್ಳಿ', 'Launch Your Business Online Today')}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 max-w-xl mx-auto">
            {t('ಸುರಕ್ಷಿತ UPI ಪಾವತಿ (sandhya@ybl / sandhya@ibl) ಮತ್ತು ಪೂರ್ಣ ವಾಣಿಜ್ಯ ಹಕ್ಕುಗಳೊಂದಿಗೆ ವೇಗದ ಮೊಬೈಲ್-ಸ್ನೇಹಿ ವೆಬ್‌ಸೈಟ್‌ಗಳು.', 'Fast mobile-responsive websites backed by manual UPI confirmation (sandhya@ybl / sandhya@ibl) and commercial ownership.')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch pt-4">
          
          {/* TIER 1: Landing Page Website - ₹499 */}
          <div className="p-7 rounded-3xl bg-white dark:bg-[#0c1222] border border-slate-200 dark:border-slate-800 flex flex-col justify-between space-y-6 shadow-sm hover:border-slate-300 dark:hover:border-slate-700 transition-all">
            <div className="space-y-4">
              <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                <span className="font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  {t('ಆರಂಭಿಕ ಪ್ಯಾಕೇಜ್', 'Launch Starter')}
                </span>
                <span className="font-mono">{t('3 ದಿನಗಳಲ್ಲಿ', '3 Days SLA')}</span>
              </div>

              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  {t('ಲ್ಯಾಂಡಿಂಗ್ ಪೇಜ್ ವೆಬ್‌ಸೈಟ್', 'Landing Page Website')}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                  {t('ಸ್ಥಳೀಯ ವ್ಯಾಪಾರಗಳು, ವೃತ್ತಿಪರರು ಮತ್ತು ಪ್ರಚಾರಕ್ಕಾಗಿ ವೇಗದ ಸಿಂಗಲ್ ಪೇಜ್ ವೆಬ್‌ಸೈಟ್.', 'High-speed, conversion-focused single page for local businesses, creators, and campaigns.')}
                </p>
              </div>

              <div className="pt-2">
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white font-mono tabular-nums">
                    ₹499
                  </span>
                  <span className="text-xs text-slate-400 font-medium">{t('ಆರಂಭಿಕ ದರ', 'launch price')}</span>
                </div>
                <div className="text-xs font-semibold text-indigo-600 dark:text-cyan-400 mt-1.5 flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5" />
                  <span>{t('50% ಮುಂಗಡ: ₹250 · ಬಾಕಿ: ₹249', '50% Advance: ₹250 · Balance: ₹249')}</span>
                </div>
              </div>

              <div className="space-y-2.5 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span className="font-semibold text-slate-800 dark:text-slate-200">{t('ಮೊಬೈಲ್-ಸ್ನೇಹಿ ಸಿಂಗಲ್-ಪೇಜ್ ವಿನ್ಯಾಸ', 'Responsive Single-Page Design')}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>{t('ತಕ್ಷಣ ವಾಟ್ಸಾಪ್ ಚಾಟ್ ಸಂಪರ್ಕ', 'Instant WhatsApp Chat Integration')}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>{t('ಗ್ರಾಹಕರ ವಿಚಾರಣೆ ಫಾರ್ಮ್', 'Lead Capture Contact Form')}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>{t('ವೇಗದ ಮೊಬೈಲ್ ಲೋಡಿಂಗ್', 'Fast Mobile Loading Speed')}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>{t('ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಪರಿಶೀಲನೆ ಮತ್ತು ಅನುಮೋದನೆ', 'Reviewed & Approved by Sandhya Enterprises')}</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => onOpenOrderModal('landing-page')}
              className="w-full py-3 px-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-900 dark:text-white text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5"
            >
              <span>{t('ಲ್ಯಾಂಡಿಂಗ್ ಪೇಜ್ ಆರ್ಡರ್ ಮಾಡಿ (₹499)', 'Order Landing Page (₹499)')}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* TIER 2: One Page Business Website - ₹999 (Most Popular) */}
          <div className="p-7 rounded-3xl bg-slate-900 dark:bg-[#060913] border-2 border-indigo-500 text-white flex flex-col justify-between space-y-6 relative shadow-2xl">
            <div className="space-y-4">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-bold uppercase tracking-wider text-cyan-300">
                  {t('ವ್ಯಾಪಾರಕ್ಕೆ ಉತ್ತಮ · ಹೆಚ್ಚು ಜನಪ್ರಿಯ', 'Best for Businesses · Most Popular')}
                </span>
                <span className="text-indigo-200 font-mono">{t('4 ದಿನಗಳಲ್ಲಿ', '4 Days Turnaround')}</span>
              </div>

              <div>
                <h3 className="text-xl font-bold text-white">
                  {t('ಒನ್ ಪೇಜ್ ಬ್ಯುಸಿನೆಸ್ ವೆಬ್‌ಸೈಟ್', 'One Page Business Website')}
                </h3>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                  {t('ಸೇವೆಗಳು, ಗ್ಯಾಲರಿ, ವಿಮರ್ಶೆಗಳು ಮತ್ತು ಗೂಗಲ್ ಮ್ಯಾಪ್‌ನೊಂದಿಗೆ ಸಂಪೂರ್ಣ ಡಿಜಿಟಲ್ ವೆಬ್‌ಸೈಟ್.', 'Complete all-in-one digital storefront with services, gallery, reviews, and Google Maps.')}
                </p>
              </div>

              <div className="pt-2">
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl sm:text-4xl font-extrabold text-white font-mono tabular-nums">
                    ₹999
                  </span>
                  <span className="text-xs text-slate-400 font-medium">{t('ಸಂಪೂರ್ಣ ದರ', 'all-inclusive')}</span>
                </div>
                <div className="text-xs font-semibold text-cyan-300 mt-1.5 flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{t('50% ಮುಂಗಡ: ₹500 · ಬಾಕಿ: ₹499', '50% Advance: ₹500 · Balance: ₹499')}</span>
                </div>
              </div>

              <div className="space-y-2.5 pt-4 border-t border-slate-800 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span className="font-semibold text-white">{t('ಸಂಪೂರ್ಣ ವ್ಯಾಪಾರ ಪರಿಚಯ ಮತ್ತು ಹೀರೋ ವಿಭಾಗ', 'Full Business Overview & Hero')}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>{t('ಸೇವೆಗಳು, ದರ ಮತ್ತು ಫೋಟೋ ಗ್ಯಾಲರಿ', 'Services, Pricing & Portfolio Gallery')}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>{t('ಗೂಗಲ್ ಬ್ಯುಸಿನೆಸ್ ಪ್ರೊಫೈಲ್ ಮತ್ತು ಮ್ಯಾಪ್ಸ್', 'Google Business Profile & Maps Embed')}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>{t('ವಾಟ್ಸಾಪ್ + ನೇರ ಫೋನ್ ಕರೆ ಬಟನ್', 'WhatsApp + Direct Phone Call CTAs')}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>{t('ವಾಟರ್‌ಮಾರ್ಕ್ ಪ್ರಿವ್ಯೂ ಮತ್ತು ತಿದ್ದುಪಡಿಗಳು', 'Watermarked Preview & Revisions')}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>{t('ಪೂರ್ಣ ಸೋರ್ಸ್ ಕೋಡ್ ಮತ್ತು ಮಾಲೀಕತ್ವ', 'Full Source Code & Commercial Ownership')}</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => onOpenOrderModal('one-page-business')}
              className="w-full py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-all shadow-lg shadow-indigo-500/25 cursor-pointer flex items-center justify-center gap-1.5"
            >
              <span>{t('ಬ್ಯುಸಿನೆಸ್ ವೆಬ್‌ಸೈಟ್ ಆರ್ಡರ್ (₹999)', 'Order Business Site (₹999)')}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* TIER 3: Advanced Custom Project - Custom Quote */}
          <div className="p-7 rounded-3xl bg-white dark:bg-[#0c1222] border border-slate-200 dark:border-slate-800 flex flex-col justify-between space-y-6 shadow-sm hover:border-slate-300 dark:hover:border-slate-700 transition-all">
            <div className="space-y-4">
              <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                <span className="font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  {t('ವಿಶೇಷ ಪರಿಹಾರಗಳು', 'Advanced Solutions')}
                </span>
                <span className="font-mono">{t('ಅನುಕೂಲಕರ ಸಮಯ', 'Flexible SLA')}</span>
              </div>

              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  {t('ಮುಂದುವರಿದ ಕಸ್ಟಮ್ ಪ್ರಾಜೆಕ್ಟ್', 'Advanced Custom Project')}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                  {t('ಬಹು-ಪುಟದ ಪೋರ್ಟಲ್‌ಗಳು, ಇ-ಕಾಮರ್ಸ್ ಕ್ಯಾಟಲಾಗ್ ಮತ್ತು ಕಸ್ಟಮ್ ವ್ಯಾಪಾರ ವೆಬ್ ವ್ಯವಸ್ಥೆಗಳಿಗಾಗಿ.', 'For multi-page portals, e-commerce catalogs, custom web platforms, and business workflow solutions.')}
                </p>
              </div>

              <div className="pt-2">
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl sm:text-4xl font-extrabold text-indigo-600 dark:text-cyan-400 tracking-tight">
                    {t('ಕಸ್ಟಮ್ ದರ', 'Custom Quote')}
                  </span>
                </div>
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-1.5 flex items-center gap-1.5">
                  <Calculator className="w-3.5 h-3.5 text-indigo-500" />
                  <span>{t('ತಕ್ಷಣ ದರ ಅಂದಾಜು ಅಥವಾ ಉಚಿತ ಸಮಾಲೋಚನೆ', 'Instant Quote Estimate or Free Consultation')}</span>
                </div>
              </div>

              <div className="space-y-2.5 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span className="font-semibold text-slate-800 dark:text-slate-200">{t('ಬಹು-ಪುಟದ ಫುಲ್-ಸ್ಟ್ಯಾಕ್ ವೆಬ್ ನಿರ್ಮಾಣ', 'Multi-Page Full-Stack Engineering')}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>{t('ಕಸ್ಟಮ್ ವ್ಯಾಪಾರ ಟೂಲ್ಸ್ ಮತ್ತು ವರ್ಕ್‌ಫ್ಲೋ', 'Custom Business Tools & Workflow Systems')}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>{t('ಅಡ್ಮಿನ್ ಮತ್ತು ಗ್ರಾಹಕ ಪೋರ್ಟಲ್ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್', 'Admin & Customer Portal Dashboards')}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>{t('ಪಾವತಿ ಗೇಟ್‌ವೇ ಮತ್ತು ಡೇಟಾಬೇಸ್ ಸೆಟಪ್', 'Payment Gateway & Database Setup')}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>{t('ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ವಿಶೇಷ ಬೆಂಬಲ', 'Dedicated Sandhya Enterprises Support')}</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => onOpenOrderModal('custom-advanced')}
              className="w-full py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-950 text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5"
            >
              <span>{t('ಕಸ್ಟಮ್ ಸೇವೆ ವಿನಂತಿಸಿ', 'Request Custom Quote')}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>
      </div>

      {/* 3. All Starter Digital Services Under ₹1,000 */}
      <div className="space-y-6 pt-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-cyan-400">
              {t('ಕೈಗೆಟುಕುವ ದೈನಂದಿನ ಪರಿಹಾರಗಳು', 'Affordable Everyday Solutions')}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
              {t('ಆರಂಭಿಕ ಸೇವೆಗಳ ಪಟ್ಟಿ (₹0 – ₹499)', 'Starter Services Catalog (₹0 – ₹499)')}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              {t('ವೇಗದ, ಬಜೆಟ್ ಸ್ನೇಹಿ ಬ್ರ್ಯಾಂಡಿಂಗ್, ಸೋಷಿಯಲ್ ಮೀಡಿಯಾ, ರೆಸ್ಯೂಮ್, ವಿಡಿಯೋ ಸ್ಕ್ರಿಪ್ಟ್ ಮತ್ತು ಲ್ಯಾಂಡಿಂಗ್ ಪೇಜ್‌ಗಳು.', 'Fast, budget-friendly branding, social media, resumes, video scripts, and landing pages.')}
            </p>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs text-slate-600 dark:text-slate-300">
            <Clock className="w-3.5 h-3.5 text-indigo-500" />
            <span>{t('24 – 72 ಗಂಟೆಗಳಲ್ಲಿ ತಜ್ಞರ ಪರಿಶೀಲಿತ ವಿತರಣೆ', '24h – 72h Human-Reviewed Delivery')}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {starterGridServices.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="p-6 rounded-3xl bg-white dark:bg-[#0c1222] border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between space-y-4 hover:border-indigo-400 dark:hover:border-cyan-500/60 transition-all"
              >
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-2xl bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-cyan-400 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>

                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      {item.category}
                    </div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white mt-0.5">
                      {item.title}
                    </h3>
                  </div>

                  <div className="pt-1">
                    <div className="text-2xl font-black text-slate-900 dark:text-white font-mono tabular-nums">
                      {item.priceLabel}
                    </div>
                    <div className="text-[11px] text-indigo-600 dark:text-cyan-400 font-semibold mt-0.5">
                      {item.subLabel}
                    </div>
                  </div>

                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {item.desc}
                  </p>

                  <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">
                    {item.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => onOpenOrderModal(item.id)}
                  className="w-full py-2.5 px-3 rounded-xl bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-950/60 dark:hover:bg-indigo-900/60 text-indigo-700 dark:text-cyan-300 text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1"
                >
                  <span>{item.cta}</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* 4. Custom Quote Banner */}
      <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-indigo-900 via-slate-900 to-[#060913] text-white border border-indigo-800/60 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-cyan-300">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t('ಮುಂದುವರಿದ ಡಿಜಿಟಲ್ ವ್ಯವಸ್ಥೆಗಳಿಗೆ ಕಸ್ಟಮ್ ದರ', 'Custom Quote for Advanced Digital Systems')}</span>
            </div>
            
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {t('ಇ-ಕಾಮರ್ಸ್, ಕಸ್ಟಮ್ ಸಾಫ್ಟ್‌ವೇರ್ ಅಥವಾ ಬಹು-ಸೇವೆಗಳ ಪ್ಯಾಕೇಜ್ ಬೇಕೇ?', 'Need E-Commerce, Custom Software, or Multi-Service Bundles?')}
            </h3>
            
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {t(
                'ಪ್ರತಿಯೊಂದು ದೊಡ್ಡ ಪ್ರಾಜೆಕ್ಟ್‌ಗೂ ನಿಮ್ಮ ಅಗತ್ಯ ಮತ್ತು ಬಜೆಟ್‌ಗೆ ತಕ್ಕಂತೆ ಕಸ್ಟಮ್ ದರ ನೀಡಲಾಗುತ್ತದೆ. ತಕ್ಷಣ ದರ ಅಂದಾಜು ಪಡೆಯಿರಿ ಅಥವಾ ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಜೊತೆ ಮಾತನಾಡಿ.',
                'Every advanced project uses a fair Custom Quote tailored to your exact features and budget. Generate an instant scope estimate or chat with Sandhya Enterprises on WhatsApp.'
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={() => onOpenOrderModal('custom-advanced')}
              className="px-5 py-3 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white font-bold text-xs shadow-lg transition-all flex items-center gap-2 cursor-pointer"
            >
              <Calculator className="w-4 h-4" />
              <span>{t('ಕಸ್ಟಮ್ ಪ್ರಾಜೆಕ್ಟ್ ವಿನಂತಿಸಿ', 'Request Custom Project')}</span>
            </button>

            <a
              href="https://wa.me/918073407706?text=Hi%20Sandhya%20Enterprises%2C%20I%20need%20a%20custom%20quote%20for%20my%20project"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-all flex items-center gap-2 shadow-sm"
            >
              <MessageSquare className="w-4 h-4" />
              <span>{t('ವಾಟ್ಸಾಪ್: +91 8073407706', 'WhatsApp: +91 8073407706')}</span>
            </a>
          </div>
        </div>
      </div>

      {/* 5. Interactive Milestone Payment Calculator (₹99 to ₹25,000) */}
      <div className="p-8 rounded-3xl bg-slate-50 dark:bg-[#0c1222] border border-slate-200 dark:border-slate-800 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-indigo-600 dark:text-cyan-400 uppercase">
              <Sliders className="w-4 h-4" />
              <span>{t('ಹಂತ ಹಂತದ ಪಾವತಿ ಕ್ಯಾಲ್ಕುಲೇಟರ್', 'Milestone Payment Split Calculator')}</span>
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-1">
              {t('ನಿಮ್ಮ 50% ಮುಂಗಡ ಮತ್ತು ಅಂತಿಮ ಬಾಕಿ ಅಂದಾಜು ನೋಡಿ', 'Estimate Your 50% Advance & Final Balance')}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              {t('ಯಾವುದೇ ಪ್ರಾಜೆಕ್ಟ್ ಬಜೆಟ್ ಆರಂಭ ಮತ್ತು ಅಂತಿಮ ಫೈಲ್ ವಿತರಣೆಯ ನಡುವೆ ಹೇಗೆ ವಿಭಾಗವಾಗುತ್ತದೆ ಎಂಬುದನ್ನು ನೋಡಿ.', 'Slide to see how any project budget is divided safely between start and final file release.')}
            </p>
          </div>
          
          <button
            onClick={() => onOpenOrderModal('custom-advanced')}
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center gap-1.5 self-start sm:self-auto cursor-pointer shadow-sm transition-all"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t('ಕಸ್ಟಮ್ ಸೇವೆ ವಿನಂತಿಸಿ', 'Request Custom Scope')}</span>
          </button>
        </div>

        <div className="space-y-3">
          <div className="flex justify-between items-center text-xs font-semibold">
            <span className="text-slate-600 dark:text-slate-400">{t('ಆಯ್ಕೆಮಾಡಿದ ಪ್ರಾಜೆಕ್ಟ್ ಬಜೆಟ್:', 'Selected Project Budget:')}</span>
            <span className="text-2xl font-mono font-black text-slate-900 dark:text-white tabular-nums">
              ₹{sliderAmount.toLocaleString('en-IN')}
            </span>
          </div>
          
          <input
            type="range"
            min={99}
            max={25000}
            step={100}
            value={sliderAmount}
            onChange={(e) => setSliderAmount(Number(e.target.value))}
            className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-600"
          />

          <div className="flex justify-between text-[11px] text-slate-400 font-mono">
            <span>{t('₹99 (ಪೋಸ್ಟರ್)', '₹99 (Poster)')}</span>
            <span>{t('₹499 (ಲ್ಯಾಂಡಿಂಗ್ ಪೇಜ್)', '₹499 (Landing Page)')}</span>
            <span>{t('₹999 (ಬ್ಯುಸಿನೆಸ್ ಸೈಟ್)', '₹999 (Business Site)')}</span>
            <span>{t('₹25,000 (ಕಸ್ಟಮ್ ಪ್ಲಾಟ್‌ಫಾರ್ಮ್)', '₹25,000 (Custom Platform)')}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div className="p-4 rounded-2xl bg-white dark:bg-[#060913] border border-slate-200 dark:border-slate-800 space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase text-indigo-600 dark:text-cyan-400">
                {t('ಹಂತ 1: ಮುಂಗಡ ಪಾವತಿ (50%)', 'Milestone 1: Advance Payment (50%)')}
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-cyan-300">
                {t('UPI ದೃಢೀಕೃತ ಆರಂಭ', 'UPI Verified Start')}
              </span>
            </div>
            
            <div className="text-2xl font-extrabold text-indigo-600 dark:text-cyan-400 font-mono tabular-nums">
              ₹{calculatedAdvance.toLocaleString('en-IN')}
            </div>
            
            <p className="text-[11px] text-slate-500">
              {t('ಕೆಲಸ ಮತ್ತು ಅಡ್ಮಿನ್ ಪರಿಶೀಲನೆ ಆರಂಭಿಸಲು PhonePe QR ಅಥವಾ UPI (sandhya@ybl / sandhya@ibl) ಮೂಲಕ ಪಾವತಿಸಿ.', 'Paid via PhonePe QR or UPI (sandhya@ybl / sandhya@ibl) to begin production and Admin review.')}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white dark:bg-[#060913] border border-slate-200 dark:border-slate-800 space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase text-emerald-600 dark:text-emerald-400">
                {t('ಹಂತ 2: ಅಂತಿಮ ವಿತರಣೆ (50%)', 'Milestone 2: Final Release (50%)')}
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-300">
                {t('ಪ್ರಿವ್ಯೂ ಅನುಮೋದನೆಯ ನಂತರ', 'After Preview Approval')}
              </span>
            </div>
            
            <div className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 font-mono tabular-nums">
              ₹{calculatedBalance.toLocaleString('en-IN')}
            </div>
            
            <p className="text-[11px] text-slate-500">
              {t('ವಾಟರ್‌ಮಾರ್ಕ್ ಪ್ರಿವ್ಯೂ ಪರಿಶೀಲಿಸಿ ಅಂತಿಮ ವಿನ್ಯಾಸವನ್ನು ಒಪ್ಪಿದ ನಂತರವೇ ಪಾವತಿಸಿ.', 'Settled only after inspecting your watermarked preview and approving the final design.')}
            </p>
          </div>
        </div>
      </div>

      {/* 6. Package Comparison Matrix */}
      <div className="space-y-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
            {t('ಪ್ಯಾಕೇಜ್ ಹೋಲಿಕೆ', 'Side-by-Side Comparison')}
          </span>
          <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-0.5">
            {t('ವೆಬ್‌ಸೈಟ್ ಮತ್ತು ಕಸ್ಟಮ್ ಪರಿಹಾರದ ವಿವರಗಳು', 'Website & Custom Solution Inclusions')}
          </h3>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0c1222] overflow-x-auto shadow-sm">
          <table className="w-full text-xs">
            <thead className="bg-slate-50 dark:bg-[#060913]/70 border-b border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300">
              <tr>
                <th className="py-3.5 px-5 text-left font-bold">{t('ವೈಶಿಷ್ಟ್ಯ / ಸೌಲಭ್ಯ', 'Feature / Inclusion')}</th>
                <th className="py-3.5 px-5 text-left font-bold w-1/4">{t('ಲ್ಯಾಂಡಿಂಗ್ ಪೇಜ್ (₹499)', 'Landing Page (₹499)')}</th>
                <th className="py-3.5 px-5 text-left font-bold w-1/4 text-indigo-600 dark:text-cyan-400">{t('ಬ್ಯುಸಿನೆಸ್ ಸೈಟ್ (₹999)', 'Business Site (₹999)')}</th>
                <th className="py-3.5 px-5 text-left font-bold w-1/4">{t('ಮುಂದುವರಿದ (ಕಸ್ಟಮ್ ದರ)', 'Advanced (Custom Quote)')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {comparisonRows.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                  <td className="py-3.5 px-5 font-semibold text-slate-800 dark:text-slate-200">
                    {row.feature}
                  </td>
                  <td className="py-3.5 px-5 text-slate-600 dark:text-slate-400">
                    {row.starter}
                  </td>
                  <td className="py-3.5 px-5 text-indigo-600 dark:text-cyan-400 font-medium">
                    {row.business}
                  </td>
                  <td className="py-3.5 px-5 text-slate-800 dark:text-slate-200 font-medium">
                    {row.custom}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
