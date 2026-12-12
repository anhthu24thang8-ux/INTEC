import React, { useState, useMemo, useEffect } from 'react';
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
  Upload,
  Compass,
  Settings2,
} from 'lucide-react';
import { ProductItem, MaterialCategory } from '../types';
import {
  ALL_CATALOG_PRODUCTS,
  FIVE_MATERIAL_LINES,
  IVH_SETTINGS,
  MaterialLineKey,
  getLineMetaForProduct,
} from '../data/ivhData';
import { ARTICLES_DATA, PROJECTS_DATA } from '../data/catalogData';
import { AppViewRoute } from './IvhHeader';

interface IvhInteractiveOverlaysProps {
  isSearchOpen: boolean;
  onCloseSearch: () => void;
  isCompareOpen: boolean;
  onOpenCompare: () => void;
  onCloseCompare: () => void;
  isSampleBagOpen: boolean;
  onCloseSampleBag: () => void;
  isFavouritesOpen: boolean;
  onCloseFavourites: () => void;
  isQuoteModalOpen: boolean;
  onCloseQuoteModal: () => void;
  quoteDefaultTab: 'quote' | 'sample';
  quotePrefill: string;
  visualiserModal: 'room' | 'ar' | 'showroom' | null;
  onCloseVisualiserModal: () => void;
  compareIds: string[];
  sampleBagIds: string[];
  sampleLimit: number;
  onSampleLimitChange: (limit: number) => void;
  favouriteIds: string[];
  onToggleCompare: (id: string) => void;
  onClearCompare: () => void;
  onAddSample: (id: string) => void;
  onRemoveSample: (id: string) => void;
  onClearSamples: () => void;
  onToggleFavourite: (id: string) => void;
  onSelectProduct: (product: ProductItem) => void;
  onNavigate: (route: AppViewRoute, param?: string) => void;
  onTrackEvent: (eventType: 'quote' | 'sample') => void;
}

export const IvhInteractiveOverlays: React.FC<IvhInteractiveOverlaysProps> = ({
  isSearchOpen,
  onCloseSearch,
  isCompareOpen,
  onOpenCompare,
  onCloseCompare,
  isSampleBagOpen,
  onCloseSampleBag,
  isFavouritesOpen,
  onCloseFavourites,
  isQuoteModalOpen,
  onCloseQuoteModal,
  quoteDefaultTab,
  quotePrefill,
  visualiserModal,
  onCloseVisualiserModal,
  compareIds,
  sampleBagIds,
  sampleLimit,
  onSampleLimitChange,
  favouriteIds,
  onToggleCompare,
  onClearCompare,
  onAddSample,
  onRemoveSample,
  onClearSamples,
  onToggleFavourite,
  onSelectProduct,
  onNavigate,
  onTrackEvent,
}) => {
  // Search state
  const [searchQuery, setSearchQuery] = useState('');
  const [searchTab, setSearchTab] = useState<'colors' | 'projects' | 'articles'>('colors');
  const [searchLineFilter, setSearchLineFilter] = useState<'all' | MaterialLineKey>('all');

  // Interactive Compare Split Slider position (percentage)
  const [compareSplitPos, setCompareSplitPos] = useState(50);

  // Sample Bag Form state
  const [deliveryMethod, setDeliveryMethod] = useState<'showroom' | 'delivery'>('showroom');
  const [bagName, setBagName] = useState('');
  const [bagPhone, setBagPhone] = useState('');
  const [bagAddress, setBagAddress] = useState('');
  const [bagSubmitted, setBagSubmitted] = useState(false);

  // Quote / Consultation Form state
  const [qReqType, setQReqType] = useState<'Tư vấn' | 'Báo giá' | 'Xem mẫu'>(
    quoteDefaultTab === 'sample' ? 'Xem mẫu' : 'Báo giá'
  );
  const [qName, setQName] = useState('');
  const [qRole, setQRole] = useState('Chủ nhà');
  const [qPhone, setQPhone] = useState('');
  const [qEmail, setQEmail] = useState('');
  const [qCity, setQCity] = useState('TP. Hồ Chí Minh');
  const [qContactPref, setQContactPref] = useState<'Gọi' | 'Zalo' | 'Email'>('Gọi');
  const [qBestTime, setQBestTime] = useState('Giờ hành chính (08:30 - 17:30)');
  const [qProjectType, setQProjectType] = useState('Căn hộ cao cấp');
  const [qApplication, setQApplication] = useState('Mặt bàn bếp');
  const [qLine, setQLine] = useState<string>('Quartz Caesarstone');
  const [qColors, setQColors] = useState<string[]>(quotePrefill ? [quotePrefill] : []);
  const [qFile, setQFile] = useState<string>('');
  const [qSubmitted, setQSubmitted] = useState(false);

  useEffect(() => {
    if (isQuoteModalOpen) {
      setQReqType(quoteDefaultTab === 'sample' ? 'Xem mẫu' : 'Báo giá');
      setQSubmitted(false);
      if (quotePrefill && quotePrefill.trim()) {
        setQColors((prev) => (prev.includes(quotePrefill) ? prev : [quotePrefill, ...prev].slice(0, 3)));
      }
    }
  }, [isQuoteModalOpen, quoteDefaultTab, quotePrefill]);

  // Search filtering
  const matchedColors = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const targetCat: MaterialCategory | null =
      searchLineFilter === 'all'
        ? null
        : FIVE_MATERIAL_LINES.find((l) => l.key === searchLineFilter)?.category || null;
    return ALL_CATALOG_PRODUCTS.filter((p) => {
      if (targetCat && p.material !== targetCat) return false;
      if (!q) return true;
      return (
        p.code.toLowerCase().includes(q) ||
        p.name.toLowerCase().includes(q) ||
        p.material.toLowerCase().includes(q) ||
        p.tone.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, searchLineFilter]);

  const matchedProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const targetCat: MaterialCategory | null =
      searchLineFilter === 'all'
        ? null
        : FIVE_MATERIAL_LINES.find((l) => l.key === searchLineFilter)?.category || null;
    return PROJECTS_DATA.filter((prj) => {
      if (targetCat && !prj.materialsUsed.some((m) => m.material === targetCat)) return false;
      if (!q) return true;
      return (
        prj.title.toLowerCase().includes(q) ||
        prj.location.toLowerCase().includes(q) ||
        prj.materialsUsed.some((m) => m.code.toLowerCase().includes(q))
      );
    });
  }, [searchQuery, searchLineFilter]);

  const matchedArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ARTICLES_DATA.filter((a) => {
      if (!q) return true;
      return a.title.toLowerCase().includes(q) || a.excerpt.toLowerCase().includes(q);
    });
  }, [searchQuery]);

  const compareProducts = ALL_CATALOG_PRODUCTS.filter((p) => compareIds.includes(p.id));
  const sampleProducts = ALL_CATALOG_PRODUCTS.filter((p) => sampleBagIds.includes(p.id));
  const favouriteProducts = ALL_CATALOG_PRODUCTS.filter((p) => favouriteIds.includes(p.id));

  const toggleQuoteColor = (codeName: string) => {
    setQColors((prev) => {
      if (prev.includes(codeName)) return prev.filter((c) => c !== codeName);
      if (prev.length >= 3) return prev;
      return [...prev, codeName];
    });
  };

  return (
    <>
      {/* 1. Floating Bottom Compare Bar */}
      {compareIds.length > 0 && !isCompareOpen && (
        <div className="fixed bottom-16 lg:bottom-5 left-1/2 -translate-x-1/2 z-30 w-[calc(100%-2rem)] max-w-2xl bg-[#1E1E1E] text-[#FAF8F5] border border-white/15 shadow-2xl px-4 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 overflow-x-auto">
            <SlidersHorizontal className="w-4 h-4 text-[#B8A99A] shrink-0" />
            <span className="text-xs font-medium shrink-0 tabular-nums">
              So sánh ({compareIds.length}/3):
            </span>
            <div className="flex items-center gap-2">
              {compareProducts.map((p) => {
                const meta = getLineMetaForProduct(p);
                return (
                  <span
                    key={p.id}
                    className="inline-flex items-center gap-1.5 px-2 py-1 bg-white/10 text-[11px] shrink-0"
                  >
                    <span className="w-2 h-2" style={{ backgroundColor: meta.accentColor }} />
                    <span>{p.code}</span>
                    <button
                      type="button"
                      onClick={() => onToggleCompare(p.id)}
                      className="hover:text-white cursor-pointer"
                      aria-label={`Bỏ ${p.name}`}
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onClearCompare}
              className="text-xs text-[#A8A29A] hover:text-white px-2 py-1 cursor-pointer"
            >
              Xóa
            </button>
            <button
              type="button"
              onClick={onOpenCompare}
              className="px-4 py-2 bg-[#1F4D3A] text-white text-xs font-medium hover:bg-[#16382A] cursor-pointer"
            >
              Xem so sánh
            </button>
          </div>
        </div>
      )}

      {/* 2. Full-Screen Search Overlay (Tabs: Màu / Dự án / Bài viết + Lọc 5 dòng) */}
      {isSearchOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-start justify-center pt-8 sm:pt-14 px-4">
          <div className="bg-[#FAF8F5] w-full max-w-4xl border border-[#1E1E1E] shadow-2xl max-h-[86vh] flex flex-col">
            <div className="p-5 sm:p-6 border-b border-[#DED8CE] space-y-4">
              <div className="flex items-center gap-3">
                <Search className="w-5 h-5 text-[#1F4D3A]" />
                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Tìm theo mã màu (VD: 5140, PC-801, H1180), tên vật liệu, dự án..."
                  className="flex-1 bg-transparent text-sm sm:text-base text-[#1E1E1E] outline-none placeholder:text-[#8A8580]"
                />
                <button
                  type="button"
                  onClick={onCloseSearch}
                  className="p-2 hover:bg-[#EFECE6] cursor-pointer"
                  aria-label="Đóng tìm kiếm"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                {/* 3 Tabs */}
                <div className="flex gap-2">
                  {(
                    [
                      { id: 'colors', label: `Màu (${matchedColors.length})` },
                      { id: 'projects', label: `Dự án (${matchedProjects.length})` },
                      { id: 'articles', label: `Bài viết (${matchedArticles.length})` },
                    ] as const
                  ).map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setSearchTab(t.id)}
                      className={`px-3.5 py-2 text-xs font-medium border cursor-pointer ${
                        searchTab === t.id
                          ? 'bg-[#1F4D3A] text-white border-[#1F4D3A]'
                          : 'bg-white text-[#4C4742] border-[#DED8CE]'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>

                {/* Line Filter */}
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => setSearchLineFilter('all')}
                    className={`px-2.5 py-1.5 text-[11px] border cursor-pointer ${
                      searchLineFilter === 'all'
                        ? 'bg-[#1E1E1E] text-white border-[#1E1E1E]'
                        : 'bg-white text-[#5E5954] border-[#DED8CE]'
                    }`}
                  >
                    5 Dòng
                  </button>
                  {FIVE_MATERIAL_LINES.map((l) => (
                    <button
                      key={l.key}
                      type="button"
                      onClick={() => setSearchLineFilter(l.key)}
                      className={`px-2.5 py-1.5 text-[11px] border cursor-pointer ${
                        searchLineFilter === l.key
                          ? 'bg-[#1E1E1E] text-white border-[#1E1E1E]'
                          : 'bg-white text-[#5E5954] border-[#DED8CE]'
                      }`}
                    >
                      {l.shortName}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-5 sm:p-6 overflow-y-auto flex-1 space-y-3">
              {searchTab === 'colors' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {matchedColors.map((p) => {
                    const meta = getLineMetaForProduct(p);
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => {
                          onCloseSearch();
                          onSelectProduct(p);
                        }}
                        className="flex items-center gap-3.5 p-3 bg-white border border-[#DED8CE] hover:border-[#1F4D3A] text-left cursor-pointer"
                      >
                        <img
                          src={p.imageSlab}
                          alt={p.name}
                          referrerPolicy="no-referrer"
                          className="w-14 h-14 object-cover shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5 text-[11px] text-[#6B6661]">
                            <span className="w-2 h-2" style={{ backgroundColor: meta.accentColor }} />
                            <span>{meta.displayName}</span>
                          </div>
                          <div className="text-sm font-medium text-[#1E1E1E] truncate">
                            {p.code} {p.name}
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#8A8580]" />
                      </button>
                    );
                  })}
                </div>
              )}

              {searchTab === 'projects' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {matchedProjects.map((prj) => (
                    <button
                      key={prj.id}
                      type="button"
                      onClick={() => {
                        onCloseSearch();
                        onNavigate('projects');
                      }}
                      className="flex items-center gap-3.5 p-3 bg-white border border-[#DED8CE] hover:border-[#1F4D3A] text-left cursor-pointer"
                    >
                      <img
                        src={prj.imageCover}
                        alt={prj.title}
                        referrerPolicy="no-referrer"
                        className="w-16 h-14 object-cover shrink-0"
                      />
                      <div>
                        <div className="text-[11px] text-[#8A8580]">{prj.category} · {prj.year}</div>
                        <div className="text-xs font-medium text-[#1E1E1E] mt-0.5">{prj.title}</div>
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {searchTab === 'articles' && (
                <div className="space-y-3">
                  {matchedArticles.map((art) => (
                    <button
                      key={art.id}
                      type="button"
                      onClick={() => {
                        onCloseSearch();
                        onNavigate('news', art.id);
                      }}
                      className="w-full flex items-center gap-4 p-3 bg-white border border-[#DED8CE] hover:border-[#1F4D3A] text-left cursor-pointer"
                    >
                      <img
                        src={art.coverImage}
                        alt={art.title}
                        referrerPolicy="no-referrer"
                        className="w-16 h-14 object-cover shrink-0"
                      />
                      <div>
                        <div className="text-[11px] text-[#1F4D3A] font-medium">{art.category}</div>
                        <div className="text-xs font-medium text-[#1E1E1E] mt-0.5">{art.title}</div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 3. So sánh màu Modal (Split Drag Slider + 3-Item Matrix) */}
      {isCompareOpen && (
        <div className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4">
          <div className="bg-[#FAF8F5] w-full max-w-5xl border border-[#1E1E1E] max-h-[90vh] flex flex-col">
            <div className="p-6 border-b border-[#DED8CE] flex items-center justify-between bg-white">
              <div>
                <div className="text-xs uppercase tracking-[0.16em] text-[#8A8580]">
                  So Sánh Đa Dòng (Tối đa 3 mẫu)
                </div>
                <h2 className="font-display-arch text-2xl font-light mt-0.5">
                  Đối Chiếu Bề Mặt Cạnh Nhau ({compareProducts.length}/3)
                </h2>
              </div>
              <button type="button" onClick={onCloseCompare} className="p-2 cursor-pointer" aria-label="Đóng so sánh">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-8 flex-1">
              {compareProducts.length === 0 ? (
                <p className="text-sm text-[#5E5954] text-center py-8">
                  Vui lòng chọn tối đa 3 mã màu bất kỳ từ 5 dòng vật liệu để xem cạnh nhau.
                </p>
              ) : (
                <>
                  {/* Interactive Drag Comparison Slider (when 2+ surfaces selected) */}
                  {compareProducts.length >= 2 && (
                    <div className="bg-white border border-[#DED8CE] p-5 space-y-3">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium">
                          Kéo thanh trượt để so sánh trực tiếp bề mặt: {compareProducts[0].code} ({compareProducts[0].material}) vs {compareProducts[1].code} ({compareProducts[1].material})
                        </span>
                      </div>

                      <div className="relative h-64 sm:h-80 overflow-hidden select-none border border-[#DED8CE]">
                        {/* Right / Base Surface */}
                        <img
                          src={compareProducts[1].imageSlab}
                          alt={compareProducts[1].name}
                          referrerPolicy="no-referrer"
                          className="absolute inset-0 w-full h-full object-cover"
                        />
                        {/* Left / Clipped Surface */}
                        <div
                          className="absolute inset-0 overflow-hidden"
                          style={{ clipPath: `inset(0 ${100 - compareSplitPos}% 0 0)` }}
                        >
                          <img
                            src={compareProducts[0].imageSlab}
                            alt={compareProducts[0].name}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        </div>

                        {/* Vertical Divider */}
                        <div
                          className="absolute top-0 bottom-0 w-0.5 bg-[#1F4D3A] pointer-events-none"
                          style={{ left: `${compareSplitPos}%` }}
                        />

                        {/* Labels */}
                        <div className="absolute top-3 left-3 px-2.5 py-1 bg-black/75 text-white text-[11px]">
                          {compareProducts[0].code} · {compareProducts[0].material}
                        </div>
                        <div className="absolute top-3 right-3 px-2.5 py-1 bg-black/75 text-white text-[11px]">
                          {compareProducts[1].code} · {compareProducts[1].material}
                        </div>

                        <input
                          type="range"
                          min={5}
                          max={95}
                          value={compareSplitPos}
                          onChange={(e) => setCompareSplitPos(Number(e.target.value))}
                          aria-label="Thanh kéo so sánh hai bề mặt đá"
                          className="slider-thumb absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
                        />
                      </div>
                    </div>
                  )}

                  {/* Side-by-side 3-column details */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {compareProducts.map((p) => {
                      const meta = getLineMetaForProduct(p);
                      return (
                        <div key={p.id} className="bg-white border border-[#DED8CE] flex flex-col justify-between">
                          <div>
                            <div className="aspect-[4/3] relative overflow-hidden">
                              <img
                                src={p.imageSlab}
                                alt={p.name}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover"
                              />
                              <button
                                type="button"
                                onClick={() => onToggleCompare(p.id)}
                                className="absolute top-3 right-3 w-7 h-7 bg-white/95 flex items-center justify-center cursor-pointer"
                                aria-label={`Xóa ${p.name}`}
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            <div className="p-4 space-y-2.5 text-xs">
                              <div className="flex items-center gap-1.5">
                                <span className="w-2 h-2" style={{ backgroundColor: meta.accentColor }} />
                                <span className="font-medium text-[#1E1E1E]">{meta.displayName}</span>
                              </div>
                              <div className="font-display-arch text-base font-medium">
                                {p.code} {p.name}
                              </div>
                              <div className="border-t border-[#F0ECE4] pt-2 flex justify-between">
                                <span className="text-[#7A756F]">Bề mặt</span>
                                <span>{p.finish.join(', ')}</span>
                              </div>
                              <div className="border-t border-[#F0ECE4] pt-2 flex justify-between">
                                <span className="text-[#7A756F]">Độ dày</span>
                                <span className="tabular-nums">{p.thickness.join(' / ')}</span>
                              </div>
                              <div className="border-t border-[#F0ECE4] pt-2 flex justify-between">
                                <span className="text-[#7A756F]">Kích thước</span>
                                <span className="text-right">{p.dimensions}</span>
                              </div>
                              <div className="border-t border-[#F0ECE4] pt-2">
                                <span className="text-[#7A756F] block mb-1">Ứng dụng</span>
                                <span>{p.applications.join(' · ')}</span>
                              </div>
                            </div>
                          </div>
                          <div className="p-4 pt-0">
                            <button
                              type="button"
                              onClick={() => onAddSample(p.id)}
                              className="w-full py-2.5 bg-[#1F4D3A] text-white text-xs cursor-pointer"
                            >
                              Thêm vào giỏ mẫu
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 4. Giỏ mẫu Side Drawer (Giới hạn cấu hình bởi Intec + Showroom / Giao tận nơi) */}
      {isSampleBagOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="fixed inset-0 bg-black/45" onClick={onCloseSampleBag} />
          <div className="relative w-full max-w-md bg-[#FAF8F5] h-full shadow-2xl border-l border-[#DED8CE] p-6 overflow-y-auto flex flex-col justify-between">
            <div className="space-y-5">
              <div className="flex items-center justify-between border-b border-[#DED8CE] pb-4">
                <div className="flex items-center gap-2.5">
                  <ShoppingBag className="w-5 h-5 text-[#1F4D3A]" />
                  <div>
                    <h2 className="font-display-arch text-lg font-medium">Giỏ Mẫu Thực Tế</h2>
                    <p className="text-[11px] text-[#6B6661] tabular-nums">
                      Đã chọn {sampleProducts.length} / tối đa {sampleLimit} mẫu mỗi lần
                    </p>
                  </div>
                </div>
                <button type="button" onClick={onCloseSampleBag} className="p-1.5 cursor-pointer" aria-label="Đóng giỏ mẫu">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Configurable Limit Control for Intec */}
              <div className="bg-white border border-[#DED8CE] p-3 flex items-center justify-between text-xs">
                <span className="flex items-center gap-1.5 text-[#5E5954]">
                  <Settings2 className="w-3.5 h-3.5" />
                  <span>Cấu hình số mẫu/đơn (Intec):</span>
                </span>
                <select
                  value={sampleLimit}
                  onChange={(e) => onSampleLimitChange(Number(e.target.value))}
                  className="border border-[#DED8CE] px-2 py-1 text-xs bg-[#FAF8F5]"
                >
                  <option value={3}>Tối đa 3 mẫu</option>
                  <option value={4}>Tối đa 4 mẫu</option>
                  <option value={6}>Tối đa 6 mẫu</option>
                  <option value={8}>Tối đa 8 mẫu</option>
                </select>
              </div>

              {bagSubmitted ? (
                <div className="bg-white border border-[#1F4D3A] p-6 text-center space-y-3">
                  <CheckCircle2 className="w-9 h-9 text-[#1F4D3A] mx-auto" />
                  <h3 className="font-display-arch text-lg font-medium">Đã Gửi Yêu Cầu Giỏ Mẫu</h3>
                  <p className="text-xs text-[#5E5954]">
                    Cảm ơn {bagName}. Bộ phận tư vấn IVH sẽ liên hệ xác nhận hình thức{' '}
                    {deliveryMethod === 'showroom' ? 'xem mẫu tại Showroom Quận 7' : 'giao mẫu tận nơi'}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setBagSubmitted(false);
                      onCloseSampleBag();
                    }}
                    className="px-5 py-2 bg-[#1F4D3A] text-white text-xs cursor-pointer"
                  >
                    Hoàn tất
                  </button>
                </div>
              ) : sampleProducts.length === 0 ? (
                <div className="py-10 text-center space-y-3">
                  <p className="text-sm text-[#5E5954]">
                    Giỏ mẫu hiện đang trống. Thêm các mã đá hoặc ván gỗ Egger bạn muốn xem trực tiếp.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onCloseSampleBag();
                      onNavigate('products', 'all');
                    }}
                    className="px-5 py-2.5 bg-[#1F4D3A] text-white text-xs cursor-pointer"
                  >
                    Chọn mẫu từ bảng màu
                  </button>
                </div>
              ) : (
                <>
                  <div className="space-y-2.5">
                    {sampleProducts.map((p) => {
                      const meta = getLineMetaForProduct(p);
                      return (
                        <div
                          key={p.id}
                          className="flex items-center gap-3 p-3 bg-white border border-[#DED8CE]"
                        >
                          <img
                            src={p.imageSlab}
                            alt={p.name}
                            referrerPolicy="no-referrer"
                            className="w-12 h-12 object-cover shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-1.5 text-[10px] text-[#6B6661]">
                              <span className="w-2 h-2" style={{ backgroundColor: meta.accentColor }} />
                              <span>{meta.displayName}</span>
                            </div>
                            <div className="text-xs font-medium truncate">
                              {p.code} {p.name}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveSample(p.id)}
                            className="p-1.5 text-[#8A8580] hover:text-[#1E1E1E] cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      );
                    })}
                  </div>

                  {/* Delivery Option + Submit Form */}
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!bagName.trim() || !bagPhone.trim()) return;
                      setBagSubmitted(true);
                      onClearSamples();
                      onTrackEvent('sample');
                    }}
                    className="space-y-3 pt-4 border-t border-[#DED8CE]"
                  >
                    <div className="text-xs font-medium text-[#1E1E1E]">Hình thức nhận mẫu:</div>
                    <div className="grid grid-cols-1 gap-2 text-xs">
                      <label className="flex items-start gap-2.5 p-3 bg-white border border-[#DED8CE] cursor-pointer">
                        <input
                          type="radio"
                          name="ivh-sample-delivery"
                          checked={deliveryMethod === 'showroom'}
                          onChange={() => setDeliveryMethod('showroom')}
                          className="mt-0.5"
                        />
                        <span>Nhận &amp; xem tại Showroom (17A Đường số 36, Q.7)</span>
                      </label>
                      <label className="flex items-start gap-2.5 p-3 bg-white border border-[#DED8CE] cursor-pointer">
                        <input
                          type="radio"
                          name="ivh-sample-delivery"
                          checked={deliveryMethod === 'delivery'}
                          onChange={() => setDeliveryMethod('delivery')}
                          className="mt-0.5"
                        />
                        <span>
                          Giao tận nơi <span className="text-[#8C6B4F]">[Cần xác nhận chính sách giao mẫu]</span>
                        </span>
                      </label>
                    </div>

                    <input
                      type="text"
                      required
                      value={bagName}
                      onChange={(e) => setBagName(e.target.value)}
                      placeholder="Họ và tên / Tên công ty *"
                      className="w-full px-3 py-2.5 border border-[#DED8CE] bg-white text-xs"
                    />
                    <input
                      type="tel"
                      required
                      value={bagPhone}
                      onChange={(e) => setBagPhone(e.target.value)}
                      placeholder="Số điện thoại / Zalo *"
                      className="w-full px-3 py-2.5 border border-[#DED8CE] bg-white text-xs"
                    />
                    {deliveryMethod === 'delivery' && (
                      <input
                        type="text"
                        required
                        value={bagAddress}
                        onChange={(e) => setBagAddress(e.target.value)}
                        placeholder="Địa chỉ giao mẫu *"
                        className="w-full px-3 py-2.5 border border-[#DED8CE] bg-white text-xs"
                      />
                    )}
                    <button
                      type="submit"
                      className="w-full py-3 bg-[#1F4D3A] text-white text-xs font-medium uppercase tracking-[0.16em] cursor-pointer"
                    >
                      Gửi yêu cầu {sampleProducts.length} mẫu
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 5. Yêu thích Drawer (Browser localStorage — NO Login Required) */}
      {isFavouritesOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="fixed inset-0 bg-black/45" onClick={onCloseFavourites} />
          <div className="relative w-full max-w-md bg-[#FAF8F5] h-full shadow-2xl border-l border-[#DED8CE] p-6 overflow-y-auto space-y-5">
            <div className="flex items-center justify-between border-b border-[#DED8CE] pb-4">
              <div className="flex items-center gap-2">
                <Heart className="w-5 h-5 text-[#1F4D3A]" />
                <div>
                  <h2 className="font-display-arch text-lg font-medium">
                    Mẫu Yêu Thích ({favouriteProducts.length})
                  </h2>
                  <p className="text-[11px] text-[#6B6661]">Lưu tạm trực tiếp trên trình duyệt, không cần đăng nhập</p>
                </div>
              </div>
              <button type="button" onClick={onCloseFavourites} className="p-1.5 cursor-pointer" aria-label="Đóng yêu thích">
                <X className="w-5 h-5" />
              </button>
            </div>

            {favouriteProducts.length === 0 ? (
              <p className="text-sm text-[#5E5954] py-8 text-center">
                Nhấn biểu tượng trái tim trên bất kỳ mẫu vật liệu nào để lưu lại danh sách rút gọn cho công trình của bạn.
              </p>
            ) : (
              <div className="space-y-3">
                {favouriteProducts.map((p) => {
                  const meta = getLineMetaForProduct(p);
                  return (
                    <div
                      key={p.id}
                      className="flex items-center gap-3 p-3 bg-white border border-[#DED8CE]"
                    >
                      <img
                        src={p.imageSlab}
                        alt={p.name}
                        referrerPolicy="no-referrer"
                        onClick={() => {
                          onCloseFavourites();
                          onSelectProduct(p);
                        }}
                        className="w-14 h-14 object-cover cursor-pointer shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5 text-[10px] text-[#6B6661]">
                          <span className="w-2 h-2" style={{ backgroundColor: meta.accentColor }} />
                          <span>{meta.displayName}</span>
                        </div>
                        <div className="text-xs font-medium truncate">
                          {p.code} {p.name}
                        </div>
                        <div className="mt-1 flex gap-3 text-[11px] text-[#1F4D3A]">
                          <button type="button" onClick={() => onAddSample(p.id)} className="underline cursor-pointer">
                            + Giỏ mẫu
                          </button>
                          <button type="button" onClick={() => onToggleCompare(p.id)} className="underline cursor-pointer">
                            + So sánh
                          </button>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onToggleFavourite(p.id)}
                        className="p-1.5 text-[#8A8580] hover:text-[#1E1E1E] cursor-pointer"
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

      {/* 6. Visualiser / Showroom / AR Info Modal */}
      {visualiserModal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-[#FAF8F5] w-full max-w-xl border border-[#1E1E1E] p-7 space-y-5">
            <div className="flex items-start justify-between border-b border-[#DED8CE] pb-3">
              <div>
                <div className="text-[11px] uppercase tracking-[0.16em] text-[#8A8580]">
                  INTEC VIETNAM HOLDINGS (IVH)
                </div>
                <h2 className="font-display-arch text-xl font-medium mt-0.5">
                  {visualiserModal === 'showroom' && 'Showroom & Nhà Máy IVH'}
                  {visualiserModal === 'ar' && 'Trải Nghiệm AR [Tính năng tùy chọn]'}
                  {visualiserModal === 'room' && 'Xem Trong Phòng [Tính năng tùy chọn]'}
                </h2>
              </div>
              <button type="button" onClick={onCloseVisualiserModal} className="p-1.5 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            {visualiserModal === 'showroom' ? (
              <div className="space-y-4 text-xs text-[#4C4742]">
                <div className="bg-white border border-[#DED8CE] p-4 space-y-2">
                  <div className="font-semibold text-[#1F4D3A] uppercase tracking-wider">
                    Văn phòng &amp; Showroom TP.HCM
                  </div>
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{IVH_SETTINGS.officeAddress}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 shrink-0" />
                    <span>{IVH_SETTINGS.hotline}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 shrink-0" />
                    <span>Thứ 2 – Thứ 7: 08:30 – 18:00</span>
                  </div>
                </div>
                <div className="bg-white border border-[#DED8CE] p-4 space-y-1">
                  <div className="font-semibold text-[#1E1E1E] uppercase tracking-wider">
                    Nhà máy gia công Tây Ninh
                  </div>
                  <p>{IVH_SETTINGS.factoryAddress}</p>
                </div>
              </div>
            ) : (
              <div className="bg-white border border-[#DED8CE] p-5 space-y-3 text-xs text-[#4C4742] leading-relaxed">
                <div className="flex items-center gap-2 text-[#8C6B4F] font-semibold">
                  <Compass className="w-4 h-4" />
                  <span>Cần xác nhận nhà cung cấp công cụ trước khi triển khai chính thức</span>
                </div>
                <p>
                  Hiện bạn có thể trải nghiệm thử công cụ phối màu 4 phong cách nội thất trực tiếp tại trang <strong>Không gian – Mặt bàn bếp</strong> hoặc tải ảnh phòng lên ngay tại trang chủ.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onCloseVisualiserModal();
                    onNavigate('spaces', 'mat-ban-bep');
                  }}
                  className="px-5 py-2.5 bg-[#1F4D3A] text-white text-xs cursor-pointer"
                >
                  Mở công cụ thử màu Mặt bàn bếp
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 7. Full IVH Consultation / Quote / Sample Modal */}
      {isQuoteModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#FAF8F5] w-full max-w-2xl border border-[#1E1E1E] my-8 overflow-hidden shadow-2xl">
            <div className="bg-[#1F4D3A] text-white px-6 py-5 flex items-start justify-between">
              <div>
                <div className="text-[11px] uppercase tracking-[0.18em] text-[#B8A99A]">
                  INTEC VIETNAM HOLDINGS (IVH)
                </div>
                <h2 className="font-display-arch text-xl font-light mt-0.5">
                  Đăng Ký Tư Vấn, Báo Giá Hoặc Đặt Lịch Xem Mẫu
                </h2>
              </div>
              <button type="button" onClick={onCloseQuoteModal} className="p-1 text-white/80 hover:text-white cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            {qSubmitted ? (
              <div className="p-10 text-center space-y-4">
                <CheckCircle2 className="w-10 h-10 text-[#1F4D3A] mx-auto" />
                <h3 className="font-display-arch text-2xl">Đã Tiếp Nhận Yêu Cầu</h3>
                <p className="text-sm text-[#5E5954]">
                  Cảm ơn {qName}. Bộ phận tư vấn IVH sẽ liên hệ qua <strong>{qContactPref}</strong> vào khung giờ{' '}
                  <strong>{qBestTime}</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setQSubmitted(false);
                    onCloseQuoteModal();
                  }}
                  className="px-6 py-2.5 bg-[#1F4D3A] text-white text-xs cursor-pointer"
                >
                  Đóng cửa sổ
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!qName.trim() || !qPhone.trim()) return;
                  setQSubmitted(true);
                  onTrackEvent(qReqType === 'Xem mẫu' ? 'sample' : 'quote');
                }}
                className="p-6 space-y-4 max-h-[78vh] overflow-y-auto text-xs"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block font-medium mb-1">Họ và tên *</label>
                    <input
                      type="text"
                      required
                      value={qName}
                      onChange={(e) => setQName(e.target.value)}
                      placeholder="VD: Trần Minh Quân"
                      className="w-full px-3 py-2.5 border border-[#DED8CE] bg-white"
                    />
                  </div>
                  <div>
                    <label className="block font-medium mb-1">Vai trò</label>
                    <select
                      value={qRole}
                      onChange={(e) => setQRole(e.target.value)}
                      className="w-full px-3 py-2.5 border border-[#DED8CE] bg-white"
                    >
                      <option>Chủ nhà</option>
                      <option>Kiến trúc sư</option>
                      <option>Nhà thiết kế</option>
                      <option>Nhà thầu</option>
                      <option>Chủ đầu tư</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-medium mb-1">Điện thoại *</label>
                    <input
                      type="tel"
                      required
                      value={qPhone}
                      onChange={(e) => setQPhone(e.target.value)}
                      placeholder="09xx xxx xxx"
                      className="w-full px-3 py-2.5 border border-[#DED8CE] bg-white"
                    />
                  </div>
                  <div>
                    <label className="block font-medium mb-1">Email</label>
                    <input
                      type="email"
                      value={qEmail}
                      onChange={(e) => setQEmail(e.target.value)}
                      placeholder="name@company.vn"
                      className="w-full px-3 py-2.5 border border-[#DED8CE] bg-white"
                    />
                  </div>
                  <div>
                    <label className="block font-medium mb-1">Tỉnh / Thành</label>
                    <input
                      type="text"
                      value={qCity}
                      onChange={(e) => setQCity(e.target.value)}
                      className="w-full px-3 py-2.5 border border-[#DED8CE] bg-white"
                    />
                  </div>
                  <div>
                    <label className="block font-medium mb-1">Cách liên hệ ưu tiên &amp; Thời gian</label>
                    <div className="flex gap-2">
                      <select
                        value={qContactPref}
                        onChange={(e) => setQContactPref(e.target.value as 'Gọi' | 'Zalo' | 'Email')}
                        className="w-1/3 px-2 py-2.5 border border-[#DED8CE] bg-white"
                      >
                        <option value="Gọi">Gọi</option>
                        <option value="Zalo">Zalo</option>
                        <option value="Email">Email</option>
                      </select>
                      <select
                        value={qBestTime}
                        onChange={(e) => setQBestTime(e.target.value)}
                        className="w-2/3 px-2 py-2.5 border border-[#DED8CE] bg-white"
                      >
                        <option>Sáng (08:30 – 12:00)</option>
                        <option>Chiều (13:30 – 17:30)</option>
                        <option>Giờ hành chính (08:30 - 17:30)</option>
                        <option>Cuối tuần theo lịch hẹn</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2 border-t border-[#E5E0D8]">
                  <div>
                    <label className="block font-medium mb-1">Loại yêu cầu</label>
                    <select
                      value={qReqType}
                      onChange={(e) => setQReqType(e.target.value as 'Tư vấn' | 'Báo giá' | 'Xem mẫu')}
                      className="w-full px-3 py-2.5 border border-[#DED8CE] bg-white"
                    >
                      <option value="Tư vấn">Tư vấn</option>
                      <option value="Báo giá">Báo giá</option>
                      <option value="Xem mẫu">Xem mẫu</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-medium mb-1">Loại công trình</label>
                    <select
                      value={qProjectType}
                      onChange={(e) => setQProjectType(e.target.value)}
                      className="w-full px-3 py-2.5 border border-[#DED8CE] bg-white"
                    >
                      <option>Căn hộ cao cấp</option>
                      <option>Biệt thự / Nhà phố</option>
                      <option>Văn phòng / Cửa hàng</option>
                      <option>Resort / Khách sạn / Nhà hàng</option>
                      <option>Dự án Bất động sản</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-medium mb-1">Ứng dụng</label>
                    <select
                      value={qApplication}
                      onChange={(e) => setQApplication(e.target.value)}
                      className="w-full px-3 py-2.5 border border-[#DED8CE] bg-white"
                    >
                      <option>Mặt bàn bếp</option>
                      <option>Phòng tắm</option>
                      <option>Ốp vách</option>
                      <option>Sàn nhà</option>
                      <option>Ngoài trời</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-medium mb-1">Dòng vật liệu quan tâm</label>
                  <select
                    value={qLine}
                    onChange={(e) => setQLine(e.target.value)}
                    className="w-full px-3 py-2.5 border border-[#DED8CE] bg-white"
                  >
                    <option>Quartz Caesarstone</option>
                    <option>Đá nung kết Porcelain</option>
                    <option>Lioli</option>
                    <option>Slate Lite</option>
                    <option>Ván gỗ Egger</option>
                    <option>Chưa rõ – cần tư vấn chọn dòng</option>
                  </select>
                </div>

                <div>
                  <label className="block font-medium mb-1">
                    Chọn tối đa 3 mã màu quan tâm ({qColors.length}/3)
                  </label>
                  <div className="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto p-2 bg-white border border-[#DED8CE]">
                    {ALL_CATALOG_PRODUCTS.map((p) => {
                      const val = `${p.code} ${p.name}`;
                      const picked = qColors.includes(val);
                      return (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => toggleQuoteColor(val)}
                          className={`px-2.5 py-1 text-[11px] border cursor-pointer ${
                            picked ? 'bg-[#1F4D3A] text-white border-[#1F4D3A]' : 'bg-[#FAF8F5] border-[#DED8CE]'
                          }`}
                        >
                          {p.code} {p.name}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block font-medium mb-1">Tải tệp bản vẽ kỹ thuật (JPG / PDF)</label>
                  <label className="flex items-center gap-2 px-3 py-2.5 border border-dashed border-[#BEB7AC] bg-white cursor-pointer">
                    <Upload className="w-4 h-4 text-[#1F4D3A]" />
                    <span>{qFile || 'Chọn tệp JPG hoặc PDF từ máy...'}</span>
                    <input
                      type="file"
                      accept=".jpg,.jpeg,.png,.pdf"
                      className="hidden"
                      onChange={(e) => setQFile(e.target.files?.[0]?.name || '')}
                    />
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#1F4D3A] text-white text-xs font-medium uppercase tracking-[0.16em] cursor-pointer"
                >
                  Gửi yêu cầu đến IVH
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
};
