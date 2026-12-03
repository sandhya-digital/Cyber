import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Sun,
  Moon,
  Palette,
  Phone,
  Menu,
  X,
  ShieldCheck,
  Check,
  CheckCheck,
  ChevronDown,
  LayoutDashboard,
  LogOut,
  LogIn,
  Database,
  CreditCard,
  Briefcase,
  BookOpen,
  HelpCircle,
  Bell,
  Package,
  FileText,
  Clock,
  ArrowRight,
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { useData } from '../../context/DataContext';
import { Notification } from '../../types';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  onNavigateDashboardTab?: (
    tab: 'cyber-services' | 'orders' | 'notifications' | 'invoices' | 'payments' | 'reviews' | 'support' | 'profile'
  ) => void;
  onOpenDesignSystem: () => void;
  onOpenDatabaseSchema: () => void;
  onOpenOrderModal: () => void;
  onOpenAuthModal: (mode?: 'login' | 'register') => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentTab,
  setCurrentTab,
  onNavigateDashboardTab,
  onOpenDesignSystem,
  onOpenDatabaseSchema,
  onOpenOrderModal,
  onOpenAuthModal,
}) => {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const { lang, setLang, t } = useLanguage();
  const {
    notifications,
    unreadNotificationsCount,
    latestNotification,
    dismissLatestNotification,
    markNotificationRead,
    markAllNotificationsRead,
  } = useData();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const [showMoreDropdown, setShowMoreDropdown] = useState(false);
  const [showNotifDropdown, setShowNotifDropdown] = useState(false);
  const [notifFilter, setNotifFilter] = useState<'all' | 'orders' | 'invoices'>('all');

  const headerRef = useRef<HTMLElement>(null);

  // Close dropdowns on outside click or Escape key
  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setShowUserDropdown(false);
        setShowMoreDropdown(false);
        setShowNotifDropdown(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setShowUserDropdown(false);
        setShowMoreDropdown(false);
        setShowNotifDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Auto-dismiss floating live alert after 6s
  useEffect(() => {
    if (!latestNotification) return;
    const timer = setTimeout(() => {
      dismissLatestNotification();
    }, 6000);
    return () => clearTimeout(timer);
  }, [latestNotification, dismissLatestNotification]);

  const isInvoiceNotification = (n: Notification) =>
    n.link === 'invoices' ||
    n.type === 'payment' ||
    n.title.toLowerCase().includes('invoice') ||
    n.message.toLowerCase().includes('invoice');

  const isOrderNotification = (n: Notification) =>
    n.link === 'orders' || n.type === 'order' || n.type === 'delivery';

  const filteredNotifications = useMemo(() => {
    if (notifFilter === 'invoices') {
      return notifications.filter(isInvoiceNotification);
    }
    if (notifFilter === 'orders') {
      return notifications.filter(isOrderNotification);
    }
    return notifications;
  }, [notifications, notifFilter]);

  const formatNotifTime = (iso: string) => {
    const diffMs = Date.now() - new Date(iso).getTime();
    const mins = Math.floor(diffMs / 60000);
    if (mins < 1) return lang === 'kn' ? 'ಈಗಷ್ಟೇ' : 'Just now';
    if (mins < 60) return lang === 'kn' ? `${mins} ನಿ. ಹಿಂದೆ` : `${mins}m ago`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return lang === 'kn' ? `${hours} ಗಂ. ಹಿಂದೆ` : `${hours}h ago`;
    return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  };

  const handleNotificationClick = (n: Notification) => {
    markNotificationRead(n.id);
    setShowNotifDropdown(false);
    setMobileMenuOpen(false);
    if (user?.role === 'admin') {
      setCurrentTab('admin');
    } else if (n.link === 'invoices' || isInvoiceNotification(n)) {
      if (onNavigateDashboardTab) {
        onNavigateDashboardTab('invoices');
      } else {
        setCurrentTab('dashboard');
      }
    } else if (n.link === 'payments') {
      if (onNavigateDashboardTab) {
        onNavigateDashboardTab('payments');
      } else {
        setCurrentTab('dashboard');
      }
    } else if (onNavigateDashboardTab) {
      onNavigateDashboardTab('orders');
    } else {
      setCurrentTab('dashboard');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const primaryLinks = [
    { id: 'home', label: t('ಮುಖಪುಟ', 'Home') },
    { id: 'services', label: t('ಸೇವೆಗಳು', 'Services') },
    { id: 'applications', label: t('ಸೇವಾ ವಿನಂತಿ', 'Service Request') },
    { id: 'contact', label: t('ಸಂಪರ್ಕ', 'Contact') },
  ];

  const allMobileLinks = [
    { id: 'home', label: t('ಮುಖಪುಟ', 'Home') },
    { id: 'services', label: t('ಸೇವೆಗಳು', 'Services') },
    { id: 'applications', label: t('ಸೇವಾ ವಿನಂತಿ', 'Service Request') },
    { id: 'portfolio', label: t('ಪೋರ್ಟ್‌ಫೋಲಿಯೋ', 'Portfolio') },
    { id: 'pricing', label: t('ದರಗಳು', 'Pricing') },
    { id: 'pay', label: t('ಪಾವತಿ / UPI', 'Pay / UPI') },
    { id: 'blog', label: t('ಬ್ಲಾಗ್', 'Blog') },
    { id: 'faq', label: t('ಪ್ರಶ್ನೋತ್ತರ', 'FAQ') },
    { id: 'about', label: t('ನಮ್ಮ ಬಗ್ಗೆ', 'About Us') },
    { id: 'contact', label: t('ಸಂಪರ್ಕಿಸಿ', 'Contact') },
  ];

  const handleNavClick = (tabId: string) => {
    setCurrentTab(tabId);
    setMobileMenuOpen(false);
    setShowUserDropdown(false);
    setShowMoreDropdown(false);
    setShowNotifDropdown(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isMoreActive = ['portfolio', 'pricing', 'pay', 'blog', 'faq', 'about', 'admin'].includes(currentTab);

  return (
    <>
      <header
        ref={headerRef}
        className="sticky top-0 z-40 w-full border-b border-slate-200/80 dark:border-slate-800/80 bg-white/90 dark:bg-[#060913]/90 backdrop-blur-md transition-colors duration-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          {/* Zone 1: Brand Wordmark */}
          <button
            onClick={() => handleNavClick('home')}
            className="text-lg font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0 flex items-center gap-2.5 cursor-pointer text-left"
          >
            <BrandLogo size="sm" />
            <span className="font-extrabold text-base sm:text-lg lg:text-xl tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0">
              Sandhya Enterprises
            </span>
          </button>

          {/* Zone 2: Clean Desktop Navigation Links + More Dropdown */}
          <nav className="hidden lg:flex items-center gap-5 text-sm font-medium text-slate-600 dark:text-slate-300">
            {primaryLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`whitespace-nowrap shrink-0 transition-colors py-1 cursor-pointer ${
                  currentTab === link.id
                    ? 'text-indigo-600 dark:text-indigo-400 font-semibold'
                    : 'hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {link.label}
              </button>
            ))}

            <button
              onClick={() => handleNavClick('dashboard')}
              className={`whitespace-nowrap shrink-0 transition-colors py-1 cursor-pointer flex items-center gap-1.5 ${
                currentTab === 'dashboard'
                  ? 'text-indigo-600 dark:text-indigo-400 font-semibold'
                  : 'hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <LayoutDashboard className="w-3.5 h-3.5 text-indigo-500" />
              <span>{t('ಗ್ರಾಹಕ ಪೋರ್ಟಲ್', 'Client Portal')}</span>
            </button>

            {/* More Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowMoreDropdown(!showMoreDropdown);
                  setShowNotifDropdown(false);
                  setShowUserDropdown(false);
                }}
                className={`whitespace-nowrap shrink-0 transition-colors py-1 cursor-pointer flex items-center gap-1 ${
                  isMoreActive && currentTab !== 'dashboard'
                    ? 'text-indigo-600 dark:text-indigo-400 font-semibold'
                    : 'hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <span>{t('ಇನ್ನಷ್ಟು', 'More')}</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {showMoreDropdown && (
                <div className="absolute left-0 mt-2 w-64 bg-white dark:bg-[#0c1222] border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl p-2 z-50 animate-in fade-in zoom-in-95 duration-150 text-xs">
                  <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    {t('ಪೋರ್ಟಲ್ ಮತ್ತು ವಿನಂತಿಗಳು', 'Portals & Requests')}
                  </div>

                  <button
                    onClick={() => handleNavClick('portfolio')}
                    className="w-full px-3 py-2 text-left rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800/60 flex items-center gap-2.5 text-slate-700 dark:text-slate-200 cursor-pointer"
                  >
                    <Briefcase className="w-4 h-4 text-indigo-500 shrink-0" />
                    <div>
                      <div className="font-semibold">{t('ಪೋರ್ಟ್‌ಫೋಲಿಯೋ', 'Portfolio & Work')}</div>
                      <div className="text-[10px] text-slate-400">{t('ನಮ್ಮ ಕೆಲಸದ ಮಾದರಿಗಳು', 'Selected client projects')}</div>
                    </div>
                  </button>

                  <button
                    onClick={() => handleNavClick('pricing')}
                    className="w-full px-3 py-2 text-left rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800/60 flex items-center gap-2.5 text-slate-700 dark:text-slate-200 cursor-pointer"
                  >
                    <ShieldCheck className="w-4 h-4 text-indigo-500 shrink-0" />
                    <div>
                      <div className="font-semibold">{t('ಸದಸ್ಯ ದರ ಪಟ್ಟಿ', 'Member Pricing')}</div>
                      <div className="text-[10px] text-slate-400">{t('ಲಾಗಿನ್ ನಂತರ ದರ ವಿವರ', 'Transparent member rates')}</div>
                    </div>
                  </button>

                  <button
                    onClick={() => handleNavClick('pay')}
                    className="w-full px-3 py-2 text-left rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800/60 flex items-center gap-2.5 text-slate-700 dark:text-slate-200 cursor-pointer"
                  >
                    <CreditCard className="w-4 h-4 text-emerald-500 shrink-0" />
                    <div>
                      <div className="font-semibold">{t('ಪಾವತಿ / UPI ಡೆಸ್ಕ್', 'Pay / UPI Desk')}</div>
                      <div className="text-[10px] text-slate-400">{t('QR ಸ್ಕ್ಯಾನ್ ಮತ್ತು UTR ಸಲ್ಲಿಕೆ', 'Scan QR & verify UTR')}</div>
                    </div>
                  </button>

                  <button
                    onClick={() => handleNavClick('admin')}
                    className="w-full px-3 py-2 text-left rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800/60 flex items-center gap-2.5 text-slate-700 dark:text-slate-200 cursor-pointer"
                  >
                    <ShieldCheck className="w-4 h-4 text-amber-500 shrink-0" />
                    <div>
                      <div className="font-semibold">{t('ಅಡ್ಮಿನ್ ಕನ್ಸೋಲ್', 'Admin Console')}</div>
                      <div className="text-[10px] text-slate-400">{t('ನಿರ್ವಹಣೆ ಮತ್ತು ಅನುಮೋದನೆ', 'Order review & management')}</div>
                    </div>
                  </button>

                  <div className="my-1.5 border-t border-slate-100 dark:border-slate-800" />

                  <div className="grid grid-cols-2 gap-1 px-1">
                    <button
                      onClick={() => handleNavClick('about')}
                      className="px-2 py-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800/60 flex items-center gap-1.5 text-slate-600 dark:text-slate-400 cursor-pointer"
                    >
                      <Briefcase className="w-3.5 h-3.5" />
                      <span>{t('ನಮ್ಮ ಬಗ್ಗೆ', 'About Us')}</span>
                    </button>
                    <button
                      onClick={() => handleNavClick('blog')}
                      className="px-2 py-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800/60 flex items-center gap-1.5 text-slate-600 dark:text-slate-400 cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>{t('ಬ್ಲಾಗ್', 'Blog')}</span>
                    </button>
                    <button
                      onClick={() => handleNavClick('faq')}
                      className="px-2 py-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800/60 flex items-center gap-1.5 text-slate-600 dark:text-slate-400 cursor-pointer"
                    >
                      <HelpCircle className="w-3.5 h-3.5" />
                      <span>{t('ಪ್ರಶ್ನೋತ್ತರ', 'FAQ')}</span>
                    </button>
                    <button
                      onClick={() => {
                        setShowMoreDropdown(false);
                        onOpenDesignSystem();
                      }}
                      className="px-2 py-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800/60 flex items-center gap-1.5 text-slate-600 dark:text-slate-400 cursor-pointer"
                    >
                      <Palette className="w-3.5 h-3.5" />
                      <span>Design</span>
                    </button>
                    <button
                      onClick={() => {
                        setShowMoreDropdown(false);
                        onOpenDatabaseSchema();
                      }}
                      className="px-2 py-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800/60 flex items-center gap-1.5 text-slate-600 dark:text-slate-400 cursor-pointer"
                    >
                      <Database className="w-3.5 h-3.5" />
                      <span>DB Schema</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* Zone 3: Language Switcher, Theme, Auth, CTA & Mobile Menu */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Language Switcher: ಕನ್ನಡ | English */}
            <div
              className="flex items-center rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 p-0.5 text-[11px] font-bold shrink-0"
              role="group"
              aria-label="Language switch"
            >
              <button
                type="button"
                onClick={() => setLang('kn')}
                className={`px-2 py-1 rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                  lang === 'kn'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                ಕನ್ನಡ
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2 py-1 rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                  lang === 'en'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                English
              </button>
            </div>

            {/* Theme Switcher */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="p-2 rounded-xl text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-indigo-600" />
              )}
            </button>

            {/* Notification Bell & Live Badge */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setShowNotifDropdown(!showNotifDropdown);
                  setShowUserDropdown(false);
                  setShowMoreDropdown(false);
                }}
                aria-label={t(
                  `ಸೂಚನೆಗಳು (${unreadNotificationsCount} ಓದದಿರುವುದು)`,
                  `Notifications (${unreadNotificationsCount} unread)`
                )}
                aria-expanded={showNotifDropdown}
                className="relative p-2 rounded-xl text-slate-600 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800 border border-transparent hover:border-slate-200 dark:hover:border-slate-700 transition-colors cursor-pointer"
              >
                <Bell className="w-4 h-4" />
                {unreadNotificationsCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-rose-600 text-white text-[10px] font-extrabold flex items-center justify-center shadow-sm ring-2 ring-white dark:ring-[#060913] leading-none">
                    {unreadNotificationsCount > 9 ? '9+' : unreadNotificationsCount}
                  </span>
                )}
              </button>

              {showNotifDropdown && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 max-w-[calc(100vw-2rem)] bg-white dark:bg-[#0c1222] border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden z-50 animate-in fade-in zoom-in-95 duration-150">
                  {/* Popover Header */}
                  <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2 bg-slate-50/70 dark:bg-slate-900/60">
                    <div className="flex items-center gap-2">
                      <Bell className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                      <span className="text-xs font-extrabold text-slate-900 dark:text-white">
                        {t('ಸೂಚನೆಗಳು', 'Notifications')}
                      </span>
                      {unreadNotificationsCount > 0 && (
                        <span className="px-1.5 py-0.5 rounded-md bg-rose-100 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 text-[10px] font-bold">
                          {unreadNotificationsCount} {t('ಹೊಸದು', 'New')}
                        </span>
                      )}
                    </div>
                    {unreadNotificationsCount > 0 && (
                      <button
                        type="button"
                        onClick={() => markAllNotificationsRead()}
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
                      >
                        <CheckCheck className="w-3.5 h-3.5" />
                        <span>{t('ಎಲ್ಲ ಓದಿದೆ', 'Mark all read')}</span>
                      </button>
                    )}
                  </div>

                  {/* Category Filter Tabs */}
                  <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-800/80 flex items-center gap-1.5 text-[11px] font-bold">
                    <button
                      type="button"
                      onClick={() => setNotifFilter('all')}
                      className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                        notifFilter === 'all'
                          ? 'bg-indigo-600 text-white'
                          : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      {t('ಎಲ್ಲಾ', 'All')} ({notifications.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => setNotifFilter('orders')}
                      className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                        notifFilter === 'orders'
                          ? 'bg-indigo-600 text-white'
                          : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      {t('ಆರ್ಡರ್‌ಗಳು', 'Orders')}
                    </button>
                    <button
                      type="button"
                      onClick={() => setNotifFilter('invoices')}
                      className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                        notifFilter === 'invoices'
                          ? 'bg-indigo-600 text-white'
                          : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      {t('ಇನ್‌ವಾಯ್ಸ್‌ಗಳು', 'Invoices')}
                    </button>
                  </div>

                  {/* Notification List */}
                  <div className="max-h-80 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/70">
                    {filteredNotifications.length === 0 ? (
                      <div className="p-6 text-center space-y-2.5">
                        <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800/80 mx-auto flex items-center justify-center text-slate-400">
                          <Bell className="w-5 h-5" />
                        </div>
                        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                          {t(
                            'ಆರ್ಡರ್ ಸ್ಥಿತಿ ಬದಲಾವಣೆ ಅಥವಾ ಇನ್‌ವಾಯ್ಸ್ ಸೂಚನೆಗಳು ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ.',
                            'Order status changes and generated invoice alerts will appear here.'
                          )}
                        </p>
                        {!user && (
                          <button
                            type="button"
                            onClick={() => {
                              setShowNotifDropdown(false);
                              onOpenAuthModal('login');
                            }}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-bold cursor-pointer"
                          >
                            <LogIn className="w-3.5 h-3.5" />
                            <span>{t('ಖಾತೆಗೆ ಲಾಗಿನ್ ಮಾಡಿ', 'Sign In for Account Alerts')}</span>
                          </button>
                        )}
                      </div>
                    ) : (
                      filteredNotifications.slice(0, 12).map((n) => {
                        const isInvoice = isInvoiceNotification(n);
                        return (
                          <button
                            key={n.id}
                            type="button"
                            onClick={() => handleNotificationClick(n)}
                            className={`w-full text-left px-4 py-3 flex items-start gap-3 transition-colors cursor-pointer ${
                              n.read
                                ? 'hover:bg-slate-50 dark:hover:bg-slate-800/40 opacity-80'
                                : 'bg-indigo-50/50 dark:bg-indigo-950/25 hover:bg-indigo-50 dark:hover:bg-indigo-950/40'
                            }`}
                          >
                            <div
                              className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                                isInvoice
                                  ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400'
                                  : 'bg-indigo-100 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400'
                              }`}
                            >
                              {isInvoice ? (
                                <FileText className="w-4 h-4" />
                              ) : (
                                <Package className="w-4 h-4" />
                              )}
                            </div>

                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-xs font-bold text-slate-900 dark:text-white truncate">
                                  {n.title}
                                </span>
                                {!n.read && (
                                  <span className="w-2 h-2 rounded-full bg-rose-500 shrink-0" />
                                )}
                              </div>
                              <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-2 mt-0.5">
                                {n.message}
                              </p>
                              <div className="mt-1 flex items-center gap-2 text-[10px] font-semibold text-slate-400">
                                <span className="inline-flex items-center gap-1">
                                  <Clock className="w-3 h-3" />
                                  {formatNotifTime(n.createdAt)}
                                </span>
                                <span>·</span>
                                <span className="text-indigo-600 dark:text-indigo-400">
                                  {isInvoice
                                    ? t('ಇನ್‌ವಾಯ್ಸ್ ನೋಡಿ', 'View Invoice')
                                    : t('ಆರ್ಡರ್ ಟ್ರ್ಯಾಕ್ ಮಾಡಿ', 'Track Order')}
                                </span>
                              </div>
                            </div>
                          </button>
                        );
                      })
                    )}
                  </div>

                  {/* Popover Footer */}
                  <div className="px-4 py-2.5 border-t border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => {
                        setShowNotifDropdown(false);
                        if (user?.role === 'admin') {
                          setCurrentTab('admin');
                        } else if (onNavigateDashboardTab) {
                          onNavigateDashboardTab('notifications');
                        } else {
                          setCurrentTab('dashboard');
                        }
                      }}
                      className="w-full py-1.5 rounded-xl text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <span>{t('ಸೂಚನೆಗಳ ಕೇಂದ್ರವನ್ನು ತೆರೆಯಿರಿ', 'Open Notifications Center')}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Auth / Account */}
            {user ? (
              <div className="relative">
                <button
                  onClick={() => {
                    setShowUserDropdown(!showUserDropdown);
                    setShowNotifDropdown(false);
                    setShowMoreDropdown(false);
                  }}
                  className="flex items-center gap-2 py-1 px-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer text-left"
                >
                  <div className="w-6 h-6 rounded-lg bg-indigo-600 text-white flex items-center justify-center font-bold text-xs">
                    {user.name.charAt(0)}
                  </div>
                  <div className="hidden md:block max-w-[90px] truncate">
                    <span className="text-xs font-semibold text-slate-900 dark:text-white truncate block">
                      {user.name.split(' ')[0]}
                    </span>
                    <span className="text-[10px] text-indigo-600 dark:text-indigo-400 font-bold block uppercase leading-none">
                      {user.role}
                    </span>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                </button>

                {showUserDropdown && (
                  <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-[#0c1222] border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl p-2 z-50 animate-in fade-in zoom-in-95 duration-150">
                    <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-800/80 mb-1">
                      <div className="text-xs font-bold text-slate-900 dark:text-white truncate">{user.name}</div>
                      <div className="text-[11px] text-slate-400 truncate">{user.email}</div>
                      <div className="mt-1 inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400">
                        {user.role === 'admin'
                          ? t('ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಅಡ್ಮಿನ್', 'Sandhya Enterprises Admin')
                          : t('ಗ್ರಾಹಕ ಖಾತೆ', 'Customer Account')}
                      </div>
                    </div>

                    <button
                      onClick={() => handleNavClick('dashboard')}
                      className="w-full px-3 py-2 text-left text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/60 rounded-xl flex items-center gap-2 cursor-pointer"
                    >
                      <LayoutDashboard className="w-3.5 h-3.5 text-indigo-500" />
                      <span>{t('ಗ್ರಾಹಕ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್', 'Customer Dashboard')}</span>
                    </button>

                    <button
                      onClick={() => handleNavClick('admin')}
                      className="w-full px-3 py-2 text-left text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/60 rounded-xl flex items-center gap-2 cursor-pointer"
                    >
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                      <span>{t('ಅಡ್ಮಿನ್ ನಿರ್ವಹಣೆ', 'Admin Management')}</span>
                    </button>

                    <button
                      onClick={() => {
                        onOpenAuthModal('login');
                        setShowUserDropdown(false);
                      }}
                      className="w-full px-3 py-2 text-left text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/60 rounded-xl flex items-center gap-2 cursor-pointer"
                    >
                      <LogIn className="w-3.5 h-3.5 text-indigo-500" />
                      <span>{t('ಖಾತೆ ಬದಲಾಯಿಸಿ / ಲಾಗಿನ್', 'Switch / Sign In')}</span>
                    </button>

                    <div className="border-t border-slate-100 dark:border-slate-800/80 my-1 pt-1">
                      <button
                        onClick={() => {
                          logout();
                          setShowUserDropdown(false);
                        }}
                        className="w-full px-3 py-1.5 text-left text-xs font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-xl flex items-center gap-2 cursor-pointer"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        <span>{t('ಲಾಗ್ ಔಟ್', 'Log Out')}</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={() => onOpenAuthModal('login')}
                className="px-3 py-1.5 text-xs font-bold text-slate-700 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-indigo-400 border border-slate-200 dark:border-slate-800 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors cursor-pointer whitespace-nowrap"
              >
                {t('ಲಾಗಿನ್', 'Sign In')}
              </button>
            )}

            {/* Primary CTA */}
            <button
              onClick={() => handleNavClick('applications')}
              className="hidden sm:inline-flex px-3.5 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl transition-all whitespace-nowrap shrink-0 shadow-sm shadow-indigo-500/20 cursor-pointer"
            >
              {t('ಈಗಲೇ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ', 'Apply Now')}
            </button>

            {/* Mobile Drawer Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-30 lg:hidden">
          <div
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-150"
          />

          <div className="fixed top-16 right-0 bottom-0 w-72 max-w-[85vw] bg-white dark:bg-[#0c1222] border-l border-slate-200 dark:border-slate-800 p-6 flex flex-col justify-between shadow-2xl animate-in slide-in-from-right duration-200 overflow-y-auto">
            <div className="space-y-5">
              {user && (
                <div className="p-3 bg-slate-50 dark:bg-slate-900/60 rounded-xl border border-slate-200 dark:border-slate-800">
                  <div className="text-xs font-bold text-slate-900 dark:text-white">{user.name}</div>
                  <div className="text-[10px] text-slate-400">{user.email}</div>
                  <div className="text-[10px] font-bold text-indigo-600 uppercase mt-0.5">{user.role}</div>
                </div>
              )}

              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">
                  {t('ಮೆನು', 'Navigation')}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onOpenOrderModal();
                    setMobileMenuOpen(false);
                  }}
                  className="px-3 py-1 rounded-lg bg-indigo-600 text-white text-[11px] font-bold cursor-pointer"
                >
                  {t('ತ್ವರಿತ ಆರ್ಡರ್', 'Quick Order')}
                </button>
              </div>

              <div className="space-y-1">
                {allMobileLinks.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => handleNavClick(link.id)}
                    className={`w-full py-2 px-3 rounded-xl text-left text-sm font-semibold transition-colors flex items-center justify-between cursor-pointer ${
                      currentTab === link.id
                        ? 'bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                    }`}
                  >
                    <span>{link.label}</span>
                    {currentTab === link.id && <Check className="w-4 h-4 text-indigo-600" />}
                  </button>
                ))}

                <button
                  onClick={() => handleNavClick('dashboard')}
                  className={`w-full py-2 px-3 rounded-xl text-left text-sm font-semibold transition-colors flex items-center justify-between cursor-pointer ${
                    currentTab === 'dashboard'
                      ? 'bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <LayoutDashboard className="w-4 h-4 text-indigo-500" />
                    <span>{t('ಗ್ರಾಹಕ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್', 'Customer Dashboard')}</span>
                  </span>
                </button>

                <button
                  onClick={() => handleNavClick('admin')}
                  className={`w-full py-2 px-3 rounded-xl text-left text-sm font-semibold transition-colors flex items-center justify-between cursor-pointer ${
                    currentTab === 'admin'
                      ? 'bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-500" />
                    <span>{t('ಅಡ್ಮಿನ್ ನಿರ್ವಹಣೆ', 'Admin Management')}</span>
                  </span>
                </button>
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
                <button
                  onClick={() => {
                    onOpenAuthModal('login');
                    setMobileMenuOpen(false);
                  }}
                  className="w-full py-2 px-3 rounded-xl text-left text-xs font-bold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800/50 flex items-center gap-2 cursor-pointer"
                >
                  <LogIn className="w-4 h-4 text-indigo-500" />
                  <span>{t('ಖಾತೆ ಲಾಗಿನ್ / ನೋಂದಣಿ', 'Account Login / Register')}</span>
                </button>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100 dark:border-slate-800 space-y-2 text-xs text-slate-500">
              <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                <Phone className="w-3.5 h-3.5 text-indigo-500" />
                <span>
                  {t('ಸಹಾಯವಾಣಿ:', 'Helpline:')}{' '}
                  <strong className="font-mono text-slate-900 dark:text-white">+91 8073407706</strong>
                </span>
              </div>
              <div className="flex items-center gap-2 text-[11px] text-slate-400">
                <BrandLogo size="xs" />
                <span>Sandhya Enterprises · {t('ನಿಮ್ಮ ಎಲ್ಲಾ ಆನ್‌ಲೈನ್ ಸೇವೆಗಳಿಗೆ ನಂಬಿಕೆಯ ಸ್ಥಳ', 'A Trusted Place for All Your Online Services')}</span>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Live Incoming Order / Invoice Alert Banner */}
      {latestNotification && !showNotifDropdown && (
        <div className="fixed top-20 right-4 z-50 max-w-sm w-[calc(100vw-2rem)] bg-white dark:bg-[#0c1222] border border-indigo-200 dark:border-indigo-800/70 rounded-2xl shadow-2xl p-3.5 flex items-start gap-3 animate-in slide-in-from-top-3 duration-200">
          <div
            className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
              isInvoiceNotification(latestNotification)
                ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400'
                : 'bg-indigo-100 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400'
            }`}
          >
            {isInvoiceNotification(latestNotification) ? (
              <FileText className="w-4 h-4" />
            ) : (
              <Package className="w-4 h-4" />
            )}
          </div>
          <button
            type="button"
            onClick={() => handleNotificationClick(latestNotification)}
            className="flex-1 min-w-0 text-left cursor-pointer"
          >
            <div className="text-[10px] font-extrabold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              {isInvoiceNotification(latestNotification)
                ? t('ಇನ್‌ವಾಯ್ಸ್ ಎಚ್ಚರಿಕೆ', 'Invoice Alert')
                : t('ಆರ್ಡರ್ ಸ್ಥಿತಿ ನವೀಕರಣ', 'Order Status Update')}
            </div>
            <div className="text-xs font-bold text-slate-900 dark:text-white truncate mt-0.5">
              {latestNotification.title}
            </div>
            <p className="text-[11px] text-slate-600 dark:text-slate-300 line-clamp-2 mt-0.5">
              {latestNotification.message}
            </p>
          </button>
          <button
            type="button"
            onClick={() => dismissLatestNotification()}
            aria-label="Dismiss notification"
            className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer shrink-0"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </>
  );
};
