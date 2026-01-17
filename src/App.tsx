import { useState } from 'react';
import { HomePage } from './components/HomePage';
import { PrintingShopPage } from './components/PrintingShopPage';
import { TeflonFoilsPage } from './components/TeflonFoilsPage';
import { DetailPage } from './components/DetailPage';

export type PageType = 'home' | 'printing' | 'teflon' | 'detail';

export interface PageState {
  type: PageType;
  category?: string;
  subcategory?: string;
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageState>({ type: 'home' });

  const navigateToPage = (page: PageState) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateHome = () => {
    setCurrentPage({ type: 'home' });
  };

  return (
    <div className="min-h-screen">
      {currentPage.type === 'home' && (
        <HomePage onNavigate={navigateToPage} />
      )}
      {currentPage.type === 'printing' && (
        <PrintingShopPage onNavigate={navigateToPage} onNavigateHome={navigateHome} />
      )}
      {currentPage.type === 'teflon' && (
        <TeflonFoilsPage onNavigate={navigateToPage} onNavigateHome={navigateHome} />
      )}
      {currentPage.type === 'detail' && (
        <DetailPage 
          category={currentPage.category!}
          subcategory={currentPage.subcategory!}
          onNavigateHome={navigateHome}
          onBack={() => setCurrentPage({ 
            type: currentPage.category === 'teflon' ? 'teflon' : 'printing' 
          })}
        />
      )}
    </div>
  );
}
