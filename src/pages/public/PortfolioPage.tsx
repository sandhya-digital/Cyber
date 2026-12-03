import React, { useState } from 'react';
import { PORTFOLIO_LIST, getLocalizedPortfolio } from '../../data/servicesData';
import { ArrowRight, Check, X, ArrowUpRight } from 'lucide-react';
import { PortfolioItem } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { resolveAssetPath } from '../../utils/assets';

interface PortfolioPageProps {
  onOpenOrderModal: (serviceId?: string) => void;
}

export const PortfolioPage: React.FC<PortfolioPageProps> = ({ onOpenOrderModal }) => {
  const { lang, t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  const categories = [
    { id: 'all', label: t('ಎಲ್ಲಾ ಪ್ರಾಜೆಕ್ಟ್‌ಗಳು', 'All Case Studies') },
    { id: 'web', label: t('ವೆಬ್‌ಸೈಟ್ ಅಭಿವೃದ್ಧಿ', 'Website Development') },
    { id: 'brand', label: t('ಬ್ರ್ಯಾಂಡಿಂಗ್ ಮತ್ತು ಪೋಸ್ಟರ್', 'Branding & Posters') },
    { id: 'content', label: t('ಕಂಟೆಂಟ್ ಮತ್ತು ಕ್ರಿಯೇಟಿವ್', 'Content & Creative') },
  ];

  const localizedItems = PORTFOLIO_LIST.map((item) => getLocalizedPortfolio(item, lang));

  const filteredItems = localizedItems.filter((item) => {
    if (selectedCategory === 'all') return true;
    const raw = PORTFOLIO_LIST.find((r) => r.id === item.id) || item;
    const cat = raw.category.toLowerCase();
    if (selectedCategory === 'web') return cat.includes('website') || cat.includes('web');
    if (selectedCategory === 'brand') return cat.includes('brand') || cat.includes('poster') || cat.includes('logo');
    if (selectedCategory === 'content') return cat.includes('creative') || cat.includes('content');
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
      
      {/* Header */}
      <div className="max-w-3xl space-y-4">
        <div className="inline-flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
          <span className="text-indigo-600 dark:text-indigo-400 font-bold">{t('ಗ್ರಾಹಕರ ಪ್ರಾಜೆಕ್ಟ್‌ಗಳು', 'Client Showcase')}</span>
          <span aria-hidden="true">·</span>
          <span>{t('ಭಾರತದಾದ್ಯಂತ ವ್ಯಾಪಾರ ಉದಾಹರಣೆಗಳು', 'Pan-India Commercial Case Studies')}</span>
          <span aria-hidden="true">·</span>
          <span>{t('ದೃಢೀಕೃತ ಫಲಿತಾಂಶಗಳು', 'Verifiable Outbound Results')}</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          {t('ಭಾರತದಾದ್ಯಂತ ಪ್ರಮುಖ ವ್ಯಾಪಾರಗಳಿಗಾಗಿ ನಿರ್ಮಿಸಲಾಗಿದೆ', 'Crafted for Category Leaders Across India')}
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
          {t(
            'ಪ್ರಚಾರ ಪೋಸ್ಟರ್‌ಗಳು ಮತ್ತು ಲೋಗೋ ವಿನ್ಯಾಸದಿಂದ ಹಿಡಿದು ಕಸ್ಟಮ್ ವೆಬ್‌ಸೈಟ್‌ಗಳವರೆಗೆ, ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಹೇಗೆ ವೃತ್ತಿಪರ ಡಿಜಿಟಲ್ ಸೇವೆಗಳನ್ನು ಒದಗಿಸುತ್ತದೆ ಎಂಬುದನ್ನು ನೋಡಿ.',
            'From custom promotional posters and brand identities to responsive websites, explore sample digital projects crafted by Sandhya Enterprises.'
          )}
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 text-xs">
        {categories.map((c) => (
          <button
            key={c.id}
            onClick={() => setSelectedCategory(c.id)}
            className={`py-2 px-4 rounded-xl font-semibold whitespace-nowrap transition-colors cursor-pointer border ${
              selectedCategory === c.id
                ? 'border-indigo-600 bg-indigo-600 text-white shadow-sm'
                : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0c1222] text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* Case studies list */}
      <div className="space-y-16">
        {filteredItems.map((item, index) => (
          <div
            key={item.id}
            className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-8 sm:p-10 rounded-3xl bg-white dark:bg-[#0c1222] border border-slate-200 dark:border-slate-800 shadow-sm ${
              index % 2 === 1 ? 'lg:flex-row-reverse' : ''
            }`}
          >
            {/* Image Side */}
            <div className={`lg:col-span-7 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
              <div
                onClick={() => setSelectedItem(item)}
                className="aspect-[4/3] rounded-2xl overflow-hidden bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg relative group cursor-pointer"
              >
                <img
                  src={resolveAssetPath(item.image)}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 px-3 py-1.5 rounded-xl bg-slate-950/80 backdrop-blur-md text-xs font-semibold text-white">
                  {item.category}
                </div>
                <div className="absolute bottom-4 right-4 px-3 py-1.5 rounded-xl bg-slate-950/80 backdrop-blur-md text-xs font-semibold text-white flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>{t('ವಿವರ ನೋಡಿ', 'View Case Details')}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>

            {/* Info Side */}
            <div className={`lg:col-span-5 space-y-5 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
              <div>
                <div className="text-xs font-mono font-semibold text-indigo-600 dark:text-indigo-400">
                  {item.client}
                </div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
                  {item.title}
                </h3>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {item.description}
              </p>

              {/* Quant Proof */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#141c33]/50 border border-slate-200/80 dark:border-slate-700/80">
                <div className="text-[10px] uppercase font-bold text-slate-400">{t('ಪ್ರಾಜೆಕ್ಟ್ ಸಾರಾಂಶ', 'Project Scope Summary')}</div>
                <div className="text-base font-extrabold text-emerald-600 dark:text-emerald-400 font-mono mt-0.5">
                  {item.metrics}
                </div>
              </div>

              {/* Deliverables List */}
              <div className="space-y-1.5">
                <div className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  {t('ಮುಖ್ಯ ವಿತರಣೆಗಳು:', 'Key Production Deliverables:')}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600 dark:text-slate-400">
                  {item.deliverables.map((del, i) => (
                    <div key={i} className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                      <span>{del}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex items-center gap-3">
                <button
                  onClick={() => onOpenOrderModal()}
                  className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-950 text-xs font-bold transition-all shadow-sm flex items-center gap-2 cursor-pointer"
                >
                  <span>{t('ಇದೇ ರೀತಿಯ ಸೇವೆ ಪಡೆಯಿರಿ', 'Build a Similar Solution')}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setSelectedItem(item)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                >
                  {t('ಪೂರ್ಣ ವಿವರ', 'Full Brief')}
                </button>
              </div>
            </div>

          </div>
        ))}
      </div>

      {/* Case Study Details Modal */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="bg-white dark:bg-[#0c1222] w-full max-w-2xl rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 sm:p-8 space-y-6 max-h-[85vh] overflow-y-auto text-xs">
            <div className="flex items-start justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
              <div>
                <span className="text-[10px] uppercase font-mono font-bold text-indigo-600 dark:text-indigo-400">
                  {selectedItem.client}
                </span>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-0.5">
                  {selectedItem.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedItem(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800">
              <img
                src={resolveAssetPath(selectedItem.image)}
                alt={selectedItem.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
              {selectedItem.description}
            </p>

            <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 space-y-1">
              <div className="text-[10px] uppercase font-bold text-emerald-800 dark:text-emerald-300">{t('ವಾಣಿಜ್ಯ ಫಲಿತಾಂಶ', 'Commercial Metric Achieved')}</div>
              <div className="text-base font-extrabold text-emerald-700 dark:text-emerald-200 font-mono">
                {selectedItem.metrics}
              </div>
            </div>

            <div className="space-y-2">
              <div className="font-bold text-slate-900 dark:text-white text-xs">{t('ವಿತರಿಸಿದ ಫೈಲ್‌ಗಳು:', 'Delivered Artifacts:')}</div>
              <div className="grid grid-cols-2 gap-2">
                {selectedItem.deliverables.map((del, i) => (
                  <div key={i} className="flex items-center gap-2 p-2 rounded-lg bg-slate-50 dark:bg-[#141c33]/50">
                    <Check className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                    <span>{del}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2 flex justify-end gap-3 border-t border-slate-100 dark:border-slate-800">
              <button
                onClick={() => setSelectedItem(null)}
                className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-semibold text-xs cursor-pointer"
              >
                {t('ಮುಚ್ಚಿ', 'Close')}
              </button>
              <button
                onClick={() => {
                  setSelectedItem(null);
                  onOpenOrderModal();
                }}
                className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <span>{t('ಇದೇ ರೀತಿಯ ಪ್ರಾಜೆಕ್ಟ್ ವಿನಂತಿಸಿ', 'Request Similar Project')}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
