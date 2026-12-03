import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Headphones, User, Phone, ArrowUpRight, MessageSquare } from 'lucide-react';
import { api } from '../../services/api';
import { useLanguage } from '../../context/LanguageContext';

export const AIChatAssistantModal: React.FC = () => {
  const { lang, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Array<{ sender: 'desk' | 'user'; text: string; time: string }>>([
    {
      sender: 'desk',
      text:
        lang === 'kn'
          ? 'ನಮಸ್ಕಾರ! ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್‌ಗೆ ಸ್ವಾಗತ — ನಿಮ್ಮ ಎಲ್ಲಾ ಆನ್‌ಲೈನ್ ಸೇವೆಗಳಿಗೆ ನಂಬಿಕೆಯ ಸ್ಥಳ. ಇಂದು ನಿಮ್ಮ ಸೇವಾ ವಿನಂತಿಗೆ ನಾನು ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?'
          : 'Namaste! Welcome to Sandhya Enterprises — A Trusted Place for All Your Online Services. How can we assist you today?',
      time: lang === 'kn' ? 'ಈಗಷ್ಟೇ' : 'Just now',
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [loading, setLoading] = useState(false);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messages.length === 1 && messages[0].sender === 'desk') {
      setMessages([
        {
          sender: 'desk',
          text:
            lang === 'kn'
              ? 'ನಮಸ್ಕಾರ! ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್‌ಗೆ ಸ್ವಾಗತ — ನಿಮ್ಮ ಎಲ್ಲಾ ಆನ್‌ಲೈನ್ ಸೇವೆಗಳಿಗೆ ನಂಬಿಕೆಯ ಸ್ಥಳ. ಇಂದು ನಿಮ್ಮ ಸೇವಾ ವಿನಂತಿಗೆ ನಾನು ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?'
              : 'Namaste! Welcome to Sandhya Enterprises — A Trusted Place for All Your Online Services. How can we assist you today?',
          time: lang === 'kn' ? 'ಈಗಷ್ಟೇ' : 'Just now',
        },
      ]);
    }
  }, [lang]);

  useEffect(() => {
    if (isOpen) {
      chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const handleSend = async (messageText?: string) => {
    const textToSend = messageText || inputValue;
    if (!textToSend.trim() || loading) return;

    const userMsg = {
      sender: 'user' as const,
      text: textToSend,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!messageText) setInputValue('');
    setLoading(true);

    try {
      const res = await api.askAIAssistant(textToSend, lang);
      setMessages((prev) => [
        ...prev,
        {
          sender: 'desk',
          text: res.reply,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          sender: 'desk',
          text: t(
            'ನಾವು ನಿಮಗೆ ಸಹಾಯ ಮಾಡಲು ಇಲ್ಲಿದ್ದೇವೆ! ತಕ್ಷಣದ ಆರ್ಡರ್‌ಗಳು ಅಥವಾ ನೇರ ಸಲಹೆಗಾಗಿ +91 8073407706 ಸಂಖ್ಯೆಗೆ ಕರೆ ಅಥವಾ ವಾಟ್ಸಾಪ್ ಮಾಡಿ.',
            'We are here to assist you! For immediate orders or direct consultation across India, call our helpline at +91 8073407706 or start a WhatsApp chat.'
          ),
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-40 p-3.5 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white shadow-xl hover:scale-105 transition-all flex items-center gap-2 cursor-pointer group"
          aria-label={t('ಸಹಾಯ ಚಾಟ್ ತೆರೆಯಿರಿ', 'Open Support Chat')}
        >
          <MessageSquare className="w-5 h-5 text-indigo-100" />
          <span className="text-xs font-bold pr-1 hidden sm:inline">
            {t('ಸಹಾಯ ಚಾಟ್', 'Support Chat')}
          </span>
        </button>
      )}

      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-full sm:w-96 max-w-[calc(100vw-32px)] h-[540px] max-h-[85vh] bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-200">
          <div className="px-4 py-3 bg-gradient-to-r from-indigo-700 to-indigo-600 text-white flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                <Headphones className="w-4 h-4 text-white" />
              </div>
              <div>
                <div className="text-xs font-bold leading-tight">
                  {t('ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಸಹಾಯ ಡೆಸ್ಕ್', 'Sandhya Enterprises Desk')}
                </div>
                <div className="text-[10px] text-cyan-200">
                  {t('ಸ್ಮಾರ್ಟ್ ಡಿಜಿಟಲ್ ಪರಿಹಾರಗಳು · +91 8073407706', 'Smart Digital Solutions · +91 8073407706')}
                </div>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-lg hover:bg-white/10 transition-colors text-white/80 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="px-4 py-1.5 bg-indigo-50 dark:bg-indigo-950/40 border-b border-indigo-100 dark:border-indigo-900/40 flex items-center justify-between text-[11px] text-indigo-900 dark:text-indigo-200">
            <div className="flex items-center gap-1 font-mono">
              <Phone className="w-3 h-3 text-indigo-600 dark:text-indigo-400" />
              <span>+91 8073407706</span>
            </div>
            <a
              href="https://wa.me/918073407706"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium hover:underline text-emerald-600 dark:text-emerald-400 flex items-center gap-0.5"
            >
              WhatsApp <ArrowUpRight className="w-2.5 h-2.5" />
            </a>
          </div>

          <div className="flex-1 p-4 overflow-y-auto space-y-3 text-xs">
            {messages.map((m, i) => (
              <div key={i} className={`flex gap-2 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                {m.sender === 'desk' && (
                  <div className="w-6 h-6 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0 mt-0.5">
                    <Headphones className="w-3.5 h-3.5" />
                  </div>
                )}

                <div
                  className={`max-w-[80%] rounded-xl p-3 leading-relaxed ${
                    m.sender === 'user'
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 border border-slate-200/50 dark:border-slate-700/50'
                  }`}
                >
                  <div className="whitespace-pre-wrap">{m.text}</div>
                  <div className={`text-[9px] mt-1 text-right ${m.sender === 'user' ? 'text-indigo-200' : 'text-slate-400'}`}>
                    {m.time}
                  </div>
                </div>

                {m.sender === 'user' && (
                  <div className="w-6 h-6 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 flex items-center justify-center shrink-0 mt-0.5">
                    <User className="w-3.5 h-3.5" />
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div className="flex items-center gap-2 text-slate-400 text-xs py-2">
                <Headphones className="w-4 h-4 animate-pulse text-indigo-500" />
                <span>{t('ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಉತ್ತರಿಸುತ್ತಿದೆ...', 'Sandhya Enterprises Support is replying...')}</span>
              </div>
            )}
            <div ref={chatBottomRef} />
          </div>

          <div className="px-3 py-2 bg-slate-50 dark:bg-slate-900/60 border-t border-slate-100 dark:border-slate-800 flex gap-1.5 overflow-x-auto text-[10px]">
            <button
              onClick={() =>
                handleSend(t('50% ಮುಂಗಡ ಪಾವತಿ ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ?', 'How does the 50% advance milestone payment work?'))
              }
              className="px-2 py-1 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 whitespace-nowrap text-slate-700 dark:text-slate-300 hover:text-indigo-600 cursor-pointer"
            >
              {t('ಮುಂಗಡ ಪಾವತಿ?', 'Advance Escrow?')}
            </button>
            <button
              onClick={() =>
                handleSend(t('ನಿಮ್ಮ ಸೇವೆಗಳ ದರ ಪಟ್ಟಿ ತಿಳಿಸಿ?', 'What are your starter pricing packages?'))
              }
              className="px-2 py-1 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 whitespace-nowrap text-slate-700 dark:text-slate-300 hover:text-indigo-600 cursor-pointer"
            >
              {t('ದರ ಪಟ್ಟಿ?', 'Starter Pricing?')}
            </button>
            <button
              onClick={() =>
                handleSend(t('ನಿಮ್ಮ ವಾಟ್ಸಾಪ್ ಮತ್ತು ಕರೆ ಸಂಖ್ಯೆ ಯಾವುದು?', 'What is your WhatsApp and helpline number?'))
              }
              className="px-2 py-1 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 whitespace-nowrap text-slate-700 dark:text-slate-300 hover:text-indigo-600 cursor-pointer"
            >
              {t('ಸಹಾಯವಾಣಿ?', 'Helpline?')}
            </button>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-3 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center gap-2"
          >
            <input
              type="text"
              placeholder={t('ನಮ್ಮ ಸೇವೆಗಳ ಬಗ್ಗೆ ಕೇಳಿ...', 'Ask anything about our services...')}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="flex-1 px-3 py-2 text-xs rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
            <button
              type="submit"
              disabled={loading || !inputValue.trim()}
              className="p-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white disabled:opacity-40 transition-colors cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}
    </>
  );
};
