import React, { useState, useEffect, useCallback, lazy, Suspense } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { DataProvider, useData } from './context/DataContext';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { api } from './services/api';

import { Header } from './components/common/Header';
import { Footer } from './components/common/Footer';
import { PaymentModal } from './components/common/PaymentModal';
import { InvoiceModal } from './components/common/InvoiceModal';
import { AuthModal } from './components/auth/AuthModal';
import { OrderWizardModal } from './components/customer/OrderWizardModal';

import { HomePage } from './pages/public/HomePage';
import { ServicesPage } from './pages/public/ServicesPage';
import { PortfolioPage } from './pages/public/PortfolioPage';
import { PricingPage } from './pages/public/PricingPage';
import { AboutPage } from './pages/public/AboutPage';
import { BlogPage } from './pages/public/BlogPage';
import { FaqPage } from './pages/public/FaqPage';
import { ContactPage } from './pages/public/ContactPage';
import { PrivacyPolicyPage } from './pages/public/PrivacyPolicyPage';
import { TermsPage } from './pages/public/TermsPage';

import { Order, Invoice } from './types';

const ApplicationsPage = lazy(() =>
  import('./pages/public/ApplicationsPage').then((m) => ({ default: m.ApplicationsPage }))
);
const PaymentPage = lazy(() =>
  import('./pages/public/PaymentPage').then((m) => ({ default: m.PaymentPage }))
);
const CustomerDashboard = lazy(() =>
  import('./pages/customer/CustomerDashboard').then((m) => ({ default: m.CustomerDashboard }))
);
const AdminDashboard = lazy(() =>
  import('./pages/admin/AdminDashboard').then((m) => ({ default: m.AdminDashboard }))
);
const DesignSystemModal = lazy(() =>
  import('./components/design-system/DesignSystemModal').then((m) => ({ default: m.DesignSystemModal }))
);
const DatabaseSchemaModal = lazy(() =>
  import('./components/database/DatabaseSchemaModal').then((m) => ({ default: m.DatabaseSchemaModal }))
);

const LazyFallback: React.FC = () => {
  const { t } = useLanguage();
  return (
    <div className="min-h-[50vh] flex items-center justify-center p-8 text-xs font-semibold text-slate-500 dark:text-slate-400">
      <div className="flex items-center gap-2.5">
        <div className="w-4 h-4 rounded-full border-2 border-indigo-600 border-t-transparent animate-spin" />
        <span>{t('ಲೋಡ್ ಆಗುತ್ತಿದೆ...', 'Loading workspace...')}</span>
      </div>
    </div>
  );
};

const VALID_TABS = new Set([
  'home',
  'services',
  'portfolio',
  'pricing',
  'about',
  'blog',
  'faq',
  'contact',
  'privacy',
  'terms',
  'applications',
  'pay',
  'dashboard',
  'admin',
]);

function resolveTabFromLocation(): string {
  if (typeof window === 'undefined') return 'home';

  const hash = window.location.hash.replace(/^#\/?/, '').split('?')[0].trim().toLowerCase();
  if (hash && VALID_TABS.has(hash)) return hash;

  const params = new URLSearchParams(window.location.search);
  const queryTab = (params.get('p') || params.get('tab') || '').replace(/^\/+|\/+$/g, '').toLowerCase();
  if (queryTab && VALID_TABS.has(queryTab)) return queryTab;

  const base = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');
  let pathname = window.location.pathname || '/';
  if (base && base.startsWith('/') && pathname.startsWith(base)) {
    pathname = pathname.slice(base.length);
  }
  const segments = pathname.replace(/^\/+|\/+$/g, '').split('/').filter(Boolean);
  const lastSegment = (segments[segments.length - 1] || '').toLowerCase();
  if (lastSegment && VALID_TABS.has(lastSegment)) return lastSegment;

  return 'home';
}

const MainApp: React.FC = () => {
  const [currentTab, setCurrentTabState] = useState<string>(() => resolveTabFromLocation());
  const [requestedDashboardTab, setRequestedDashboardTab] = useState<
    'cyber-services' | 'orders' | 'notifications' | 'invoices' | 'payments' | 'reviews' | 'support' | 'profile' | null
  >(null);
  const { orders, payAdvance, payBalance } = useData();

  const setCurrentTab = useCallback((tab: string) => {
    const nextTab = VALID_TABS.has(tab) ? tab : 'home';
    setCurrentTabState(nextTab);
    if (typeof window !== 'undefined') {
      const targetHash = nextTab === 'home' ? '#/' : `#/${nextTab}`;
      if (window.location.hash !== targetHash) {
        window.history.pushState(null, '', targetHash);
      }
    }
  }, []);

  useEffect(() => {
    const syncFromHash = () => {
      setCurrentTabState(resolveTabFromLocation());
    };
    window.addEventListener('hashchange', syncFromHash);
    window.addEventListener('popstate', syncFromHash);
    return () => {
      window.removeEventListener('hashchange', syncFromHash);
      window.removeEventListener('popstate', syncFromHash);
    };
  }, []);

  const [isDesignSystemOpen, setIsDesignSystemOpen] = useState(false);
  const [isDatabaseSchemaOpen, setIsDatabaseSchemaOpen] = useState(false);
  const [isOrderWizardOpen, setIsOrderWizardOpen] = useState(false);
  const [orderWizardServiceId, setOrderWizardServiceId] = useState<string | undefined>();
  const [preselectedServiceRequest, setPreselectedServiceRequest] = useState<string | undefined>();

  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'register'>('login');

  const [paymentModalState, setPaymentModalState] = useState<{
    isOpen: boolean;
    order: Order | null;
    type: 'advance' | 'balance';
  }>({
    isOpen: false,
    order: null,
    type: 'advance',
  });

  const [invoiceModalState, setInvoiceModalState] = useState<{
    isOpen: boolean;
    invoice: Invoice | null;
  }>({
    isOpen: false,
    invoice: null,
  });

  const handleOpenAuthModal = (mode: 'login' | 'register' = 'login') => {
    setAuthModalMode(mode);
    setIsAuthModalOpen(true);
  };

  const handleOpenOrderModal = (serviceId?: string) => {
    setOrderWizardServiceId(serviceId);
    setIsOrderWizardOpen(true);
  };

  const handleApplyForService = (serviceName?: string) => {
    if (serviceName) {
      setPreselectedServiceRequest(serviceName);
    }
    setCurrentTab('applications');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOrderCreated = async (orderId: string, needsAdvancePayment = true) => {
    let created = orders.find((o) => o.id === orderId) || null;
    if (!created && needsAdvancePayment) {
      try {
        created = await api.getOrder(orderId);
      } catch {
        created = null;
      }
    }
    if (created && needsAdvancePayment) {
      setPaymentModalState({
        isOpen: true,
        order: created,
        type: 'advance',
      });
    }
    setCurrentTab('dashboard');
  };

  const handleOpenPayment = (order: Order, type: 'advance' | 'balance') => {
    setPaymentModalState({
      isOpen: true,
      order,
      type,
    });
  };

  const handlePaymentSuccess = async (paymentMethod: string) => {
    if (!paymentModalState.order) return;
    if (paymentModalState.type === 'advance') {
      await payAdvance(paymentModalState.order.id, paymentMethod);
    } else {
      await payBalance(paymentModalState.order.id, paymentMethod);
    }
  };

  const handleOpenInvoice = (invoice: Invoice) => {
    setInvoiceModalState({
      isOpen: true,
      invoice,
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-[#060913] text-slate-900 dark:text-slate-100 transition-colors duration-200">
      <Header
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        onNavigateDashboardTab={(tab) => {
          setRequestedDashboardTab(tab);
          setCurrentTab('dashboard');
        }}
        onOpenDesignSystem={() => setIsDesignSystemOpen(true)}
        onOpenDatabaseSchema={() => setIsDatabaseSchemaOpen(true)}
        onOpenOrderModal={() => handleOpenOrderModal()}
        onOpenAuthModal={handleOpenAuthModal}
      />

      <main className="flex-1">
        {currentTab === 'home' && (
          <HomePage
            setCurrentTab={setCurrentTab}
            onOpenOrderModal={handleOpenOrderModal}
            onOpenAuthModal={handleOpenAuthModal}
            onApplyForService={handleApplyForService}
          />
        )}

        {currentTab === 'services' && (
          <ServicesPage
            onOpenOrderModal={handleOpenOrderModal}
            onOpenAuthModal={handleOpenAuthModal}
            onApplyForService={handleApplyForService}
          />
        )}

        {currentTab === 'portfolio' && (
          <PortfolioPage onOpenOrderModal={handleOpenOrderModal} />
        )}

        {currentTab === 'pricing' && (
          <PricingPage
            onOpenOrderModal={handleOpenOrderModal}
            onOpenAuthModal={handleOpenAuthModal}
          />
        )}

        {currentTab === 'about' && (
          <AboutPage
            onOpenOrderModal={() => handleOpenOrderModal()}
            setCurrentTab={setCurrentTab}
            onApplyForService={handleApplyForService}
          />
        )}

        {currentTab === 'blog' && <BlogPage />}
        {currentTab === 'faq' && <FaqPage />}
        {currentTab === 'contact' && <ContactPage />}
        {currentTab === 'privacy' && <PrivacyPolicyPage />}
        {currentTab === 'terms' && <TermsPage />}

        <Suspense fallback={<LazyFallback />}>
          {currentTab === 'applications' && (
            <ApplicationsPage
              initialService={preselectedServiceRequest}
              onNavigateToDashboard={() => setCurrentTab('dashboard')}
              onNavigateToPay={() => setCurrentTab('pay')}
              onOpenAuthModal={handleOpenAuthModal}
            />
          )}

          {currentTab === 'pay' && (
            <PaymentPage
              onNavigateToDashboard={() => setCurrentTab('dashboard')}
              onOpenOrderModal={() => handleOpenOrderModal()}
            />
          )}

          {currentTab === 'dashboard' && (
            <CustomerDashboard
              onOpenOrderWizard={() => handleOpenOrderModal()}
              onOpenPaymentModal={handleOpenPayment}
              onOpenInvoiceModal={handleOpenInvoice}
              onOpenAuthModal={handleOpenAuthModal}
              requestedTab={requestedDashboardTab}
              onRequestedTabHandled={() => setRequestedDashboardTab(null)}
            />
          )}

          {currentTab === 'admin' && <AdminDashboard />}
        </Suspense>
      </main>

      <Footer setCurrentTab={setCurrentTab} />

      <Suspense fallback={null}>
        {isDesignSystemOpen && (
          <DesignSystemModal
            isOpen={isDesignSystemOpen}
            onClose={() => setIsDesignSystemOpen(false)}
          />
        )}

        {isDatabaseSchemaOpen && (
          <DatabaseSchemaModal
            isOpen={isDatabaseSchemaOpen}
            onClose={() => setIsDatabaseSchemaOpen(false)}
          />
        )}
      </Suspense>

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        defaultMode={authModalMode}
        onSuccess={() => {
          if (authModalMode === 'login' || authModalMode === 'register') {
            setCurrentTab('dashboard');
          }
        }}
      />

      <OrderWizardModal
        isOpen={isOrderWizardOpen}
        onClose={() => setIsOrderWizardOpen(false)}
        initialServiceId={orderWizardServiceId}
        onOrderSuccess={(orderId, payNow) => handleOrderCreated(orderId, payNow)}
      />

      {paymentModalState.order && (
        <PaymentModal
          isOpen={paymentModalState.isOpen}
          onClose={() => setPaymentModalState({ isOpen: false, order: null, type: 'advance' })}
          order={paymentModalState.order}
          type={paymentModalState.type}
          onSuccess={handlePaymentSuccess}
        />
      )}

      {invoiceModalState.invoice && (
        <InvoiceModal
          isOpen={invoiceModalState.isOpen}
          onClose={() => setInvoiceModalState({ isOpen: false, invoice: null })}
          invoice={invoiceModalState.invoice}
        />
      )}
    </div>
  );
};

export default function App() {
  return (
    <LanguageProvider>
      <ThemeProvider>
        <AuthProvider>
          <DataProvider>
            <MainApp />
          </DataProvider>
        </AuthProvider>
      </ThemeProvider>
    </LanguageProvider>
  );
}
