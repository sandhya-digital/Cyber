import React, { useState, useEffect } from 'react';
import { X, ArrowRight, Compass, ShieldCheck, Lightbulb } from 'lucide-react';
import { api } from '../../services/api';
import { useLanguage } from '../../context/LanguageContext';

interface AIRecommendationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectService: (serviceId: string) => void;
}

export const AIRecommendationModal: React.FC<AIRecommendationModalProps> = ({
  isOpen,
  onClose,
  onSelectService,
}) => {
  const { lang, t } = useLanguage();
  const [businessNiche, setBusinessNiche] = useState('Local Retail & Business');
  const [primaryGoal, setPrimaryGoal] = useState('Acquire qualified enterprise leads');
  const [currentChallenge, setCurrentChallenge] = useState('');
  const [loading, setLoading] = useState(false);
  const [recommendation, setRecommendation] = useState<any>(null);

  useEffect(() => {
    if (isOpen) {
      setRecommendation(null);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleGetRecommendation = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await api.getAIRecommendation({
        businessNiche,
        primaryGoal,
        currentChallenge,
        lang,
      });
      setRecommendation(data);
    } catch {
      setRecommendation({
        analysis: t(
          'ಮೊಬೈಲ್-ಸ್ನೇಹಿ ವೆಬ್‌ಸೈಟ್ ಮತ್ತು ಉತ್ತಮ ಬ್ರ್ಯಾಂಡಿಂಗ್ ನಿಮ್ಮ ವ್ಯಾಪಾರಕ್ಕೆ 3 ಪಟ್ಟು ಹೆಚ್ಚು ಗ್ರಾಹಕರನ್ನು ತರುತ್ತದೆ.',
          'Establishing digital credibility through custom responsive web solutions yields higher customer conversion.'
        ),
        topRecommendedServiceId: 'one-page-business',
        bundleTitle: t('ಸಂಪೂರ್ಣ ವ್ಯಾಪಾರ ಬೆಳವಣಿಗೆ ಪ್ಯಾಕೇಜ್', 'Full-Funnel Digital Conversion Package'),
        services: [
          {
            title: t('ವೆಬ್‌ಸೈಟ್ ಅಭಿವೃದ್ಧಿ', 'Website Development'),
            rationale: t('ವೇಗದ ಮೊಬೈಲ್ ವೆಬ್‌ಸೈಟ್ ಗ್ರಾಹಕರ ನಂಬಿಕೆ ಹೆಚ್ಚಿಸುತ್ತದೆ.', 'Fast architecture boosts engagement across mobile and desktop.'),
            estimatedImpact: t('+185% ಗ್ರಾಹಕ ಸಂಪರ್ಕ', '+185% Lead Form Completion'),
          },
          {
            title: t('ಲೋಗೋ ಮತ್ತು ಬ್ರ್ಯಾಂಡಿಂಗ್', 'Logo & Branding'),
            rationale: t('ಮಾರುಕಟ್ಟೆಯಲ್ಲಿ ತಕ್ಷಣ ವೃತ್ತಿಪರ ಗುರುತು ನೀಡುತ್ತದೆ.', 'Clean brand identity builds immediate customer trust.'),
            estimatedImpact: t('+72% ಬ್ರ್ಯಾಂಡ್ ನಂಬಿಕೆ', '+72% Brand Recall'),
          },
        ],
      });
    } finally {
      setLoading(false);
    }
  };

  const handleBookTopService = () => {
    const serviceId = recommendation?.topRecommendedServiceId || 'one-page-business';
    onSelectService(serviceId);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/60 dark:bg-slate-900/60">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-indigo-50 dark:bg-indigo-950/80 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  {t('ಸೇವಾ ಸಲಹೆಗಾರ', 'Service Recommendation Advisor')}
                </h3>
                <span className="text-[11px] font-medium text-indigo-600 dark:text-indigo-400">
                  · Sandhya Enterprises
                </span>
              </div>
              <p className="text-[11px] text-slate-500">
                {t('ನಿಮ್ಮ ವ್ಯಾಪಾರಕ್ಕೆ ಸೂಕ್ತವಾದ ಡಿಜಿಟಲ್ ಸೇವೆಗಳನ್ನು ಆಯ್ಕೆಮಾಡಲು ಸಹಾಯ', 'Match your business parameters with the highest-ROI digital services')}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-5 text-xs">
          {!recommendation ? (
            <form onSubmit={handleGetRecommendation} className="space-y-4">
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {t('1. ನಿಮ್ಮ ವ್ಯಾಪಾರ ಕ್ಷೇತ್ರ', '1. Your Business Domain / Industry')}
                </label>
                <select
                  value={businessNiche}
                  onChange={(e) => setBusinessNiche(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                >
                  <option value="Local Retail & Business">{t('ಸ್ಥಳೀಯ ಅಂಗಡಿ ಮತ್ತು ವ್ಯಾಪಾರ', 'Local Retail & Business')}</option>
                  <option value="B2B SaaS / Tech Startup">{t('ಟೆಕ್ ಸ್ಟಾರ್ಟಪ್ / ಸಾಫ್ಟ್‌ವೇರ್', 'B2B SaaS / Tech Startup')}</option>
                  <option value="E-Commerce & D2C">{t('ಆನ್‌ಲೈನ್ ಶಾಪಿಂಗ್ / D2C', 'E-Commerce & D2C')}</option>
                  <option value="Healthcare & Clinic">{t('ಆಸ್ಪತ್ರೆ ಮತ್ತು ಕ್ಲಿನಿಕ್', 'Healthcare & Clinic')}</option>
                  <option value="Real Estate">{t('ರಿಯಲ್ ಎಸ್ಟೇಟ್', 'Real Estate')}</option>
                  <option value="Education & Coaching">{t('ಶಿಕ್ಷಣ ಮತ್ತು ತರಬೇತಿ ಸಂಸ್ಥೆ', 'Education & Coaching')}</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {t('2. ನಿಮ್ಮ ಮುಖ್ಯ ಗುರಿ', '2. Primary Growth Objective')}
                </label>
                <select
                  value={primaryGoal}
                  onChange={(e) => setPrimaryGoal(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                >
                  <option value="Acquire qualified enterprise leads">{t('ಹೊಸ ಗ್ರಾಹಕರನ್ನು ಪಡೆಯುವುದು', 'Acquire qualified customer leads')}</option>
                  <option value="Scale online transactions">{t('ಆನ್‌ಲೈನ್ ಮಾರಾಟ ಹೆಚ್ಚಿಸುವುದು', 'Scale online transactions')}</option>
                  <option value="Rebrand business">{t('ಹೊಸ ಬ್ರ್ಯಾಂಡ್ ಗುರುತು ರಚಿಸುವುದು', 'Build a strong brand identity')}</option>
                  <option value="Expand digital operations">{t('ಡಿಜಿಟಲ್ ವ್ಯವಹಾರ ವಿಸ್ತರಣೆ', 'Expand digital & online business operations')}</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {t('3. ಪ್ರಸ್ತುತ ಸವಾಲು ಅಥವಾ ಅಗತ್ಯ', '3. Biggest Current Bottleneck / Pain Point')}
                </label>
                <textarea
                  rows={3}
                  value={currentChallenge}
                  onChange={(e) => setCurrentChallenge(e.target.value)}
                  placeholder={t(
                    'ಉದಾ: ನಮಗೆ ವ್ಯಾಪಾರ ವೆಬ್‌ಸೈಟ್ ಮತ್ತು ಪ್ರಚಾರ ಪೋಸ್ಟರ್‌ಗಳು ಬೇಕಾಗಿವೆ...',
                    'e.g. Existing website needs an upgrade or we need affordable posters and WhatsApp leads...'
                  )}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {loading ? (
                  <span>{t('ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ...', 'Analyzing Market Benchmarks...')}</span>
                ) : (
                  <>
                    <Compass className="w-4 h-4" />
                    <span>{t('ಸೂಕ್ತ ಸೇವಾ ಸಲಹೆ ಪಡೆಯಿರಿ', 'Get Service Recommendations')}</span>
                  </>
                )}
              </button>
            </form>
          ) : (
            <div className="space-y-4 animate-in fade-in duration-200">
              <div className="p-4 rounded-2xl bg-indigo-50/50 dark:bg-indigo-950/40 border border-indigo-200/60 dark:border-indigo-800/60 space-y-1.5">
                <div className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 flex items-center gap-1.5">
                  <Lightbulb className="w-3.5 h-3.5" />
                  <span>{t('ತಂತ್ರಜ್ಞಾನ ವಿಶ್ಲೇಷಣೆ ಮತ್ತು ಸಲಹೆ', 'Strategic Analysis & Value Thesis')}</span>
                </div>
                <h4 className="text-base font-bold text-slate-900 dark:text-white">
                  {recommendation.bundleTitle}
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {recommendation.analysis}
                </p>
              </div>

              <div className="space-y-2.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                  {t('ಶಿಫಾರಸು ಮಾಡಲಾದ ಸೇವೆಗಳು:', 'Recommended Core Service Stack:')}
                </span>
                {recommendation.services?.map((srv: any, idx: number) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 flex items-start justify-between gap-3 shadow-sm"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="w-5 h-5 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 flex items-center justify-center text-[10px] font-bold">
                          {idx + 1}
                        </span>
                        <span className="font-bold text-slate-900 dark:text-white text-xs">
                          {srv.title}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 leading-relaxed pl-7">
                        {srv.rationale}
                      </p>
                    </div>

                    <span className="text-[10px] font-mono font-bold text-emerald-600 dark:text-emerald-400 px-2 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 shrink-0">
                      {srv.estimatedImpact}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-2 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-[11px] text-slate-500">
                <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>
                  {t(
                    'ಎಲ್ಲಾ ಸೇವೆಗಳು ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ 50% ಮುಂಗಡ ಮೈಲಿಗಲ್ಲು ಸುರಕ್ಷತೆಯಡಿ ನಡೆಯುತ್ತವೆ.',
                    'All services operated under Sandhya Enterprises 50% advance milestone escrow. Revisions included.'
                  )}
                </span>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setRecommendation(null)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-semibold text-xs hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                >
                  {t('ಬದಲಾಯಿಸಿ', 'Adjust Parameters')}
                </button>
                <button
                  type="button"
                  onClick={handleBookTopService}
                  className="flex-1 py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>{t('ಈ ಸೇವೆಯನ್ನು ಆರ್ಡರ್ ಮಾಡಿ', 'Order Top Recommended Service')}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
