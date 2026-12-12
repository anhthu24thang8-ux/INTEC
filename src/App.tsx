import React, { useState, useEffect, useCallback } from 'react';
import { Home, ChevronRight } from 'lucide-react';
import { PageRoute, ProductItem } from './types';
import {
  ALL_CATALOG_PRODUCTS,
  FIVE_MATERIAL_LINES,
  IVH_SETTINGS,
  MATERIAL_BY_KEY,
  MaterialLineKey,
} from './data/ivhData';
import { IvhHeader, AppViewRoute } from './components/IvhHeader';
import { IvhHomeView } from './components/IvhHomeView';
import { IvhBrandLandingView } from './components/IvhBrandLandingView';
import { IvhProductsView } from './components/IvhProductsView';
import { IvhProductDetailModal } from './components/IvhProductDetailModal';
import { IvhInteractiveOverlays } from './components/IvhInteractiveOverlays';
import { IvhFooter, IvhCookieBanner } from './components/IvhFooter';
import { IvhMobileBar } from './components/IvhMobileBar';
import { SpacesView } from './views/SpacesView';
import { ProjectsView } from './views/ProjectsView';
import { NewsView } from './views/NewsView';
import { SupportView } from './views/SupportView';
import { AboutView } from './views/AboutView';
import { SitemapWireframeModal } from './components/SitemapWireframeModal';

const STORAGE_FAV_KEY = 'ivh_favourites_v2';
const STORAGE_BAG_KEY = 'ivh_sample_bag_v2';
const STORAGE_LIMIT_KEY = 'ivh_sample_limit_v2';

function readStoredIds(key: string, fallback: string[]): string[] {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : fallback;
  } catch {
    return fallback;
  }
}

function readStoredLimit(fallback: number): number {
  try {
    const raw = window.localStorage.getItem(STORAGE_LIMIT_KEY);
    if (!raw) return fallback;
    const num = Number(raw);
    return [3, 4, 6, 8].includes(num) ? num : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [route, setRoute] = useState<AppViewRoute>('home');
  const [routeParam, setRouteParam] = useState<string | undefined>(undefined);

  // Browser-only localStorage persistence (no login required)
  const [favouriteIds, setFavouriteIds] = useState<string[]>(() =>
    readStoredIds(STORAGE_FAV_KEY, ['cs-5140'])
  );
  const [sampleBagIds, setSampleBagIds] = useState<string[]>(() =>
    readStoredIds(STORAGE_BAG_KEY, ['cs-5140'])
  );
  const [sampleLimit, setSampleLimit] = useState<number>(() =>
    readStoredLimit(IVH_SETTINGS.defaultSampleLimit)
  );
  const [compareIds, setCompareIds] = useState<string[]>(['cs-5140', 'pc-801']);

  // Interactive modals & drawers
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [isSampleBagOpen, setIsSampleBagOpen] = useState(false);
  const [isFavouritesOpen, setIsFavouritesOpen] = useState(false);
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [quoteDefaultTab, setQuoteDefaultTab] = useState<'quote' | 'sample'>('quote');
  const [quotePrefill, setQuotePrefill] = useState<string>('');
  const [visualiserModal, setVisualiserModal] = useState<'room' | 'ar' | 'showroom' | null>(null);
  const [isSitemapModalOpen, setIsSitemapModalOpen] = useState(false);

  // Non-blocking feedback toast
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_FAV_KEY, JSON.stringify(favouriteIds));
    } catch {
      // Ignore storage quota issues
    }
  }, [favouriteIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_BAG_KEY, JSON.stringify(sampleBagIds));
    } catch {
      // Ignore storage quota issues
    }
  }, [sampleBagIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_LIMIT_KEY, String(sampleLimit));
    } catch {
      // Ignore storage quota issues
    }
  }, [sampleLimit]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const trackEvent = useCallback((eventType: 'quote' | 'sample' | 'call' | 'zalo') => {
    try {
      const win = window as unknown as { dataLayer?: Array<Record<string, unknown>> };
      if (Array.isArray(win.dataLayer)) {
        win.dataLayer.push({
          event: `ivh_${eventType}_conversion`,
          timestamp: new Date().toISOString(),
        });
      }
    } catch {
      // Ignore analytics layer errors
    }
  }, []);

  const handleNavigate = (nextRoute: AppViewRoute, param?: string) => {
    setRoute(nextRoute);
    setRouteParam(param);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Bridge for subviews using PageRoute
  const handleSubViewNavigate = (legacyPage: PageRoute, param?: string) => {
    handleNavigate(legacyPage, param);
  };

  const handleOpenQuote = (prefCode?: string) => {
    setQuotePrefill(prefCode || '');
    setQuoteDefaultTab('quote');
    setIsQuoteModalOpen(true);
  };

  const handleOpenShowroomBooking = (prefCode?: string) => {
    setQuotePrefill(prefCode || '');
    setQuoteDefaultTab('sample');
    setIsQuoteModalOpen(true);
  };

  const toggleFavourite = (id: string) => {
    setFavouriteIds((prev) => {
      const exists = prev.includes(id);
      setToastMessage(
        exists ? 'Đã bỏ khỏi danh sách yêu thích.' : 'Đã lưu mẫu vào danh sách yêu thích trên trình duyệt.'
      );
      return exists ? prev.filter((item) => item !== id) : [...prev, id];
    });
  };

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 3) {
        setToastMessage('Chỉ so sánh tối đa 3 mẫu cùng lúc. Vui lòng bỏ bớt 1 mẫu.');
        return prev;
      }
      setToastMessage('Đã thêm vào khung so sánh.');
      return [...prev, id];
    });
  };

  const addSample = (id: string) => {
    setSampleBagIds((prev) => {
      if (prev.includes(id)) {
        setIsSampleBagOpen(true);
        return prev;
      }
      if (prev.length >= sampleLimit) {
        setToastMessage(`Giỏ mẫu đang giới hạn ${sampleLimit} mẫu. Có thể thay đổi số lượng trong ngăn giỏ mẫu.`);
        setIsSampleBagOpen(true);
        return prev;
      }
      const item = ALL_CATALOG_PRODUCTS.find((p) => p.id === id);
      setToastMessage(`Đã thêm ${item ? item.code : 'mẫu'} vào giỏ mẫu.`);
      return [...prev, id];
    });
  };

  const removeSample = (id: string) => {
    setSampleBagIds((prev) => prev.filter((item) => item !== id));
  };

  const handleSampleLimitChange = (newLimit: number) => {
    setSampleLimit(newLimit);
    setSampleBagIds((prev) => prev.slice(0, newLimit));
  };

  const lineRouteToKey: Partial<Record<AppViewRoute, MaterialLineKey>> = {
    'line-quartz': 'quartz',
    'line-porcelain': 'porcelain',
    'line-lioli': 'lioli',
    'line-slate-lite': 'slate-lite',
    'line-egger': 'egger',
  };

  const activeLineKey = lineRouteToKey[route];

  // Breadcrumb generation for sub-pages
  const getBreadcrumbMeta = (): { crumbs: Array<{ label: string; route?: AppViewRoute; param?: string }>; slug: string } => {
    if (activeLineKey) {
      const line = MATERIAL_BY_KEY[activeLineKey];
      return {
        crumbs: [
          { label: 'Sản phẩm', route: 'products', param: 'all' },
          { label: line.displayName },
        ],
        slug: `/san-pham/${line.key}`,
      };
    }

    switch (route) {
      case 'products': {
        const activeLine = FIVE_MATERIAL_LINES.find((l) => l.category === routeParam);
        return {
          crumbs: activeLine
            ? [{ label: 'Sản phẩm', route: 'products', param: 'all' }, { label: activeLine.displayName }]
            : [{ label: 'Bảng màu & Catalog 5 dòng vật liệu' }],
          slug: activeLine ? `/san-pham/${activeLine.key}` : '/san-pham',
        };
      }
      case 'spaces':
        return {
          crumbs: [{ label: 'Không gian ứng dụng' }],
          slug: routeParam ? `/khong-gian/${routeParam}` : '/khong-gian',
        };
      case 'projects':
        return { crumbs: [{ label: 'Dự án & Công trình thực tế' }], slug: '/du-an' };
      case 'news':
        return {
          crumbs: routeParam && routeParam !== 'all'
            ? [{ label: 'Tin tức', route: 'news', param: 'all' }, { label: routeParam }]
            : [{ label: 'Tin tức & Kinh nghiệm thi công' }],
          slug: '/tin-tuc',
        };
      case 'support':
        return { crumbs: [{ label: 'Hỗ trợ kỹ thuật & Báo giá' }], slug: '/ho-tro' };
      case 'about':
        return { crumbs: [{ label: 'Về INTEC VIETNAM HOLDINGS' }], slug: '/ve-intec' };
      default:
        return { crumbs: [], slug: '/' };
    }
  };

  const breadcrumbMeta = route !== 'home' ? getBreadcrumbMeta() : null;

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#1E1E1E] font-sans-clean antialiased selection:bg-[#1F4D3A] selection:text-white">
      {/* Header */}
      <IvhHeader
        currentRoute={route}
        onNavigate={handleNavigate}
        onOpenQuote={handleOpenQuote}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenFavourites={() => setIsFavouritesOpen(true)}
        onOpenSampleBag={() => setIsSampleBagOpen(true)}
        onTrackCall={() => trackEvent('call')}
        favouritesCount={favouriteIds.length}
        sampleBagCount={sampleBagIds.length}
      />

      {/* Status Toast */}
      {toastMessage && (
        <div
          role="status"
          className="fixed top-24 right-4 z-50 bg-[#1E1E1E] text-[#FAF8F5] px-4 py-2.5 text-xs tracking-wide shadow-xl border border-white/15"
        >
          {toastMessage}
        </div>
      )}

      {/* Subpage Breadcrumb */}
      {breadcrumbMeta && (
        <nav
          aria-label="Đường dẫn trang"
          className="bg-white border-b border-[#E5E0D8]"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
            <ol className="flex items-center flex-wrap gap-1.5 text-xs text-[#6B6660]">
              <li>
                <button
                  type="button"
                  onClick={() => handleNavigate('home')}
                  className="flex items-center gap-1 hover:text-[#1F4D3A] cursor-pointer"
                >
                  <Home className="w-3.5 h-3.5" />
                  <span>Trang chủ</span>
                </button>
              </li>
              {breadcrumbMeta.crumbs.map((c, idx) => (
                <li key={idx} className="flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-[#C2BAB0]" />
                  {c.route ? (
                    <button
                      type="button"
                      onClick={() => handleNavigate(c.route!, c.param)}
                      className="hover:text-[#1F4D3A] cursor-pointer"
                    >
                      {c.label}
                    </button>
                  ) : (
                    <span className="font-medium text-[#1E1E1E]" aria-current="page">
                      {c.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
            <span className="hidden sm:inline text-[11px] font-mono text-[#8A8580]">
              {breadcrumbMeta.slug}
            </span>
          </div>
        </nav>
      )}

      {/* Main Content */}
      <main className="flex-1">
        {route === 'home' && (
          <IvhHomeView
            onNavigate={handleNavigate}
            onSelectProduct={(p) => setSelectedProduct(p)}
            onOpenQuote={handleOpenQuote}
            onOpenSampleBag={() => setIsSampleBagOpen(true)}
            onAddSample={addSample}
            onToggleCompare={toggleCompare}
            onToggleFavourite={toggleFavourite}
            onOpenVisualiserModal={(mode) => setVisualiserModal(mode)}
            favouriteIds={favouriteIds}
            compareIds={compareIds}
            sampleBagIds={sampleBagIds}
          />
        )}

        {activeLineKey && (
          <IvhBrandLandingView
            lineKey={activeLineKey}
            onNavigate={handleNavigate}
            onSelectProduct={(p) => setSelectedProduct(p)}
            onAddSample={addSample}
            onToggleCompare={toggleCompare}
            onToggleFavourite={toggleFavourite}
            onOpenQuote={handleOpenQuote}
            favouriteIds={favouriteIds}
            compareIds={compareIds}
            sampleBagIds={sampleBagIds}
          />
        )}

        {route === 'products' && (
          <IvhProductsView
            initialMaterial={routeParam || 'all'}
            onSelectProduct={(p) => setSelectedProduct(p)}
            onAddSample={addSample}
            onToggleCompare={toggleCompare}
            onToggleFavourite={toggleFavourite}
            favouriteIds={favouriteIds}
            compareIds={compareIds}
            sampleBagIds={sampleBagIds}
          />
        )}

        {route === 'spaces' && (
          <SpacesView
            initialSpaceSlug={routeParam || 'mat-ban-bep'}
            onNavigate={handleSubViewNavigate}
            onSelectProduct={(p) => setSelectedProduct(p)}
            onOpenQuoteModal={handleOpenQuote}
          />
        )}

        {route === 'projects' && (
          <ProjectsView
            onSelectProduct={(p) => setSelectedProduct(p)}
            onRequestQuote={handleOpenQuote}
          />
        )}

        {route === 'news' && (
          <NewsView
            initialArticleId={routeParam}
            onRequestQuote={handleOpenQuote}
          />
        )}

        {route === 'support' && (
          <SupportView
            initialSubTab={routeParam || 'quote'}
            onOpenQuoteModal={handleOpenQuote}
          />
        )}

        {route === 'about' && (
          <AboutView
            initialSubTab={routeParam || 'overview'}
            onOpenQuoteModal={() => handleOpenQuote()}
            onOpenSitemapModal={() => setIsSitemapModalOpen(true)}
          />
        )}
      </main>

      {/* Footer */}
      <IvhFooter
        onNavigate={handleNavigate}
        onOpenQuote={() => handleOpenQuote()}
        onOpenSitemap={() => setIsSitemapModalOpen(true)}
        onTrackCall={() => trackEvent('call')}
      />

      {/* Sticky Mobile Action Bar */}
      <IvhMobileBar
        sampleCount={sampleBagIds.length}
        onOpenQuote={() => handleOpenQuote()}
        onOpenSampleBag={() => setIsSampleBagOpen(true)}
        onTrackCall={() => trackEvent('call')}
        onTrackZalo={() => trackEvent('zalo')}
      />

      {/* Cookie Preferences */}
      <IvhCookieBanner />

      {/* Product Detail Modal */}
      <IvhProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onRequestQuote={(code) => {
          setSelectedProduct(null);
          handleOpenQuote(code);
        }}
        onRequestShowroomBooking={(code) => {
          setSelectedProduct(null);
          handleOpenShowroomBooking(code);
        }}
        onAddSample={addSample}
        onToggleCompare={toggleCompare}
        onSelectSimilar={(sim) => setSelectedProduct(sim)}
        sampleBagIds={sampleBagIds}
        compareIds={compareIds}
      />

      {/* Interactive Search, Compare Bar/Modal, Sample Bag, Favourites, Visualiser/AR & Quote Form */}
      <IvhInteractiveOverlays
        isSearchOpen={isSearchOpen}
        onCloseSearch={() => setIsSearchOpen(false)}
        isCompareOpen={isCompareOpen}
        onOpenCompare={() => setIsCompareOpen(true)}
        onCloseCompare={() => setIsCompareOpen(false)}
        isSampleBagOpen={isSampleBagOpen}
        onCloseSampleBag={() => setIsSampleBagOpen(false)}
        isFavouritesOpen={isFavouritesOpen}
        onCloseFavourites={() => setIsFavouritesOpen(false)}
        isQuoteModalOpen={isQuoteModalOpen}
        onCloseQuoteModal={() => setIsQuoteModalOpen(false)}
        quoteDefaultTab={quoteDefaultTab}
        quotePrefill={quotePrefill}
        visualiserModal={visualiserModal}
        onCloseVisualiserModal={() => setVisualiserModal(null)}
        compareIds={compareIds}
        sampleBagIds={sampleBagIds}
        sampleLimit={sampleLimit}
        onSampleLimitChange={handleSampleLimitChange}
        favouriteIds={favouriteIds}
        onToggleCompare={toggleCompare}
        onClearCompare={() => setCompareIds([])}
        onAddSample={addSample}
        onRemoveSample={removeSample}
        onClearSamples={() => setSampleBagIds([])}
        onToggleFavourite={toggleFavourite}
        onSelectProduct={(p) => setSelectedProduct(p)}
        onNavigate={handleNavigate}
        onTrackEvent={(eventType) => trackEvent(eventType)}
      />

      {/* Sitemap, 301 Redirects, Wireframes & XML Sitemap Modal */}
      <SitemapWireframeModal
        isOpen={isSitemapModalOpen}
        onClose={() => setIsSitemapModalOpen(false)}
      />
    </div>
  );
}
