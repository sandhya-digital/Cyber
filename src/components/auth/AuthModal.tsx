import React, { useState, useEffect } from 'react';
import {
  X,
  Lock,
  Mail,
  User as UserIcon,
  Phone,
  Building2,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  RefreshCw,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { api } from '../../services/api';
import { BrandLogo } from '../common/BrandLogo';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultMode?: 'login' | 'register';
  onSuccess?: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  defaultMode = 'login',
  onSuccess,
}) => {
  const { setUserAndToken, verifyEmail, requestPasswordReset, dispatchEmail } = useAuth();
  const { lang, t } = useLanguage();
  const [mode, setMode] = useState<'login' | 'register' | 'forgot' | 'verify'>(defaultMode);

  // Form states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('+91 ');
  const [company, setCompany] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [sentCode, setSentCode] = useState<string | null>(null);

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [infoBanner, setInfoBanner] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setMode(defaultMode);
      setErrorMessage(null);
      setSuccessMessage(null);
      setInfoBanner(null);
      setSentCode(null);
      setVerificationCode('');
      setNewPassword('');
    }
  }, [isOpen, defaultMode]);

  if (!isOpen) return null;

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setLoading(true);

    try {
      const response = await api.login(email, password);
      if (response && response.user && response.token) {
        setUserAndToken(response.user, response.token);
        setSuccessMessage(
          t(`ಮರಳಿ ಸ್ವಾಗತ, ${response.user.name}!`, `Welcome back, ${response.user.name}!`)
        );
        setTimeout(() => {
          onClose();
          if (onSuccess) onSuccess();
        }, 450);
      } else {
        throw new Error('Authentication response incomplete');
      }
    } catch (err: any) {
      setErrorMessage(
        err.message ||
          t('ಲಾಗಿನ್ ವಿಫಲವಾಗಿದೆ. ದಯವಿಟ್ಟು ನಿಮ್ಮ ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.', 'Login failed. Please verify your credentials.')
      );
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setLoading(true);

    try {
      const response = await api.register({
        name,
        email,
        phone,
        company,
        password,
      });

      if (response && response.user && response.token) {
        setUserAndToken(response.user, response.token);
        const simCode = Math.floor(100000 + Math.random() * 900000).toString();
        setSentCode(simCode);
        dispatchEmail({
          to: email,
          subject: 'Verify your Sandhya Enterprises Account',
          body: `Welcome to Sandhya Enterprises! Your verification code is ${simCode}.`,
          type: 'verification',
          code: simCode,
        });
        setInfoBanner(
          t(`${email} ಗೆ ಪರಿಶೀಲನಾ ಕೋಡ್ ಕಳುಹಿಸಲಾಗಿದೆ: ${simCode}`, `Verification code sent to ${email}: ${simCode}`)
        );
        setMode('verify');
        setSuccessMessage(
          t(
            `${response.user.name} ಅವರಿಗೆ ಖಾತೆ ನೋಂದಾಯಿಸಲಾಗಿದೆ. ದಯವಿಟ್ಟು ಇಮೇಲ್ ಪರಿಶೀಲಿಸಿ.`,
            `Account registered for ${response.user.name}. Please verify your email.`
          )
        );
      } else {
        throw new Error('Registration response incomplete');
      }
    } catch (err: any) {
      setErrorMessage(
        err.message ||
          t('ನೋಂದಣಿ ವಿಫಲವಾಗಿದೆ. ದಯವಿಟ್ಟು ನಿಮ್ಮ ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.', 'Registration failed. Please check your details.')
      );
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyEmail = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    if (!verificationCode || verificationCode.trim().length < 4) {
      setErrorMessage(t('ದಯವಿಟ್ಟು 6-ಅಂಕಿಯ ಪರಿಶೀಲನಾ ಕೋಡ್ ನಮೂದಿಸಿ.', 'Please enter the 6-digit verification code.'));
      return;
    }
    if (sentCode && verificationCode.trim() !== sentCode) {
      setErrorMessage(t('ತಪ್ಪಾದ ಪರಿಶೀಲನಾ ಕೋಡ್. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪರಿಶೀಲಿಸಿ.', 'Invalid verification code. Please check again.'));
      return;
    }
    setLoading(true);
    setTimeout(() => {
      verifyEmail(verificationCode);
      setSuccessMessage(
        t('ಇಮೇಲ್ ಯಶಸ್ವಿಯಾಗಿ ಪರಿಶೀಲಿಸಲಾಗಿದೆ! ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್‌ಗೆ ಸ್ವಾಗತ.', 'Email verified successfully! Welcome to Sandhya Enterprises.')
      );
      setLoading(false);
      setTimeout(() => {
        onClose();
        if (onSuccess) onSuccess();
      }, 550);
    }, 450);
  };

  const handleForgotPassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setErrorMessage(t('ದಯವಿಟ್ಟು ನಿಮ್ಮ ಖಾತೆಯ ಇಮೇಲ್ ವಿಳಾಸವನ್ನು ನಮೂದಿಸಿ.', 'Please enter your account email address.'));
      return;
    }
    setLoading(true);
    setErrorMessage(null);
    setTimeout(() => {
      const res = requestPasswordReset(email);
      setSentCode(res.code);
      setInfoBanner(
        t(`${email} ಗೆ ಪಾಸ್‌ವರ್ಡ್ ಮರುಹೊಂದಿಸುವ ಕೋಡ್ ಕಳುಹಿಸಲಾಗಿದೆ: ${res.code}`, `Password reset code dispatched to ${email}: ${res.code}`)
      );
      setLoading(false);
    }, 500);
  };

  const handleResetPasswordConfirm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!verificationCode) {
      setErrorMessage(t('ದಯವಿಟ್ಟು ದೃಢೀಕರಣ ಕೋಡ್ ನಮೂದಿಸಿ.', 'Please enter the reset authorization code.'));
      return;
    }
    if (sentCode && verificationCode.trim() !== sentCode) {
      setErrorMessage(t('ತಪ್ಪಾದ ದೃಢೀಕರಣ ಕೋಡ್. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪರಿಶೀಲಿಸಿ.', 'Invalid authorization code. Please check again.'));
      return;
    }
    if (!newPassword || newPassword.length < 6) {
      setErrorMessage(t('ಹೊಸ ಪಾಸ್‌ವರ್ಡ್ ಕನಿಷ್ಠ 6 ಅಕ್ಷರಗಳಿರಬೇಕು.', 'New password must be at least 6 characters.'));
      return;
    }
    setLoading(true);
    setErrorMessage(null);
    try {
      await api.resetPassword(email, newPassword);
      setSuccessMessage(
        t('ಪಾಸ್‌ವರ್ಡ್ ಯಶಸ್ವಿಯಾಗಿ ಬದಲಾಯಿಸಲಾಗಿದೆ! ಈಗ ನೀವು ಲಾಗಿನ್ ಆಗಬಹುದು.', 'Password reset successfully! You can now log in.')
      );
      setTimeout(() => {
        setMode('login');
        setInfoBanner(null);
        setSentCode(null);
        setVerificationCode('');
        setPassword(newPassword);
      }, 650);
    } catch {
      setErrorMessage(t('ಪಾಸ್‌ವರ್ಡ್ ನವೀಕರಣ ವಿಫಲವಾಗಿದೆ.', 'Failed to update password.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/80 backdrop-blur-md transition-opacity"
      />

      <div className="relative w-full max-w-md max-h-[92vh] overflow-y-auto bg-white dark:bg-[#0c1222] border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl p-6 sm:p-8 z-10 animate-in zoom-in-95 duration-200">
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-5 right-5 p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6">
          <div className="flex justify-center mb-3">
            <BrandLogo size="lg" className="shadow-lg" />
          </div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
            {mode === 'login' && t('ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್‌ಗೆ ಲಾಗಿನ್ ಆಗಿ', 'Sign in to Sandhya Enterprises')}
            {mode === 'register' && t('ಹೊಸ ಗ್ರಾಹಕ ಖಾತೆ ರಚಿಸಿ', 'Create Your Business Account')}
            {mode === 'verify' && t('ನಿಮ್ಮ ಇಮೇಲ್ ವಿಳಾಸ ಪರಿಶೀಲಿಸಿ', 'Verify Your Email Address')}
            {mode === 'forgot' && t('ಪಾಸ್‌ವರ್ಡ್ ಮರುಹೊಂದಿಸಿ', 'Reset Your Password')}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            {lang === 'kn' ? 'ನಿಮ್ಮ ಎಲ್ಲಾ ಆನ್‌ಲೈನ್ ಸೇವೆಗಳಿಗೆ ನಂಬಿಕೆಯ ಸ್ಥಳ' : 'A Trusted Place for All Your Online Services'}
          </p>
        </div>

        {mode !== 'verify' && mode !== 'forgot' && (
          <div className="flex border border-slate-200 dark:border-slate-800 rounded-xl p-1 mb-6 bg-slate-50 dark:bg-slate-900/60">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setErrorMessage(null);
                setInfoBanner(null);
              }}
              className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                mode === 'login'
                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              {t('ಲಾಗಿನ್', 'Sign In')}
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('register');
                setErrorMessage(null);
                setInfoBanner(null);
              }}
              className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                mode === 'register'
                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              {t('ಹೊಸ ಖಾತೆ ನೋಂದಣಿ', 'Register New Account')}
            </button>
          </div>
        )}

        {errorMessage && (
          <div className="mb-4 p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 flex items-start gap-2 text-rose-700 dark:text-rose-300 text-xs">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{errorMessage}</span>
          </div>
        )}

        {infoBanner && (
          <div className="mb-4 p-3 rounded-xl bg-cyan-50 dark:bg-cyan-950/40 border border-cyan-200 dark:border-cyan-800 flex items-start gap-2 text-cyan-800 dark:text-cyan-300 text-xs">
            <Sparkles className="w-4 h-4 shrink-0 mt-0.5 text-cyan-600 dark:text-cyan-400" />
            <div className="flex-1">
              <span className="font-medium">{infoBanner}</span>
              {sentCode && (
                <button
                  type="button"
                  onClick={() => setVerificationCode(sentCode)}
                  className="block mt-1 font-bold text-cyan-700 dark:text-cyan-200 underline text-[11px] cursor-pointer"
                >
                  {t(`ಕೋಡ್ ಸ್ವಯಂ-ಭರ್ತಿ ಮಾಡಲು ಇಲ್ಲಿ ಕ್ಲಿಕ್ ಮಾಡಿ: ${sentCode}`, `Click here to auto-fill code: ${sentCode}`)}
                </button>
              )}
            </div>
          </div>
        )}

        {successMessage && (
          <div className="mb-4 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 flex items-start gap-2 text-emerald-700 dark:text-emerald-300 text-xs">
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{successMessage}</span>
          </div>
        )}

        {mode === 'login' && (
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                {t('ಇಮೇಲ್ ವಿಳಾಸ', 'Email Address')}
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 text-slate-900 dark:text-white placeholder:text-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 transition-all"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {t('ಪಾಸ್‌ವರ್ಡ್', 'Password')}
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setMode('forgot');
                    setErrorMessage(null);
                  }}
                  className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
                >
                  {t('ಪಾಸ್‌ವರ್ಡ್ ಮರೆತಿರುವಿರಾ?', 'Forgot password?')}
                </button>
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 text-slate-900 dark:text-white placeholder:text-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 transition-all"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm shadow-md shadow-indigo-600/25 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {loading ? (
                <span>{t('ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ...', 'Authenticating...')}</span>
              ) : (
                <>
                  <span>{t('ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಲಾಗಿನ್ ಆಗಿ', 'Sign In to Dashboard')}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        )}

        {mode === 'register' && (
          <form onSubmit={handleRegister} className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                {t('ಪೂರ್ಣ ಹೆಸರು', 'Full Name')}
              </label>
              <div className="relative">
                <UserIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t('ಉದಾ. ರೋಹನ್ ಶರ್ಮಾ', 'e.g. Rohan Sharma')}
                  className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 text-slate-900 dark:text-white placeholder:text-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 transition-all"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {t('ಇಮೇಲ್', 'Email')}
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@work.com"
                    className="w-full pl-10 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 text-slate-900 dark:text-white placeholder:text-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {t('ಫೋನ್ (ವಾಟ್ಸಾಪ್)', 'Phone (WhatsApp)')}
                </label>
                <div className="relative">
                  <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full pl-10 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 text-slate-900 dark:text-white placeholder:text-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 transition-all font-mono"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                {t('ವ್ಯಾಪಾರ / ಕಂಪನಿ ಹೆಸರು (ಐಚ್ಛಿಕ)', 'Company / Brand Name (Optional)')}
              </label>
              <div className="relative">
                <Building2 className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder={t('ಉದಾ. ಕಾವೇರಿ ಸ್ಟೋರ್ಸ್', 'e.g. Apex Digital India')}
                  className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 text-slate-900 dark:text-white placeholder:text-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                {t('ಪಾಸ್‌ವರ್ಡ್ ಹೊಂದಿಸಿ', 'Set Password')}
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={t('ಕನಿಷ್ಠ 6 ಅಕ್ಷರಗಳು', 'At least 6 characters')}
                  className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 text-slate-900 dark:text-white placeholder:text-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 transition-all"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white font-semibold text-sm shadow-md shadow-indigo-600/25 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 mt-2"
            >
              {loading ? (
                <span>{t('ನೋಂದಣಿ ಆಗುತ್ತಿದೆ...', 'Registering Account...')}</span>
              ) : (
                <>
                  <span>{t('ಖಾತೆ ರಚಿಸಿ ಮತ್ತು ಪರಿಶೀಲಿಸಿ', 'Create Account & Verify')}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        )}

        {mode === 'verify' && (
          <form onSubmit={handleVerifyEmail} className="space-y-4">
            <div className="text-center py-2">
              <div className="w-12 h-12 mx-auto rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-2">
                <Mail className="w-6 h-6" />
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                {t('ನಿಮ್ಮ ಇಮೇಲ್‌ಗೆ ಕಳುಹಿಸಲಾದ 6-ಅಂಕಿಯ ಪರಿಶೀಲನಾ ಕೋಡ್ ನಮೂದಿಸಿ.', 'Enter the 6-digit verification code sent to your email.')}
              </p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 text-center">
                {t('6-ಅಂಕಿಯ ಪರಿಶೀಲನಾ ಕೋಡ್', '6-Digit Verification Code')}
              </label>
              <input
                type="text"
                maxLength={6}
                value={verificationCode}
                onChange={(e) => setVerificationCode(e.target.value)}
                placeholder="123456"
                className="w-full text-center tracking-widest font-mono text-xl py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm shadow-md shadow-indigo-600/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              {loading ? <span>{t('ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ...', 'Verifying...')}</span> : <span>{t('ಇಮೇಲ್ ಪರಿಶೀಲನೆ ದೃಢೀಕರಿಸಿ', 'Confirm Email Verification')}</span>}
            </button>

            <div className="flex items-center justify-between text-xs pt-2">
              <button
                type="button"
                onClick={() => {
                  const simCode = Math.floor(100000 + Math.random() * 900000).toString();
                  setSentCode(simCode);
                  if (email) {
                    dispatchEmail({
                      to: email,
                      subject: 'Verify your Sandhya Enterprises Account (Resent)',
                      body: `Your verification code is ${simCode}.`,
                      type: 'verification',
                      code: simCode,
                    });
                  }
                  setInfoBanner(t(`ಹೊಸ ಕೋಡ್ ಕಳುಹಿಸಲಾಗಿದೆ: ${simCode}`, `New code sent: ${simCode}`));
                }}
                className="text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1 cursor-pointer"
              >
                <RefreshCw className="w-3 h-3" /> {t('ಕೋಡ್ ಮರು-ಕಳುಹಿಸಿ', 'Resend Code')}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('login');
                  setInfoBanner(null);
                }}
                className="text-slate-400 hover:text-slate-200 cursor-pointer"
              >
                {t('ಲಾಗಿನ್‌ಗೆ ಹಿಂತಿರುಗಿ', 'Back to Login')}
              </button>
            </div>
          </form>
        )}

        {mode === 'forgot' && (
          <form onSubmit={sentCode ? handleResetPasswordConfirm : handleForgotPassword} className="space-y-4">
            {!sentCode ? (
              <>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    {t('ಖಾತೆಯ ಇಮೇಲ್ ವಿಳಾಸ', 'Account Email Address')}
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 text-slate-900 dark:text-white placeholder:text-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm shadow-md shadow-indigo-600/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  {loading ? <span>{t('ಕೋಡ್ ಕಳುಹಿಸಲಾಗುತ್ತಿದೆ...', 'Sending Reset Code...')}</span> : <span>{t('ಪಾಸ್‌ವರ್ಡ್ ಮರುಹೊಂದಿಸುವ ಕೋಡ್ ಕಳುಹಿಸಿ', 'Send Reset Instructions')}</span>}
                </button>
              </>
            ) : (
              <>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {t('ದೃಢೀಕರಣ ಕೋಡ್ ನಮೂದಿಸಿ', 'Enter Authorization Code')}
                  </label>
                  <input
                    type="text"
                    value={verificationCode}
                    onChange={(e) => setVerificationCode(e.target.value)}
                    placeholder={t('6-ಅಂಕಿಯ ಕೋಡ್', '6-digit code')}
                    className="w-full font-mono text-center tracking-widest text-lg py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {t('ಹೊಸ ಪಾಸ್‌ವರ್ಡ್', 'New Secure Password')}
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="password"
                      required
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder={t('ಕನಿಷ್ಠ 6 ಅಕ್ಷರಗಳು', 'At least 6 characters')}
                      className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm shadow-md shadow-emerald-600/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  {loading ? <span>{t('ನವೀಕರಿಸಲಾಗುತ್ತಿದೆ...', 'Updating Password...')}</span> : <span>{t('ಪಾಸ್‌ವರ್ಡ್ ಬದಲಾಯಿಸಿ', 'Confirm Password Reset')}</span>}
                </button>
              </>
            )}

            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => {
                  setMode('login');
                  setSentCode(null);
                  setInfoBanner(null);
                }}
                className="text-xs text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 cursor-pointer"
              >
                {t('ಲಾಗಿನ್‌ಗೆ ಹಿಂತಿರುಗಿ', 'Back to Sign In')}
              </button>
            </div>
          </form>
        )}

        <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800 text-center text-[11px] text-slate-500 dark:text-slate-400">
          <div className="flex items-center justify-center gap-1.5 font-medium text-slate-600 dark:text-slate-300">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
            <span>
              {t(
                'ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಅಧಿಕೃತ ಗ್ರಾಹಕ ಪೋರ್ಟಲ್ · ಸಹಾಯವಾಣಿ: +91 8073407706',
                'Sandhya Enterprises Official Client Portal · Helpline: +91 8073407706'
              )}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
