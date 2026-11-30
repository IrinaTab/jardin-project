import React, { Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import { PageType } from './types';
import { HelmetProvider } from 'react-helmet-async';
import { LanguageProvider } from './context/LanguageContext';
import { CartProvider } from './context/CartContext';
import { ModalProvider } from './context/ModalContext';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { ScrollToTopButton } from './components/layout/ScrollToTop';
import { CartModal } from './components/ui/CartModal';
import { PhotoModal } from './components/ui/PhotoModal';
import { RequestFormModal } from './components/ui/RequestFormModal';
import { ContactChoiceModal } from './components/ui/ContactChoiceModal';
import { VideoModal } from './components/ui/VideoModal';
import { PageLoader } from './components/ui/PageLoader';

// ============================================
// ЛЕНИВАЯ ЗАГРУЗКА СТРАНИЦ (Code-splitting)
// ============================================

const HomePage = React.lazy(() => import('./pages/HomePage').then(m => ({ default: m.HomePage })));
const GalleryPage = React.lazy(() => import('./pages/GalleryPage').then(m => ({ default: m.GalleryPage })));
const AboutPage = React.lazy(() => import('./pages/AboutPage').then(m => ({ default: m.AboutPage })));
const ContactsPage = React.lazy(() => import('./pages/ContactsPage').then(m => ({ default: m.ContactsPage })));
const PrivacyPolicyPage = React.lazy(() => import('./pages/PrivacyPolicyPage').then(m => ({ default: m.PrivacyPolicyPage })));
const CalculatorPage = React.lazy(() => import('./pages/CalculatorPage').then(m => ({ default: m.CalculatorPage })));
const CoursePage = React.lazy(() => import('./pages/CoursePage').then(m => ({ default: m.CoursePage })));

// Вспомогательный компонент для скролла наверх при смене страницы
const ScrollToTopOnNavigate = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const AppContent: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Преобразуем путь в PageType для передачи в Header
  const getCurrentPage = (): PageType => {
    const path = location.pathname.replace('/', '');
    return (path || 'home') as PageType;
  };

  const currentPage = getCurrentPage();

  const handleNavigate = (page: PageType) => {
    if (page === currentPage) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      return;
    }
    navigate(page === 'home' ? '/' : `/${page}`);
  };

  return (
    <div className="app-root">
      <ScrollToTopOnNavigate />
      <Header activePage={currentPage} onNavigate={handleNavigate} />

      <main className="app-main">
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<HomePage onNavigate={handleNavigate} />} />
            <Route path="/gallery" element={<GalleryPage onNavigate={handleNavigate} />} />
            <Route path="/about" element={<AboutPage onNavigate={handleNavigate} />} />
            <Route path="/contacts" element={<ContactsPage onNavigate={handleNavigate} />} />
            <Route path="/privacy" element={<PrivacyPolicyPage onNavigate={handleNavigate} />} />
            <Route path="/calculator" element={<CalculatorPage onNavigate={handleNavigate} />} />
            <Route path="/course" element={<CoursePage onNavigate={handleNavigate} />} />
            {/* Редирект для неизвестных путей */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </main>

      <Footer onNavigate={handleNavigate} />

      <ScrollToTopButton />
      <CartModal
        onNavigateToPrivacy={() => handleNavigate('privacy')}
        onNavigateToCalculator={() => handleNavigate('calculator')}
      />
      <PhotoModal
        onOrderSimilar={() => {
          handleNavigate('calculator');
        }}
      />
      <VideoModal />
      <RequestFormModal onNavigateToPrivacy={() => handleNavigate('privacy')} />
      <ContactChoiceModal />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <LanguageProvider>
          <CartProvider>
            <ModalProvider>
              <AppContent />
            </ModalProvider>
          </CartProvider>
        </LanguageProvider>
      </BrowserRouter>
    </HelmetProvider>
  );
};

export default App;