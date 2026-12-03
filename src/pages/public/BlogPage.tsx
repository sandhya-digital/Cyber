import React, { useState } from 'react';
import { BLOG_POSTS, getLocalizedBlogPost } from '../../data/servicesData';
import { useLanguage } from '../../context/LanguageContext';

export const BlogPage: React.FC = () => {
  const { lang, t } = useLanguage();
  const [activePostId, setActivePostId] = useState(BLOG_POSTS[0].id);

  const localizedPosts = BLOG_POSTS.map((p) => getLocalizedBlogPost(p, lang));
  const activePost = localizedPosts.find((p) => p.id === activePostId) || localizedPosts[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* Header */}
      <div className="max-w-3xl space-y-4">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
          <span className="text-indigo-600 dark:text-indigo-400 font-bold">{t('ಡಿಜಿಟಲ್ ಮಾಹಿತಿ', 'Digital Insights')}</span>
          <span aria-hidden="true">·</span>
          <span>{t('ತಂತ್ರಜ್ಞಾನ ಮತ್ತು ವ್ಯಾಪಾರ ಮಾರ್ಗದರ್ಶನ', 'Engineering & Strategy')}</span>
          <span aria-hidden="true">·</span>
          <span>{t('ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಜ್ಞಾನಕೋಶ', 'Sandhya Enterprises Knowledge Base')}</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          {t('ಡಿಜಿಟಲ್ ವ್ಯಾಪಾರ ಮತ್ತು ತಂತ್ರಜ್ಞಾನದ ಲೇಖನಗಳು', 'Thought Leadership for the Indian Digital Economy')}
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
          {t(
            'ಆಧುನಿಕ ವೆಬ್‌ಸೈಟ್ ನಿರ್ಮಾಣ, ವ್ಯಾಪಾರದ ವರ್ಕ್‌ಫ್ಲೋಗಳು, ಗ್ರಾಹಕರ ನಂಬಿಕೆ ಮತ್ತು ಸುರಕ್ಷಿತ ಆನ್‌ಲೈನ್ ಪಾವತಿ ಪದ್ಧತಿಗಳ ಕುರಿತು ಆಳವಾದ ಮಾಹಿತಿ.',
            'Deep dives into modern full-stack web platforms, business workflow integrations, UI/UX systems design, and Indian commercial escrow practices.'
          )}
        </p>
      </div>

      {/* Main Grid: Articles List & Reader */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Articles Column */}
        <div className="lg:col-span-5 space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
            {t('ಆಯ್ದ ಲೇಖನಗಳು', 'Curated Publications')}
          </h3>
          {localizedPosts.map((post) => (
            <div
              key={post.id}
              onClick={() => setActivePostId(post.id)}
              className={`p-6 rounded-2xl border transition-all cursor-pointer ${
                activePost.id === post.id
                  ? 'border-indigo-600 bg-indigo-50/40 dark:bg-indigo-950/30'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              <div className="flex items-center gap-2 text-[11px] text-slate-400 mb-2">
                <span className="font-semibold text-indigo-600 dark:text-indigo-400">{post.category}</span>
                <span aria-hidden="true">·</span>
                <span>{post.readTime}</span>
              </div>
              <h4 className="text-base font-bold text-slate-900 dark:text-white leading-snug">
                {post.title}
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 line-clamp-2">
                {post.excerpt}
              </p>
            </div>
          ))}
        </div>

        {/* Right Reader Column */}
        <div className="lg:col-span-7">
          <div className="p-8 sm:p-10 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
            <div className="space-y-6">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <span className="font-semibold text-indigo-600 dark:text-indigo-400">{activePost.category}</span>
                <span aria-hidden="true">·</span>
                <span>{activePost.publishedAt}</span>
                <span aria-hidden="true">·</span>
                <span>
                  {t('ಲೇಖಕರು:', 'By')} {activePost.author}
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                {activePost.title}
              </h2>

              <p className="text-sm font-medium text-slate-600 dark:text-slate-400 leading-relaxed p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/60">
                {activePost.excerpt}
              </p>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed space-y-4">
                <p>{activePost.content}</p>
                <p>
                  {t(
                    'ಕರ್ನಾಟಕ ಮತ್ತು ಭಾರತದ ವ್ಯಾಪಾರಗಳು ವಿಸ್ತರಿಸುತ್ತಿರುವಂತೆ ನಂಬಿಕಾರ್ಹ ಆನ್‌ಲೈನ್ ಮತ್ತು ಡಿಜಿಟಲ್ ಸೇವೆಗಳ ಅಗತ್ಯ ಹೆಚ್ಚಾಗಿದೆ. ನಿಮ್ಮ ಎಲ್ಲಾ ಆನ್‌ಲೈನ್ ಸೇವೆಗಳಿಗೆ ನಂಬಿಕೆಯ ಸ್ಥಳವಾದ ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಪ್ರತಿಯೊಂದು ಕೆಲಸವನ್ನು ಎಚ್ಚರಿಕೆಯಿಂದ ಪರಿಶೀಲಿಸಿ ಪೂರ್ಣಗೊಳಿಸುತ್ತದೆ.',
                    'As Indian businesses expand, the need for trustworthy digital and online service support continues to grow. Sandhya Enterprises — A Trusted Place for All Your Online Services — ensures every project undergoes careful human review before delivery.'
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
