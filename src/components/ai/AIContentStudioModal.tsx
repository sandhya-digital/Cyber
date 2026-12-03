import React, { useState, useEffect } from 'react';
import { X, Copy, Check, PenTool } from 'lucide-react';
import { api } from '../../services/api';
import { useLanguage } from '../../context/LanguageContext';

interface AIContentStudioModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AIContentStudioModal: React.FC<AIContentStudioModalProps> = ({ isOpen, onClose }) => {
  const { lang, t } = useLanguage();
  const [topic, setTopic] = useState('Local Business Website & Brand Launch');
  const [format, setFormat] = useState<'landing_page' | 'value_proposition' | 'seo_meta' | 'announcement' | 'blog_post'>('landing_page');
  const [tone, setTone] = useState<'professional' | 'persuasive' | 'innovative' | 'premium'>('persuasive');
  const [loading, setLoading] = useState(false);
  const [contentResult, setContentResult] = useState<any>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setContentResult(null);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;
    setLoading(true);
    try {
      const data = await api.generateAIContent({
        topic,
        format,
        tone,
        lang,
      });
      setContentResult(data);
    } catch {
      setContentResult({
        headline: t('ನಿಮ್ಮ ವ್ಯಾಪಾರದ ಡಿಜಿಟಲ್ ಉಪಸ್ಥಿತಿಯನ್ನು ಹೆಚ್ಚಿಸಿ', 'Scale Your Digital Footprint with Certified Delivery Excellence'),
        subheading: t(
          'ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಆಧುನಿಕ ವೆಬ್ ಪರಿಹಾರಗಳು ಮತ್ತು ಕ್ರಿಯೇಟಿವ್ ಸೇವೆಗಳನ್ನು ನೀಡುತ್ತದೆ.',
          'Sandhya Enterprises empowers businesses across India with modern web solutions, creative services, and transparent milestones.'
        ),
        body: t(
          'ಇಂದಿನ ಸ್ಪರ್ಧಾತ್ಮಕ ಮಾರುಕಟ್ಟೆಯಲ್ಲಿ ಉತ್ತಮ ವೆಬ್‌ಸೈಟ್ ಮತ್ತು ಸ್ಪಷ್ಟ ಬ್ರ್ಯಾಂಡಿಂಗ್ ಗ್ರಾಹಕರ ನಂಬಿಕೆಯನ್ನು ತರುತ್ತವೆ.',
          "In today's competitive landscape, your digital presence is your primary commercial storefront. Sandhya Enterprises pairs clean design with fast web solutions."
        ),
        keyTakeaways: [
          t('ವೇಗದ ಮೊಬೈಲ್ ವೆಬ್‌ಸೈಟ್‌ಗಳು', 'Sub-second page load speeds maximize mobile conversions.'),
          t('ಪಾರದರ್ಶಕ ಮೈಲಿಗಲ್ಲು ಪಾವತಿಗಳು', 'Milestone-driven advance escrow ensures total transparency.'),
          t('ಅಂತಿಮ ವಿತರಣೆಗೆ ಮುನ್ನ ತಜ್ಞರ ಪರಿಶೀಲನೆ', 'Dedicated review and approval by Sandhya Enterprises before every project release.'),
        ],
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (!contentResult) return;
    const fullText = `${contentResult.headline}\n\n${contentResult.subheading}\n\n${contentResult.body}\n\nHighlights:\n${contentResult.keyTakeaways?.map((k: string) => `• ${k}`).join('\n')}`;
    navigator.clipboard.writeText(fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/60 dark:bg-slate-900/60">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-purple-50 dark:bg-purple-950/80 flex items-center justify-center text-purple-600 dark:text-purple-400">
              <PenTool className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                {t('ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಕಂಟೆಂಟ್ ಮತ್ತು ಬರವಣಿಗೆ ಸ್ಟುಡಿಯೋ', 'Sandhya Enterprises Content & Copywriting Studio')}
              </h3>
              <p className="text-[11px] text-slate-500">
                {t('ವೆಬ್‌ಸೈಟ್ ಪಠ್ಯ, ಟ್ಯಾಗ್‌ಲೈನ್ ಮತ್ತು ಪ್ರಚಾರ ಬರವಣಿಗೆ ಸಿದ್ಧಪಡಿಸಿ', 'Draft high-conversion website copy, value propositions, and marketing briefs')}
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
          <form onSubmit={handleGenerate} className="space-y-4">
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                {t('ವಿಷಯ / ಉತ್ಪನ್ನ ಅಥವಾ ಸೇವೆಯ ವಿವರ', 'Content Subject / Product or Service Theme')}
              </label>
              <input
                type="text"
                required
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder={t('ಉದಾ: ಬಟ್ಟೆ ಅಂಗಡಿ ಹಬ್ಬದ ಆಫರ್ ಪ್ರಚಾರ', 'e.g. Modern Web Development for Retail Businesses')}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {t('ಬರವಣಿಗೆ ಮಾದರಿ', 'Deliverable Format')}
                </label>
                <select
                  value={format}
                  onChange={(e) => setFormat(e.target.value as any)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                >
                  <option value="landing_page">{t('ವೆಬ್‌ಸೈಟ್ ಲ್ಯಾಂಡಿಂಗ್ ಪೇಜ್ ಪಠ್ಯ', 'Website Landing Page Copy')}</option>
                  <option value="value_proposition">{t('ಮುಖ್ಯ ಶೀರ್ಷಿಕೆ ಮತ್ತು ಟ್ಯಾಗ್‌ಲೈನ್', 'Hero Value Proposition & Taglines')}</option>
                  <option value="seo_meta">{t('SEO ಶೀರ್ಷಿಕೆ ಮತ್ತು ವಿವರಣೆ', 'SEO Title & Meta Snippet')}</option>
                  <option value="announcement">{t('ಹೊಸ ಪ್ರಚಾರ ಪ್ರಕಟಣೆ', 'Commercial Launch Announcement')}</option>
                  <option value="blog_post">{t('ಬ್ಲಾಗ್ ಲೇಖನ', 'Blog Article')}</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {t('ಬರವಣಿಗೆ ಶೈಲಿ', 'Brand Tone & Voice')}
                </label>
                <select
                  value={tone}
                  onChange={(e) => setTone(e.target.value as any)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                >
                  <option value="persuasive">{t('ಆಕರ್ಷಕ ಮತ್ತು ಪ್ರೇರಕ', 'High-Conversion & Persuasive')}</option>
                  <option value="professional">{t('ವೃತ್ತಿಪರ ಮತ್ತು ಗಂಭೀರ', 'Enterprise & Professional')}</option>
                  <option value="innovative">{t('ಆಧುನಿಕ ಮತ್ತು ಹೊಸ ಶೈಲಿ', 'Modern & Dynamic')}</option>
                  <option value="premium">{t('ಸರಳ ಮತ್ತು ಪ್ರೀಮಿಯಂ', 'Minimalist & Luxury')}</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-4 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {loading ? (
                <span>{t('ಬರವಣಿಗೆ ಸಿದ್ಧವಾಗುತ್ತಿದೆ...', 'Composing Copy...')}</span>
              ) : (
                <>
                  <PenTool className="w-4 h-4" />
                  <span>{t('ಬರವಣಿಗೆ ಸಿದ್ಧಪಡಿಸಿ', 'Generate Polished Copywriting')}</span>
                </>
              )}
            </button>
          </form>

          {contentResult && (
            <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 space-y-4 animate-in fade-in">
              <div className="flex items-center justify-between border-b border-slate-200/60 dark:border-slate-700/60 pb-3">
                <span className="text-[10px] font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400">
                  {t('ಸಿದ್ಧಪಡಿಸಿದ ಪಠ್ಯ ಪ್ರಿವ್ಯೂ', 'Draft Output Preview')}
                </span>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-semibold text-[11px] flex items-center gap-1.5 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? t('ಕಾಪಿ ಆಗಿದೆ', 'Copied') : t('ಎಲ್ಲಾ ಪಠ್ಯ ಕಾಪಿ ಮಾಡಿ', 'Copy All Text')}</span>
                </button>
              </div>

              <div className="space-y-3">
                <div>
                  <h4 className="text-base font-bold text-slate-900 dark:text-white leading-snug">
                    {contentResult.headline}
                  </h4>
                  <p className="text-xs text-purple-600 dark:text-purple-400 font-medium mt-1">
                    {contentResult.subheading}
                  </p>
                </div>

                <div className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  {contentResult.body}
                </div>

                {contentResult.keyTakeaways && contentResult.keyTakeaways.length > 0 && (
                  <div className="space-y-1.5 pt-1">
                    <span className="font-semibold text-slate-800 dark:text-slate-200 text-[11px] block">
                      {t('ಪ್ರಮುಖ ಅಂಶಗಳು:', 'Core Value Pillars:')}
                    </span>
                    <ul className="space-y-1 text-[11px] text-slate-600 dark:text-slate-400">
                      {contentResult.keyTakeaways.map((k: string, i: number) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{k}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
