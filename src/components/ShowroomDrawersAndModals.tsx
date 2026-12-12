import React, { useState, useMemo } from 'react';
import {
  X,
  Search,
  Trash2,
  SlidersHorizontal,
  Heart,
  ShoppingBag,
  ArrowRight,
  MapPin,
  Phone,
  Clock,
  CheckCircle2,
  FileDown,
  Compass,
  Briefcase,
  UserCheck,
} from 'lucide-react';
import {
  BRAND_LINES,
  BrandLineId,
  GALLERY_PROJECTS,
  LanguageCode,
  SEARCH_ARTICLES,
  SHOWROOM_CONTACT,
  SURFACE_SWATCHES,
  SurfaceSwatch,
} from '../data/showroomData';
import { ShowroomRoute } from './ShowroomHeader';

interface ShowroomDrawersAndModalsProps {
  language: LanguageCode;
  isSearchOpen: boolean;
  onCloseSearch: () => void;
  isCompareOpen: boolean;
  onOpenCompare: () => void;
  onCloseCompare: () => void;
  isSampleCartOpen: boolean;
  onCloseSampleCart: () => void;
  isFavouritesOpen: boolean;
  onCloseFavourites: () => void;
  inspectedSwatch: SurfaceSwatch | null;
  onInspectSwatch: (swatch: SurfaceSwatch | null) => void;
  activeUtilityModal: {
    type: 'ar' | 'where-to-buy' | 'brochures' | 'trade';
    param?: string;
  } | null;
  onCloseUtilityModal: () => void;
  compareIds: string[];
  sampleCartIds: string[];
  favouriteIds: string[];
  signedInEmail: string | null;
  onSignIn: (email: string) => void;
  onSignOut: () => void;
  onToggleCompare: (id: string) => void;
  onClearCompare: () => void;
  onAddSample: (id: string) => void;
  onRemoveSample: (id: string) => void;
  onClearSamples: () => void;
  onToggleFavourite: (id: string) => void;
  onNavigate: (route: ShowroomRoute, param?: string) => void;
  onScrollToConsult: () => void;
}

export const ShowroomDrawersAndModals: React.FC<ShowroomDrawersAndModalsProps> = ({
  language,
  isSearchOpen,
  onCloseSearch,
  isCompareOpen,
  onOpenCompare,
  onCloseCompare,
  isSampleCartOpen,
  onCloseSampleCart,
  isFavouritesOpen,
  onCloseFavourites,
  inspectedSwatch,
  onInspectSwatch,
  activeUtilityModal,
  onCloseUtilityModal,
  compareIds,
  sampleCartIds,
  favouriteIds,
  signedInEmail,
  onSignIn,
  onSignOut,
  onToggleCompare,
  onClearCompare,
  onAddSample,
  onRemoveSample,
  onClearSamples,
  onToggleFavourite,
  onNavigate,
  onScrollToConsult,
}) => {
  // Search state
  const [searchTab, setSearchTab] = useState<'colours' | 'gallery' | 'articles'>('colours');
  const [searchLineFilter, setSearchLineFilter] = useState<'all' | BrandLineId>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Sample Checkout state
  const [sampleRecipient, setSampleRecipient] = useState('');
  const [samplePhone, setSamplePhone] = useState('');
  const [sampleAddress, setSampleAddress] = useState('');
  const [sampleOrderDone, setSampleOrderDone] = useState(false);

  // Sign-in form inside Favourites drawer
  const [emailInput, setEmailInput] = useState('');

  // Swatch Detail modal view toggle (swatch vs room)
  const [detailPhotoMode, setDetailPhotoMode] = useState<'swatch' | 'room'>('swatch');

  // Brochure download feedback
  const [downloadedLine, setDownloadedLine] = useState<string | null>(null);

  const searchResultsColours = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SURFACE_SWATCHES.filter((s) => {
      if (searchLineFilter !== 'all' && s.line !== searchLineFilter) return false;
      if (!q) return true;
      return (
        s.code.toLowerCase().includes(q) ||
        s.name.toLowerCase().includes(q) ||
        s.finish.toLowerCase().includes(q) ||
        s.pattern.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, searchLineFilter]);

  const searchResultsGallery = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return GALLERY_PROJECTS.filter((g) => {
      if (searchLineFilter !== 'all' && g.line !== searchLineFilter) return false;
      if (!q) return true;
      return (
        g.title[language].toLowerCase().includes(q) ||
        g.room.toLowerCase().includes(q) ||
        g.swatchCode.toLowerCase().includes(q) ||
        g.location.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, searchLineFilter, language]);

  const searchResultsArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SEARCH_ARTICLES.filter((a) => {
      if (searchLineFilter !== 'all' && a.line !== 'all' && a.line !== searchLineFilter) return false;
      if (!q) return true;
      return (
        a.title[language].toLowerCase().includes(q) ||
        a.excerpt[language].toLowerCase().includes(q) ||
        a.category[language].toLowerCase().includes(q)
      );
    });
  }, [searchQuery, searchLineFilter, language]);

  const compareSwatches = SURFACE_SWATCHES.filter((s) => compareIds.includes(s.id));
  const sampleSwatches = SURFACE_SWATCHES.filter((s) => sampleCartIds.includes(s.id));
  const favouriteSwatches = SURFACE_SWATCHES.filter((s) => favouriteIds.includes(s.id));

  const handleSampleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sampleRecipient.trim() || !samplePhone.trim()) return;
    setSampleOrderDone(true);
    onClearSamples();
  };

  return (
    <>
      {/* 1. Floating Bottom Compare Bar (when compareIds.length > 0) */}
      {compareIds.length > 0 && !isCompareOpen && (
        <div className="fixed bottom-16 lg:bottom-5 left-1/2 -translate-x-1/2 z-30 w-[calc(100%-2rem)] max-w-2xl bg-[#1E1E1E] text-[#FAF8F5] border border-white/15 shadow-2xl px-4 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 overflow-x-auto">
            <SlidersHorizontal className="w-4 h-4 text-[#B8A99A] shrink-0" />
            <span className="text-[11px] uppercase tracking-[0.16em] shrink-0 tabular-nums">
              {language === 'EN' ? 'Compare' : 'So sánh'} ({compareIds.length}/3):
            </span>
            <div className="flex items-center gap-2">
              {compareSwatches.map((sw) => (
                <span
                  key={sw.id}
                  className="inline-flex items-center gap-1.5 px-2 py-1 bg-white/10 text-[11px] shrink-0"
                >
                  <span
                    className="w-2 h-2"
                    style={{ backgroundColor: BRAND_LINES[sw.line].accentColor }}
                  />
                  <span>{sw.code}</span>
                  <button
                    type="button"
                    onClick={() => onToggleCompare(sw.id)}
                    aria-label={`Remove ${sw.name} from compare`}
                    className="hover:text-[#B8A99A] cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onClearCompare}
              className="text-[10px] uppercase tracking-[0.16em] text-[#A8A29C] hover:text-white px-2 py-1.5 cursor-pointer"
            >
              {language === 'EN' ? 'Clear' : 'Xóa'}
            </button>
            <button
              type="button"
              onClick={onOpenCompare}
              className="px-4 py-2 bg-[#FAF8F5] text-[#1E1E1E] text-[10px] uppercase tracking-[0.18em] font-medium hover:bg-white cursor-pointer"
            >
              {language === 'EN' ? 'View Matrix' : 'Đối chiếu'}
            </button>
          </div>
        </div>
      )}

      {/* 2. Search Overlay (Tabs: Colours / Gallery / Articles + Line Filter) */}
      {isSearchOpen && (
        <div className="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm flex items-start justify-center pt-10 sm:pt-16 px-4">
          <div className="bg-[#FAF8F5] w-full max-w-4xl border border-[#1E1E1E] shadow-2xl max-h-[85vh] flex flex-col">
            <div className="p-5 sm:p-6 border-b border-[#DED8CE] space-y-4">
              <div className="flex items-center gap-3">
                <Search className="w-5 h-5 text-[#8A8580]" />
                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={
                    language === 'EN'
                      ? 'Search by colour code (e.g. 5140), stone name, finish, room...'
                      : 'Tìm theo mã màu (VD: 5140), tên đá, hiệu ứng bề mặt...'
                  }
                  className="flex-1 bg-transparent text-base sm:text-lg text-[#1E1E1E] outline-none placeholder:text-[#9D9790]"
                />
                <button
                  type="button"
                  onClick={onCloseSearch}
                  className="p-2 hover:bg-[#EFECE6] cursor-pointer"
                  aria-label="Close search"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Tabs + Line Filter */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                <div className="flex gap-2">
                  {(
                    [
                      { id: 'colours', label: language === 'EN' ? `Colours (${searchResultsColours.length})` : `Bảng màu (${searchResultsColours.length})` },
                      { id: 'gallery', label: language === 'EN' ? `Gallery (${searchResultsGallery.length})` : `Không gian (${searchResultsGallery.length})` },
                      { id: 'articles', label: language === 'EN' ? `Articles (${searchResultsArticles.length})` : `Bài viết (${searchResultsArticles.length})` },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setSearchTab(tab.id)}
                      className={`px-3.5 py-2 text-[11px] uppercase tracking-[0.16em] border cursor-pointer ${
                        searchTab === tab.id
                          ? 'bg-[#1E1E1E] text-[#FAF8F5] border-[#1E1E1E]'
                          : 'bg-white text-[#4C4742] border-[#DED8CE]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-1.5">
                  {(['all', 'quartz', 'porcelain', 'lioli'] as const).map((lineKey) => (
                    <button
                      key={lineKey}
                      type="button"
                      onClick={() => setSearchLineFilter(lineKey)}
                      className={`px-2.5 py-1.5 text-[10px] uppercase tracking-[0.15em] border cursor-pointer ${
                        searchLineFilter === lineKey
                          ? 'bg-[#8C6B4F] text-white border-[#8C6B4F]'
                          : 'bg-white text-[#5E5954] border-[#DED8CE]'
                      }`}
                    >
                      {lineKey === 'all' ? (language === 'EN' ? 'All Lines' : 'Tất cả') : BRAND_LINES[lineKey].shortLabel}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Search Results Body */}
            <div className="p-5 sm:p-6 overflow-y-auto flex-1 space-y-3">
              {searchTab === 'colours' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {searchResultsColours.map((sw) => {
                    const brand = BRAND_LINES[sw.line];
                    return (
                      <button
                        key={sw.id}
                        type="button"
                        onClick={() => {
                          onCloseSearch();
                          onInspectSwatch(sw);
                        }}
                        className="flex items-center gap-4 p-3 bg-white border border-[#E5E0D8] hover:border-[#1E1E1E] text-left cursor-pointer"
                      >
                        <img
                          src={sw.imageSwatch}
                          alt={sw.name}
                          referrerPolicy="no-referrer"
                          className="w-16 h-16 object-cover shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.16em]">
                            <span className="w-2 h-2" style={{ backgroundColor: brand.accentColor }} />
                            <span>{brand.name}</span>
                          </div>
                          <div className="font-display-arch text-base text-[#1E1E1E] mt-0.5 truncate">
                            {sw.code} {sw.name}
                          </div>
                          <div className="text-xs text-[#7A756F]">
                            {sw.finish} · {sw.slabSize}
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#8A8580]" />
                      </button>
                    );
                  })}
                </div>
              )}

              {searchTab === 'gallery' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {searchResultsGallery.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        onCloseSearch();
                        onNavigate('home');
                        setTimeout(() => {
                          document.getElementById('inspiration-gallery')?.scrollIntoView({ behavior: 'smooth' });
                        }, 100);
                      }}
                      className="flex items-center gap-4 p-3 bg-white border border-[#E5E0D8] hover:border-[#1E1E1E] text-left cursor-pointer"
                    >
                      <img
                        src={item.image}
                        alt={item.title[language]}
                        referrerPolicy="no-referrer"
                        className="w-20 h-16 object-cover shrink-0"
                      />
                      <div>
                        <div className="text-[10px] uppercase tracking-[0.16em] text-[#8A8580]">
                          {BRAND_LINES[item.line].shortLabel} · {item.room}
                        </div>
                        <div className="text-sm font-medium text-[#1E1E1E] mt-0.5">{item.title[language]}</div>
                        <div className="text-xs text-[#6B6661]">{item.swatchCode}</div>
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {searchTab === 'articles' && (
                <div className="space-y-3">
                  {searchResultsArticles.map((art) => (
                    <button
                      key={art.id}
                      type="button"
                      onClick={() => {
                        onCloseSearch();
                        onNavigate('news');
                      }}
                      className="w-full flex items-center gap-4 p-3 bg-white border border-[#E5E0D8] hover:border-[#1E1E1E] text-left cursor-pointer"
                    >
                      <img
                        src={art.image}
                        alt={art.title[language]}
                        referrerPolicy="no-referrer"
                        className="w-20 h-16 object-cover shrink-0"
                      />
                      <div className="flex-1">
                        <div className="text-[10px] uppercase tracking-[0.16em] text-[#8A8580]">
                          {art.category[language]} · {art.readTime}
                        </div>
                        <div className="text-sm font-medium text-[#1E1E1E] mt-0.5">{art.title[language]}</div>
                        <p className="text-xs text-[#6B6661] mt-1 line-clamp-1">{art.excerpt[language]}</p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 3. Side-by-Side Swatch Compare Modal */}
      {isCompareOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-[#FAF8F5] w-full max-w-5xl border border-[#1E1E1E] max-h-[90vh] flex flex-col">
            <div className="p-6 border-b border-[#DED8CE] flex items-center justify-between">
              <div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-[#8A8580]">
                  {language === 'EN' ? 'Side-by-Side Swatch Comparison' : 'Đối Chiếu Trực Tiếp Mã Đá'}
                </div>
                <h2 className="font-display-arch text-2xl font-light mt-0.5">
                  {language === 'EN' ? 'Compare Surfaces' : 'So Sánh Vật Liệu'} ({compareSwatches.length}/3)
                </h2>
              </div>
              <button type="button" onClick={onCloseCompare} className="p-2 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-auto flex-1">
              {compareSwatches.length === 0 ? (
                <p className="text-sm text-[#5E5954] py-8 text-center">
                  {language === 'EN'
                    ? 'Select up to 3 swatches from the catalogue to compare dimensions, finishes, and applications.'
                    : 'Chọn tối đa 3 mã màu từ bảng màu để đối chiếu kích thước, bề mặt và ứng dụng.'}
                </p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {compareSwatches.map((sw) => {
                    const brand = BRAND_LINES[sw.line];
                    return (
                      <div key={sw.id} className="bg-white border border-[#DED8CE] flex flex-col justify-between">
                        <div>
                          <div className="aspect-[4/3] relative overflow-hidden">
                            <img
                              src={sw.imageSwatch}
                              alt={sw.name}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover"
                            />
                            <span
                              className="absolute top-3 left-3 px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-white"
                              style={{ backgroundColor: brand.accentColor }}
                            >
                              {brand.shortLabel}
                            </span>
                            <button
                              type="button"
                              onClick={() => onToggleCompare(sw.id)}
                              className="absolute top-3 right-3 w-7 h-7 bg-white/90 flex items-center justify-center cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <div className="p-5 space-y-3 text-xs">
                            <div>
                              <div className="text-[#8A8580] uppercase tracking-wider">{sw.code}</div>
                              <div className="font-display-arch text-lg text-[#1E1E1E]">{sw.name}</div>
                            </div>
                            <div className="border-t border-[#F0ECE4] pt-2.5 flex justify-between">
                              <span className="text-[#7A756F]">{language === 'EN' ? 'Line' : 'Dòng'}</span>
                              <span className="font-medium">{brand.name}</span>
                            </div>
                            <div className="border-t border-[#F0ECE4] pt-2.5 flex justify-between">
                              <span className="text-[#7A756F]">{language === 'EN' ? 'Finish' : 'Bề mặt'}</span>
                              <span className="font-medium">{sw.finish}</span>
                            </div>
                            <div className="border-t border-[#F0ECE4] pt-2.5 flex justify-between">
                              <span className="text-[#7A756F]">{language === 'EN' ? 'Slab Size' : 'Khổ tấm'}</span>
                              <span className="font-medium tabular-nums">{sw.slabSize}</span>
                            </div>
                            <div className="border-t border-[#F0ECE4] pt-2.5 flex justify-between">
                              <span className="text-[#7A756F]">{language === 'EN' ? 'Thickness' : 'Độ dày'}</span>
                              <span className="font-medium tabular-nums">{sw.thickness}</span>
                            </div>
                            <div className="border-t border-[#F0ECE4] pt-2.5">
                              <span className="text-[#7A756F] block mb-1">
                                {language === 'EN' ? 'Applications' : 'Ứng dụng'}
                              </span>
                              <span className="font-medium">{sw.applications.join(' · ')}</span>
                            </div>
                          </div>
                        </div>
                        <div className="p-5 pt-0">
                          <button
                            type="button"
                            onClick={() => onAddSample(sw.id)}
                            className="w-full py-2.5 bg-[#1E1E1E] text-[#FAF8F5] text-[10px] uppercase tracking-[0.18em] cursor-pointer"
                          >
                            {language === 'EN' ? 'Add to Sample Bag' : 'Thêm vào hộp mẫu'}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 4. Sample Cart Side Drawer (Configurable limit = 4) */}
      {isSampleCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="fixed inset-0 bg-black/45" onClick={onCloseSampleCart} />
          <div className="relative w-full max-w-md bg-[#FAF8F5] h-full shadow-2xl border-l border-[#DED8CE] flex flex-col justify-between overflow-y-auto">
            <div className="p-6 space-y-6">
              <div className="flex items-center justify-between border-b border-[#DED8CE] pb-4">
                <div className="flex items-center gap-2.5">
                  <ShoppingBag className="w-5 h-5" />
                  <div>
                    <h2 className="font-display-arch text-xl font-normal">
                      {language === 'EN' ? 'Sample Order Box' : 'Hộp Mẫu Thực Tế'}
                    </h2>
                    <p className="text-[11px] text-[#7A756F]">
                      {language === 'EN'
                        ? `Up to ${SHOWROOM_CONTACT.maxSamplesPerOrder} tactile samples per order`
                        : `Tối đa ${SHOWROOM_CONTACT.maxSamplesPerOrder} mẫu đá mỗi đơn`}
                    </p>
                  </div>
                </div>
                <button type="button" onClick={onCloseSampleCart} className="p-1.5 cursor-pointer">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {sampleOrderDone ? (
                <div className="bg-white border border-[#1E1E1E] p-6 text-center space-y-3">
                  <CheckCircle2 className="w-9 h-9 text-[#8C6B4F] mx-auto" />
                  <h3 className="font-display-arch text-lg">
                    {language === 'EN' ? 'Sample Box Confirmed' : 'Đã xác nhận đơn gửi mẫu'}
                  </h3>
                  <p className="text-xs text-[#5E5954] leading-relaxed">
                    {language === 'EN'
                      ? `Thank you, ${sampleRecipient}. Our District 7 showroom team will dispatch your curated sample box shortly.`
                      : `Cảm ơn ${sampleRecipient}. Đội ngũ Showroom Quận 7 sẽ đóng gói và chuyển mẫu đến địa chỉ của bạn.`}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSampleOrderDone(false);
                      onCloseSampleCart();
                    }}
                    className="px-5 py-2 bg-[#1E1E1E] text-white text-[10px] uppercase tracking-[0.18em] cursor-pointer"
                  >
                    {language === 'EN' ? 'Done' : 'Đóng'}
                  </button>
                </div>
              ) : sampleSwatches.length === 0 ? (
                <div className="py-10 text-center space-y-4">
                  <p className="text-sm text-[#5E5954]">
                    {language === 'EN'
                      ? 'Your sample box is currently empty. Select swatches from Quartz, Porcelain, or Lioli.'
                      : 'Hộp mẫu hiện đang trống. Hãy chọn tối đa 4 mã đá từ bảng màu.'}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onCloseSampleCart();
                      onNavigate('catalogue', 'all');
                    }}
                    className="px-6 py-3 bg-[#1E1E1E] text-[#FAF8F5] text-xs uppercase tracking-[0.18em] cursor-pointer"
                  >
                    {language === 'EN' ? 'Browse Catalogue' : 'Mở bảng màu'}
                  </button>
                </div>
              ) : (
                <>
                  <div className="space-y-3">
                    {sampleSwatches.map((sw) => {
                      const brand = BRAND_LINES[sw.line];
                      return (
                        <div
                          key={sw.id}
                          className="flex items-center gap-3 p-3 bg-white border border-[#DED8CE]"
                        >
                          <img
                            src={sw.imageSwatch}
                            alt={sw.name}
                            referrerPolicy="no-referrer"
                            className="w-14 h-14 object-cover shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-1.5 text-[9px] uppercase tracking-[0.18em] text-[#8A8580]">
                              <span className="w-2 h-2" style={{ backgroundColor: brand.accentColor }} />
                              <span>{brand.shortLabel}</span>
                            </div>
                            <div className="text-sm font-medium text-[#1E1E1E] truncate">
                              {sw.code} {sw.name}
                            </div>
                            <div className="text-[11px] text-[#7A756F]">{sw.finish}</div>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveSample(sw.id)}
                            className="p-2 text-[#8A8580] hover:text-[#1E1E1E] cursor-pointer"
                            aria-label={`Remove ${sw.name}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      );
                    })}
                  </div>

                  {/* Shipping / Dispatch Request */}
                  <form onSubmit={handleSampleCheckout} className="space-y-3 pt-4 border-t border-[#DED8CE]">
                    <div className="text-[11px] uppercase tracking-[0.18em] text-[#8A8580]">
                      {language === 'EN' ? 'Delivery Details' : 'Thông tin nhận mẫu'}
                    </div>
                    <input
                      type="text"
                      required
                      value={sampleRecipient}
                      onChange={(e) => setSampleRecipient(e.target.value)}
                      placeholder={language === 'EN' ? 'Recipient / Studio Name *' : 'Họ tên / Tên Studio *'}
                      className="w-full px-3.5 py-2.5 border border-[#DED8CE] bg-white text-xs"
                    />
                    <input
                      type="tel"
                      required
                      value={samplePhone}
                      onChange={(e) => setSamplePhone(e.target.value)}
                      placeholder={language === 'EN' ? 'Phone / Zalo *' : 'Số điện thoại *'}
                      className="w-full px-3.5 py-2.5 border border-[#DED8CE] bg-white text-xs"
                    />
                    <input
                      type="text"
                      required
                      value={sampleAddress}
                      onChange={(e) => setSampleAddress(e.target.value)}
                      placeholder={language === 'EN' ? 'Delivery Address *' : 'Địa chỉ nhận mẫu *'}
                      className="w-full px-3.5 py-2.5 border border-[#DED8CE] bg-white text-xs"
                    />
                    <button
                      type="submit"
                      className="w-full py-3.5 bg-[#1E1E1E] text-[#FAF8F5] text-xs uppercase tracking-[0.2em] cursor-pointer"
                    >
                      {language === 'EN'
                        ? `Request ${sampleSwatches.length} Sample${sampleSwatches.length > 1 ? 's' : ''}`
                        : `Gửi yêu cầu ${sampleSwatches.length} mẫu`}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 5. Favourites Drawer (with Sign-In prompt) */}
      {isFavouritesOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="fixed inset-0 bg-black/45" onClick={onCloseFavourites} />
          <div className="relative w-full max-w-md bg-[#FAF8F5] h-full shadow-2xl border-l border-[#DED8CE] p-6 overflow-y-auto space-y-6">
            <div className="flex items-center justify-between border-b border-[#DED8CE] pb-4">
              <div className="flex items-center gap-2.5">
                <Heart className="w-5 h-5 text-[#8C6B4F]" />
                <h2 className="font-display-arch text-xl font-normal">
                  {language === 'EN' ? 'Saved Surfaces' : 'Bộ Sưu Tập Đã Lưu'} ({favouriteSwatches.length})
                </h2>
              </div>
              <button type="button" onClick={onCloseFavourites} className="p-1.5 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Sign-in / Sync Account Box */}
            <div className="bg-white border border-[#DED8CE] p-4 space-y-2.5">
              {signedInEmail ? (
                <div className="flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 text-[#1E1E1E]">
                    <UserCheck className="w-4 h-4 text-[#8C6B4F]" />
                    <span className="truncate font-medium">{signedInEmail}</span>
                  </div>
                  <button
                    type="button"
                    onClick={onSignOut}
                    className="text-[10px] uppercase tracking-[0.16em] underline cursor-pointer"
                  >
                    {language === 'EN' ? 'Sign out' : 'Đăng xuất'}
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (emailInput.trim()) onSignIn(emailInput.trim());
                  }}
                  className="space-y-2"
                >
                  <p className="text-xs text-[#5E5954]">
                    {language === 'EN'
                      ? 'Sign in with your studio or personal email to keep your moodboard synced.'
                      : 'Đăng nhập nhanh bằng email để lưu bảng phối màu cho dự án của bạn.'}
                  </p>
                  <div className="flex gap-2">
                    <input
                      type="email"
                      required
                      value={emailInput}
                      onChange={(e) => setEmailInput(e.target.value)}
                      placeholder="architect@studio.vn"
                      className="flex-1 px-3 py-2 border border-[#DED8CE] text-xs"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 bg-[#1E1E1E] text-white text-[10px] uppercase tracking-[0.16em] cursor-pointer"
                    >
                      {language === 'EN' ? 'Sign In' : 'Lưu'}
                    </button>
                  </div>
                </form>
              )}
            </div>

            {favouriteSwatches.length === 0 ? (
              <p className="text-sm text-[#6B6661] text-center py-8">
                {language === 'EN'
                  ? 'Tap the heart icon on any Quartz, Porcelain, or Lioli colour to build your project shortlist.'
                  : 'Nhấn biểu tượng trái tim trên bất kỳ mã đá nào để lưu vào danh sách rút gọn.'}
              </p>
            ) : (
              <div className="space-y-3">
                {favouriteSwatches.map((sw) => {
                  const brand = BRAND_LINES[sw.line];
                  return (
                    <div
                      key={sw.id}
                      className="flex items-center gap-3 p-3 bg-white border border-[#DED8CE]"
                    >
                      <img
                        src={sw.imageSwatch}
                        alt={sw.name}
                        referrerPolicy="no-referrer"
                        onClick={() => {
                          onCloseFavourites();
                          onInspectSwatch(sw);
                        }}
                        className="w-16 h-16 object-cover cursor-pointer shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5 text-[9px] uppercase tracking-[0.16em]">
                          <span className="w-2 h-2" style={{ backgroundColor: brand.accentColor }} />
                          <span>{brand.shortLabel}</span>
                        </div>
                        <div className="text-sm font-medium truncate">
                          {sw.code} {sw.name}
                        </div>
                        <div className="mt-1.5 flex gap-2">
                          <button
                            type="button"
                            onClick={() => onAddSample(sw.id)}
                            className="text-[10px] uppercase tracking-[0.14em] underline cursor-pointer"
                          >
                            {language === 'EN' ? '+ Sample' : '+ Đặt mẫu'}
                          </button>
                          <button
                            type="button"
                            onClick={() => onToggleCompare(sw.id)}
                            className="text-[10px] uppercase tracking-[0.14em] underline cursor-pointer"
                          >
                            {language === 'EN' ? '+ Compare' : '+ So sánh'}
                          </button>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onToggleFavourite(sw.id)}
                        className="p-2 text-[#8A8580] hover:text-[#1E1E1E] cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* 6. Swatch Quick-Detail Modal */}
      {inspectedSwatch && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-[#FAF8F5] w-full max-w-4xl border border-[#1E1E1E] grid grid-cols-1 md:grid-cols-2 max-h-[90vh] overflow-y-auto">
            <div className="relative bg-[#EAE5DD] min-h-[320px]">
              <img
                src={detailPhotoMode === 'swatch' ? inspectedSwatch.imageSwatch : inspectedSwatch.imageRoom}
                alt={inspectedSwatch.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 left-4 flex gap-2">
                <button
                  type="button"
                  onClick={() => setDetailPhotoMode('swatch')}
                  className={`px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] cursor-pointer ${
                    detailPhotoMode === 'swatch' ? 'bg-[#1E1E1E] text-white' : 'bg-white/90 text-[#1E1E1E]'
                  }`}
                >
                  {language === 'EN' ? 'Close-up Slab' : 'Bề mặt Slab'}
                </button>
                <button
                  type="button"
                  onClick={() => setDetailPhotoMode('room')}
                  className={`px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] cursor-pointer ${
                    detailPhotoMode === 'room' ? 'bg-[#1E1E1E] text-white' : 'bg-white/90 text-[#1E1E1E]'
                  }`}
                >
                  {language === 'EN' ? 'In Space' : 'Ứng dụng thực tế'}
                </button>
              </div>
            </div>

            <div className="p-7 sm:p-8 flex flex-col justify-between space-y-6">
              <div>
                <div className="flex items-start justify-between">
                  <span
                    className="px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] text-white"
                    style={{ backgroundColor: BRAND_LINES[inspectedSwatch.line].accentColor }}
                  >
                    {BRAND_LINES[inspectedSwatch.line].name}
                  </span>
                  <button
                    type="button"
                    onClick={() => onInspectSwatch(null)}
                    className="p-1.5 hover:bg-[#EFECE6] cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="mt-4 text-xs uppercase tracking-[0.2em] text-[#8A8580] tabular-nums">
                  {inspectedSwatch.code}
                </div>
                <h2 className="font-display-arch text-3xl font-light text-[#1E1E1E]">
                  {inspectedSwatch.name}
                </h2>
                <p className="mt-3 text-sm text-[#5E5954] leading-relaxed">
                  {inspectedSwatch.description[language]}
                </p>

                <dl className="mt-6 space-y-2.5 text-xs border-t border-[#DED8CE] pt-4">
                  <div className="flex justify-between">
                    <dt className="text-[#8A8580]">{language === 'EN' ? 'Finish' : 'Bề mặt'}</dt>
                    <dd className="font-medium">{inspectedSwatch.finish}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-[#8A8580]">{language === 'EN' ? 'Slab Format' : 'Kích thước slab'}</dt>
                    <dd className="font-medium tabular-nums">{inspectedSwatch.slabSize}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-[#8A8580]">{language === 'EN' ? 'Thickness' : 'Độ dày'}</dt>
                    <dd className="font-medium tabular-nums">{inspectedSwatch.thickness}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-[#8A8580]">{language === 'EN' ? 'Applications' : 'Ứng dụng'}</dt>
                    <dd className="font-medium">{inspectedSwatch.applications.join(', ')}</dd>
                  </div>
                </dl>
              </div>

              <div className="space-y-2.5 pt-2">
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => onAddSample(inspectedSwatch.id)}
                    className="py-3 bg-[#1E1E1E] text-[#FAF8F5] text-xs uppercase tracking-[0.18em] cursor-pointer"
                  >
                    {language === 'EN' ? 'Order Sample' : 'Đặt mẫu đá'}
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleCompare(inspectedSwatch.id)}
                    className="py-3 border border-[#1E1E1E] text-xs uppercase tracking-[0.18em] cursor-pointer"
                  >
                    {compareIds.includes(inspectedSwatch.id)
                      ? language === 'EN'
                        ? 'In Compare'
                        : 'Đang so sánh'
                      : language === 'EN'
                      ? 'Add to Compare'
                      : 'Thêm so sánh'}
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onInspectSwatch(null);
                    onScrollToConsult();
                  }}
                  className="w-full py-3 border border-[#DED8CE] hover:border-[#1E1E1E] text-xs uppercase tracking-[0.18em] cursor-pointer"
                >
                  {language === 'EN' ? 'Request Quote for This Surface' : 'Yêu cầu báo giá mã đá này'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 7. Utility Modals (AR Experience / Where to Buy / Brochures / Pro Trade) */}
      {activeUtilityModal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-[#FAF8F5] w-full max-w-2xl border border-[#1E1E1E] p-7 sm:p-9 space-y-6">
            <div className="flex items-start justify-between border-b border-[#DED8CE] pb-4">
              <div>
                <div className="text-[10px] uppercase tracking-[0.22em] text-[#8A8580]">
                  CAESARSTONE SHOWROOM
                </div>
                <h2 className="font-display-arch text-2xl font-light mt-1">
                  {activeUtilityModal.type === 'ar' && (language === 'EN' ? 'AR Surface Experience' : 'Trải Nghiệm Thực Tế AR')}
                  {activeUtilityModal.type === 'where-to-buy' && (language === 'EN' ? 'Showroom & Where to Buy' : 'Showroom & Điểm Phân Phối')}
                  {activeUtilityModal.type === 'brochures' && (language === 'EN' ? 'Line Brochures & Lookbooks' : 'Catalog Các Dòng Vật Liệu')}
                  {activeUtilityModal.type === 'trade' && (language === 'EN' ? 'Trade Zone & B2B Specification Portal' : 'Cổng Chuyên Gia & Đối Tác B2B')}
                </h2>
              </div>
              <button type="button" onClick={onCloseUtilityModal} className="p-1.5 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            {activeUtilityModal.type === 'where-to-buy' && (
              <div className="space-y-4 text-sm">
                <div className="bg-white border border-[#DED8CE] p-5 space-y-2">
                  <div className="text-[10px] uppercase tracking-[0.2em] text-[#8C6B4F]">Flagship Gallery</div>
                  <div className="font-display-arch text-lg">{SHOWROOM_CONTACT.partnerName} Showroom</div>
                  <div className="flex items-start gap-2 text-[#5E5954]">
                    <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                    <span>{SHOWROOM_CONTACT.showroomAddress}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[#5E5954]">
                    <Phone className="w-4 h-4 shrink-0" />
                    <span>{SHOWROOM_CONTACT.hotline}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[#5E5954]">
                    <Clock className="w-4 h-4 shrink-0" />
                    <span>{SHOWROOM_CONTACT.hours}</span>
                  </div>
                </div>
                <div className="bg-white border border-[#DED8CE] p-5 space-y-1.5">
                  <div className="text-[10px] uppercase tracking-[0.2em] text-[#7D8A96]">Japanese-Standard Fabrication</div>
                  <div className="font-medium">Tây Ninh CNC 5-Axis Factory</div>
                  <p className="text-xs text-[#5E5954]">{SHOWROOM_CONTACT.factoryAddress}</p>
                </div>
              </div>
            )}

            {activeUtilityModal.type === 'ar' && (
              <div className="space-y-4 text-sm text-[#5E5954]">
                <div className="flex items-start gap-4 bg-white border border-[#DED8CE] p-5">
                  <Compass className="w-8 h-8 text-[#7D8A96] shrink-0" />
                  <div className="space-y-2">
                    <p>
                      {language === 'EN'
                        ? 'Experience full-scale veining on your kitchen island before fabrication. Open our interactive 3D Kitchen Visualizer or book a showroom AR slab session.'
                        : 'Trải nghiệm mô phỏng bề mặt đá trên đảo bếp ngay trên trình duyệt hoặc đặt lịch xem tấm slab thật tại Showroom Quận 7.'}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        onCloseUtilityModal();
                        onNavigate('spaces', 'mat-ban-bep');
                      }}
                      className="px-5 py-2.5 bg-[#1E1E1E] text-white text-xs uppercase tracking-[0.18em] cursor-pointer"
                    >
                      {language === 'EN' ? 'Open 3D Room Visualiser' : 'Mở phòng bếp 3D tương tác'}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeUtilityModal.type === 'brochures' && (
              <div className="space-y-3">
                {(['quartz', 'porcelain', 'lioli'] as const).map((lineId) => {
                  const brand = BRAND_LINES[lineId];
                  const isDownloaded = downloadedLine === lineId;
                  return (
                    <div
                      key={lineId}
                      className="flex items-center justify-between p-4 bg-white border border-[#DED8CE]"
                    >
                      <div>
                        <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.18em]">
                          <span className="w-2.5 h-2.5" style={{ backgroundColor: brand.accentColor }} />
                          <span>{brand.shortLabel}</span>
                        </div>
                        <div className="font-display-arch text-lg">{brand.name} — 2025 Specification Lookbook</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setDownloadedLine(lineId)}
                        className="px-4 py-2 border border-[#1E1E1E] text-[10px] uppercase tracking-[0.16em] inline-flex items-center gap-1.5 cursor-pointer hover:bg-[#1E1E1E] hover:text-white transition-colors"
                      >
                        <FileDown className="w-3.5 h-3.5" />
                        <span>{isDownloaded ? (language === 'EN' ? 'Ready' : 'Đã tải') : 'PDF'}</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            )}

            {activeUtilityModal.type === 'trade' && (
              <div className="space-y-4 text-sm text-[#5E5954]">
                <div className="flex items-start gap-4 bg-white border border-[#DED8CE] p-5">
                  <Briefcase className="w-7 h-7 text-[#8C6B4F] shrink-0" />
                  <div className="space-y-2">
                    <div className="font-medium text-[#1E1E1E]">
                      {activeUtilityModal.param === 'b2b-portal'
                        ? language === 'EN'
                          ? 'B2B Contractor & Developer Volume Supply'
                          : 'Cung ứng khối lượng lớn cho Nhà thầu & Chủ đầu tư'
                        : language === 'EN'
                        ? 'Architect & Designer CAD / BIM Sample Library'
                        : 'Thư viện mẫu đá & file CAD/BIM cho Kiến trúc sư'}
                    </div>
                    <p className="text-xs leading-relaxed">
                      {language === 'EN'
                        ? 'Dedicated technical submittals, mock-up slab fabrication, and priority architectural sample boxes shipped within 24 hours.'
                        : 'Cung cấp hồ sơ nghiệm thu, gia công mockup 1:1 và hộp mẫu thiết kế giao nhanh trong 24h.'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onCloseUtilityModal();
                    onScrollToConsult();
                  }}
                  className="w-full py-3 bg-[#1E1E1E] text-white text-xs uppercase tracking-[0.18em] cursor-pointer"
                >
                  {language === 'EN' ? 'Connect with Trade Desk' : 'Liên hệ bộ phận Dự án / Trade'}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};
