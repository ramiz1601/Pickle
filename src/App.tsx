import { useEffect, useState } from 'react';
import { PageRoute } from './data/brandData';
import { Navbar } from './components/Navbar';
import { HomeScenes } from './components/HomeScenes';
import { ProductsPage } from './pages/ProductsPage';
import { AboutPage } from './pages/AboutPage';
import { ReviewsPage } from './pages/ReviewsPage';
import { ContactPage } from './pages/ContactPage';

const VALID_ROUTES: PageRoute[] = ['home', 'products', 'about', 'reviews', 'contact'];

function getInitialRoute(): PageRoute {
  if (typeof window === 'undefined') return 'home';
  const hash = window.location.hash.replace('#', '').toLowerCase() as PageRoute;
  return VALID_ROUTES.includes(hash) ? hash : 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(getInitialRoute);
  const [activeScene, setActiveScene] = useState<number>(0);

  // Sync browser back/forward hash navigation
  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace('#', '').toLowerCase() as PageRoute;
      if (VALID_ROUTES.includes(hash)) {
        setCurrentPage(hash);
      } else {
        setCurrentPage('home');
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (page: PageRoute) => {
    setCurrentPage(page);
    if (page === 'home') {
      setActiveScene(0);
    }
    window.location.hash = page === 'home' ? '' : `#${page}`;
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <div className="min-h-screen font-sans">
      <Navbar
        currentPage={currentPage}
        activeScene={activeScene}
        onNavigate={handleNavigate}
      />

      {currentPage === 'home' && (
        <HomeScenes
          activeScene={activeScene}
          onSceneChange={setActiveScene}
          onNavigate={handleNavigate}
        />
      )}

      {currentPage === 'products' && <ProductsPage onNavigate={handleNavigate} />}
      {currentPage === 'about' && <AboutPage onNavigate={handleNavigate} />}
      {currentPage === 'reviews' && <ReviewsPage onNavigate={handleNavigate} />}
      {currentPage === 'contact' && <ContactPage onNavigate={handleNavigate} />}
    </div>
  );
}
