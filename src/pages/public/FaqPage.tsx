import React, { useState } from 'react';
import { getLocalizedFaqList } from '../../data/servicesData';
import { ChevronDown, ChevronUp, Search, Phone, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export const FaqPage: React.FC = () => {
  const { lang, t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', knMatch: 'all', label: t('ಎಲ್ಲಾ ಪ್ರಶ್ನೆಗಳು', 'All Questions') },
    { id: 'Workflow', knMatch: 'ಪ್ರಕ್ರಿಯೆ', label: t('ಪ್ರಾಜೆಕ್ಟ್ ಮತ್ತು ಪರಿಶೀಲನೆ', 'Project & Review Workflow') },
    { id: 'Pricing', knMatch: 'ದರಗಳು', label: t('ದರ ಮತ್ತು ಅಂದಾಜು', 'Pricing & Quotes') },
    { id: 'Payments', knMatch: 'ಪಾವತಿಗಳು', label: t('UPI ಮತ್ತು ಪಾವತಿ', 'UPI & Payments') },
    { id: 'Revisions', knMatch: 'ತಿದ್ದುಪಡಿಗಳು', label: t('ತಿದ್ದುಪಡಿಗಳು', 'Revisions') },
    { id: 'Delivery', knMatch: 'ವಿತರಣೆ', label: t('ಅಂತಿಮ ವಿತರಣೆ', 'Final Delivery') },
    { id: 'General', knMatch: 'ಸಾಮಾನ್ಯ', label: t('ಸಾಮಾನ್ಯ ಮತ್ತು ಬೆಂಬಲ', 'General & Support') },
  ];

  const faqList = getLocalizedFaqList(lang);
  const activeCatObj = categories.find((c) => c.id === selectedCategory);

  const filteredFaqs = faqList.filter((faq) => {
    const matchesCat =
      selectedCategory === 'all' ||
      faq.category === selectedCategory ||
      (activeCatObj && faq.category === activeCatObj.knMatch) ||
      (selectedCategory === 'General' && faq.category === 'ಬೆಂಬಲ');
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      faq.question.toLowerCase().includes(q) ||
      faq.answer.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  const toggleAccordion = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
      
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="inline-flex flex-wrap items-center justify-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
          <span className="text-indigo-600 dark:text-indigo-400 font-bold">{t('ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳು (FAQ)', 'Frequently Asked Questions')}</span>
          <span aria-hidden="true">·</span>
          <span>{t('ಪಾರದರ್ಶಕ ನಿಯಮಗಳು', 'Transparent Policies')}</span>
          <span aria-hidden="true">·</span>
          <span>{t('ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್', 'Sandhya Enterprises Operations')}</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          {t('ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಸೇವೆಗಳ ಕುರಿತು ಸ್ಪಷ್ಟ ಉತ್ತರಗಳು', 'Clear Answers About Sandhya Enterprises Workflows')}
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl mx-auto">
          {t(
            'ಮುಂಗಡ ಪಾವತಿ, ತಿದ್ದುಪಡಿಗಳು, ಬಿಲ್ಲಿಂಗ್ ಮತ್ತು ಪ್ರಾಜೆಕ್ಟ್ ವಿತರಣೆಯ ಕುರಿತು ನೀವು ತಿಳಿಯಬೇಕಾದ ಎಲ್ಲಾ ಮಾಹಿತಿ ಇಲ್ಲಿದೆ.',
            'Everything you need to know about milestone advance payments, revisions, billing, and project delivery across India.'
          )}
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="space-y-4">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder={t('ಪ್ರಶ್ನೆಗಳನ್ನು ಹುಡುಕಿ (ಉದಾ: ಮುಂಗಡ, UPI, ತಿದ್ದುಪಡಿ, ಸಮಯ)...', 'Search questions (e.g. advance, UPI, revisions, timeline)...')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-2xl bg-white dark:bg-[#0c1222] border border-slate-200 dark:border-slate-800 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm"
          />
        </div>

        {/* Categories */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setSelectedCategory(c.id)}
              className={`py-1.5 px-3 rounded-xl font-semibold whitespace-nowrap transition-colors cursor-pointer border ${
                selectedCategory === c.id
                  ? 'border-indigo-600 bg-indigo-600 text-white shadow-sm'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0c1222] text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* Accordion List */}
      <div className="space-y-4">
        {filteredFaqs.length === 0 ? (
          <div className="p-8 rounded-2xl border border-slate-200 dark:border-slate-800 text-center text-xs text-slate-500">
            {t(
              `"${searchQuery}" ಗಾಗಿ ಯಾವುದೇ ಪ್ರಶ್ನೆಗಳು ಸಿಗಲಿಲ್ಲ. ತಕ್ಷಣ ಸಹಾಯಕ್ಕಾಗಿ +91 8073407706 ಗೆ ಕರೆ ಮಾಡಿ.`,
              `No matching questions found for "${searchQuery}". Call our helpline at +91 8073407706 for instant clarification.`
            )}
          </div>
        ) : (
          filteredFaqs.map((faq, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0c1222] overflow-hidden shadow-sm transition-colors"
            >
              <button
                onClick={() => toggleAccordion(idx)}
                className="w-full p-6 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors"
              >
                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-mono font-bold text-indigo-600 dark:text-indigo-400">
                    {faq.category}
                  </span>
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                    {faq.question}
                  </h3>
                </div>
                <div className="p-1 rounded-lg text-slate-400">
                  {openIndex === idx ? (
                    <ChevronUp className="w-5 h-5" />
                  ) : (
                    <ChevronDown className="w-5 h-5" />
                  )}
                </div>
              </button>

              {openIndex === idx && (
                <div className="px-6 pb-6 pt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed border-t border-slate-100 dark:border-slate-800/80 animate-in fade-in duration-150">
                  {faq.answer}
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Direct Contact Banner */}
      <div className="p-8 rounded-3xl bg-slate-50 dark:bg-[#0c1222] border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
        <div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            {t('ಇಲ್ಲಿ ಪಟ್ಟಿ ಮಾಡದ ಬೇರೆ ಪ್ರಶ್ನೆ ಇದೆಯೇ?', 'Have a unique question not listed here?')}
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            {t('ನಮ್ಮ ಗ್ರಾಹಕ ಸೇವಾ ತಂಡ ಫೋನ್ ಅಥವಾ ವಾಟ್ಸಾಪ್ ಮೂಲಕ ಸದಾ ಲಭ್ಯವಿದೆ.', 'Our customer operations leads are on standby via phone or WhatsApp.')}
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href="tel:+918073407706"
            className="px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors flex items-center gap-1.5"
          >
            <Phone className="w-3.5 h-3.5 text-indigo-500" />
            <span>{t('ಕರೆ ಮಾಡಿ +91 8073407706', 'Call +91 8073407706')}</span>
          </a>
          <a
            href="https://wa.me/918073407706?text=Hi%20Sandhya%20Enterprises%2C%20I%20have%20a%20question%20about%20your%20services"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors flex items-center gap-1.5"
          >
            <span>{t('ವಾಟ್ಸಾಪ್', 'WhatsApp')}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

    </div>
  );
};
