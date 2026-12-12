import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  Heart,
  ShoppingBag,
  Phone,
  ChevronDown,
  Menu,
  X,
  ArrowRight,
} from 'lucide-react';
import { PageRoute } from '../types';
import {
  FIVE_MATERIAL_LINES,
  IVH_SETTINGS,
  MaterialLineKey,
} from '../data/ivhData';

export type AppViewRoute =
  | PageRoute
  | 'line-quartz'
  | 'line-porcelain'
  | 'line-lioli'
  | 'line-slate-lite'
  | 'line-egger';

interface IvhHeaderProps {
  currentRoute: AppViewRoute;
  onNavigate: (route: AppViewRoute, param?: string) => void;
  onOpenQuote: (prefCode?: string) => void;
  onOpenSearch: () => void;
  onOpenFavourites: () => void;
  onOpenSampleBag: () => void;
  onTrackCall: () => void;
  favouritesCount: number;
  sampleBagCount: number;
}

type MegaKey = 'products' | 'spaces' | 'news' | 'support' | null;

export const IvhHeader: React.FC<IvhHeaderProps> = ({
  currentRoute,
  onNavigate,
  onOpenQuote,
  onOpenSearch,
  onOpenFavourites,
  onOpenSampleBag,
  onTrackCall,
  favouritesCount,
  sampleBagCount,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<MegaKey>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const headerRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 32);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onOutsideClick = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener('mousedown', onOutsideClick);
    return () => document.removeEventListener('mousedown', onOutsideClick);
  }, []);

  const enterMenu = (key: MegaKey) => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setOpenMenu(key);
  };

  const leaveMenu = () => {
    timerRef.current = window.setTimeout(() => setOpenMenu(null), 150);
  };

  const go = (route: AppViewRoute, param?: string) => {
    setOpenMenu(null);
    setMobileMenuOpen(false);
    onNavigate(route, param);
  };

  const lineRouteMap: Record<MaterialLineKey, AppViewRoute> = {
    quartz: 'line-quartz',
    porcelain: 'line-porcelain',
    lioli: 'line-lioli',
    'slate-lite': 'line-slate-lite',
    egger: 'line-egger',
  };

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-40 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#E5E0D8] transition-all duration-200 ${
        isScrolled ? 'shadow-[0_6px_24px_rgba(30,30,30,0.06)]' : ''
      }`}
    >
      <div
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 transition-all duration-200 ${
          isScrolled ? 'h-16' : 'h-20'
        }`}
      >
        {/* Zone 1: Brand Wordmark IVH */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden p-2 -ml-2 text-[#1E1E1E] hover:bg-[#EFECE6] cursor-pointer"
            aria-label="Mở menu điều hướng"
          >
            <Menu className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => go('home')}
            className="text-left whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="font-display-arch text-lg sm:text-xl font-medium tracking-[0.22em] text-[#1E1E1E] block leading-none">
              IVH
            </span>
            <span
              className={`text-[9px] uppercase tracking-[0.18em] text-[#8A8580] block transition-all ${
                isScrolled ? 'hidden sm:block mt-0.5' : 'mt-1'
              }`}
            >
              INTEC VIETNAM HOLDINGS
            </span>
          </button>
        </div>

        {/* Zone 2: 6 Primary Nav Items */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden lg:flex items-center gap-5 xl:gap-7 text-[13px] font-medium text-[#1E1E1E]"
        >
          {/* 1. Trang chủ */}
          <button
            type="button"
            onClick={() => go('home')}
            className={`whitespace-nowrap shrink-0 py-2 hover:text-[#1F4D3A] transition-colors cursor-pointer ${
              currentRoute === 'home' ? 'text-[#1F4D3A] underline underline-offset-8 decoration-2' : ''
            }`}
          >
            Trang chủ
          </button>

          {/* 2. Sản phẩm (Mega-menu 5 lines) */}
          <div
            onMouseEnter={() => enterMenu('products')}
            onMouseLeave={leaveMenu}
            className="relative py-2"
          >
            <button
              type="button"
              onClick={() => go('products', 'all')}
              className={`whitespace-nowrap shrink-0 flex items-center gap-1 hover:text-[#1F4D3A] transition-colors cursor-pointer ${
                currentRoute === 'products' || currentRoute.startsWith('line-')
                  ? 'text-[#1F4D3A] underline underline-offset-8 decoration-2'
                  : ''
              }`}
            >
              <span>Sản phẩm</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-60" />
            </button>
          </div>

          {/* 3. Không gian */}
          <div
            onMouseEnter={() => enterMenu('spaces')}
            onMouseLeave={leaveMenu}
            className="relative py-2"
          >
            <button
              type="button"
              onClick={() => go('spaces', 'mat-ban-bep')}
              className={`whitespace-nowrap shrink-0 flex items-center gap-1 hover:text-[#1F4D3A] transition-colors cursor-pointer ${
                currentRoute === 'spaces' ? 'text-[#1F4D3A] underline underline-offset-8 decoration-2' : ''
              }`}
            >
              <span>Không gian</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-60" />
            </button>
          </div>

          {/* 4. Dự án */}
          <button
            type="button"
            onClick={() => go('projects')}
            className={`whitespace-nowrap shrink-0 py-2 hover:text-[#1F4D3A] transition-colors cursor-pointer ${
              currentRoute === 'projects' ? 'text-[#1F4D3A] underline underline-offset-8 decoration-2' : ''
            }`}
          >
            Dự án
          </button>

          {/* 5. Tin tức */}
          <div
            onMouseEnter={() => enterMenu('news')}
            onMouseLeave={leaveMenu}
            className="relative py-2"
          >
            <button
              type="button"
              onClick={() => go('news')}
              className={`whitespace-nowrap shrink-0 flex items-center gap-1 hover:text-[#1F4D3A] transition-colors cursor-pointer ${
                currentRoute === 'news' ? 'text-[#1F4D3A] underline underline-offset-8 decoration-2' : ''
              }`}
            >
              <span>Tin tức</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-60" />
            </button>
          </div>

          {/* 6. Hỗ trợ */}
          <div
            onMouseEnter={() => enterMenu('support')}
            onMouseLeave={leaveMenu}
            className="relative py-2"
          >
            <button
              type="button"
              onClick={() => go('support', 'quote')}
              className={`whitespace-nowrap shrink-0 flex items-center gap-1 hover:text-[#1F4D3A] transition-colors cursor-pointer ${
                currentRoute === 'support' ? 'text-[#1F4D3A] underline underline-offset-8 decoration-2' : ''
              }`}
            >
              <span>Hỗ trợ</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-60" />
            </button>
          </div>
        </nav>

        {/* Zone 3: Fixed Hotline + Nhận báo giá + Search / Favourites / Sample Bag */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <a
            href={IVH_SETTINGS.hotlineHref}
            onClick={onTrackCall}
            className="hidden xl:flex items-center gap-1.5 text-xs font-medium text-[#1E1E1E] hover:text-[#1F4D3A] whitespace-nowrap tabular-nums pr-1"
          >
            <Phone className="w-3.5 h-3.5 text-[#1F4D3A]" />
            <span>{IVH_SETTINGS.hotline}</span>
          </a>

          <button
            type="button"
            onClick={() => onOpenQuote()}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 bg-[#1F4D3A] text-[#FAF8F5] text-xs font-medium uppercase tracking-[0.12em] hover:bg-[#16382A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Nhận báo giá
          </button>

          <button
            type="button"
            onClick={onOpenSearch}
            className="p-2 text-[#1E1E1E] hover:bg-[#EFECE6] transition-colors cursor-pointer"
            aria-label="Tìm kiếm theo mã màu, dự án hoặc bài viết"
          >
            <Search className="w-[18px] h-[18px]" />
          </button>

          <button
            type="button"
            onClick={onOpenFavourites}
            className="relative p-2 text-[#1E1E1E] hover:bg-[#EFECE6] transition-colors cursor-pointer"
            aria-label="Danh sách mẫu yêu thích"
          >
            <Heart className="w-[18px] h-[18px]" />
            {favouritesCount > 0 && (
              <span className="absolute top-0.5 right-0.5 min-w-[16px] h-4 px-1 bg-[#1E1E1E] text-[#FAF8F5] text-[10px] font-medium flex items-center justify-center tabular-nums">
                {favouritesCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenSampleBag}
            className="relative p-2 text-[#1E1E1E] hover:bg-[#EFECE6] transition-colors cursor-pointer"
            aria-label="Giỏ mẫu đá thực tế"
          >
            <ShoppingBag className="w-[18px] h-[18px]" />
            {sampleBagCount > 0 && (
              <span className="absolute top-0.5 right-0.5 min-w-[16px] h-4 px-1 bg-[#1F4D3A] text-[#FAF8F5] text-[10px] font-medium flex items-center justify-center tabular-nums">
                {sampleBagCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Desktop Mega-Menus */}
      {openMenu && (
        <div
          onMouseEnter={() => enterMenu(openMenu)}
          onMouseLeave={leaveMenu}
          className="hidden lg:block absolute left-0 right-0 top-full bg-[#FAF8F5] border-b border-[#DCD5CA] shadow-[0_24px_48px_rgba(30,30,30,0.1)] z-50"
        >
          <div className="max-w-7xl mx-auto px-8 py-8">
            {openMenu === 'products' && (
              <div className="space-y-5">
                <div className="flex items-center justify-between border-b border-[#E5E0D8] pb-3">
                  <div className="text-xs uppercase tracking-[0.16em] text-[#8A8580]">
                    5 Dòng Vật Liệu Chủ Lực Tại IVH
                  </div>
                  <div className="flex items-center gap-4 text-xs font-medium">
                    <button
                      type="button"
                      onClick={() => go('products', 'all')}
                      className="text-[#1F4D3A] hover:underline cursor-pointer"
                    >
                      Xem tất cả sản phẩm
                    </button>
                    <span className="text-[#CFC9BF]">·</span>
                    <button
                      type="button"
                      onClick={() => go('support', 'catalog')}
                      className="text-[#1E1E1E] hover:underline cursor-pointer"
                    >
                      Bảng màu &amp; Tải catalog
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-5 gap-4">
                  {FIVE_MATERIAL_LINES.map((line) => (
                    <div
                      key={line.key}
                      className="group bg-white border border-[#E5E0D8] hover:border-[#1E1E1E] transition-colors flex flex-col justify-between"
                    >
                      <div>
                        <div className="h-28 overflow-hidden relative bg-[#EAE5DD]">
                          <img
                            src={line.heroImage}
                            alt={line.displayName}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div
                            className="absolute bottom-0 left-0 right-0 h-1"
                            style={{ backgroundColor: line.accentColor }}
                          />
                        </div>
                        <div className="p-3.5">
                          <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.14em] text-[#8A8580]">
                            <span className="w-2 h-2" style={{ backgroundColor: line.accentColor }} />
                            <span>{line.shortName}</span>
                          </div>
                          <h3 className="font-display-arch text-sm font-medium text-[#1E1E1E] mt-1">
                            {line.displayName}
                          </h3>
                          <p className="text-[11px] text-[#5E5954] mt-1 line-clamp-2 leading-relaxed">
                            {line.intro}
                          </p>
                        </div>
                      </div>
                      <div className="px-3.5 pb-3.5">
                        <button
                          type="button"
                          onClick={() => go(lineRouteMap[line.key])}
                          className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] font-medium text-[#1F4D3A] hover:gap-2.5 transition-all cursor-pointer"
                        >
                          <span>Khám phá</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {openMenu === 'spaces' && (
              <div className="grid grid-cols-5 gap-4">
                {[
                  { slug: 'mat-ban-bep', title: 'Mặt bàn bếp', desc: 'Đảo bếp mòi 45° & công cụ thử màu 4 phong cách' },
                  { slug: 'phong-tam', title: 'Phòng tắm', desc: 'Lavabo liền khối & vách chống ẩm mốc' },
                  { slug: 'op-vach', title: 'Ốp vách', desc: 'Vách Bookmatched khổ lớn & cột uốn cong' },
                  { slug: 'san-nha', title: 'Sàn nhà', desc: 'Sảnh đón, cầu thang chống trượt chuẩn Nhật' },
                  { slug: 'ngoai-troi', title: 'Ngoài trời', desc: 'Mặt dựng & khu bếp BBQ kháng tia UV' },
                ].map((sp) => (
                  <button
                    key={sp.slug}
                    type="button"
                    onClick={() => go('spaces', sp.slug)}
                    className="text-left p-4 bg-white border border-[#E5E0D8] hover:border-[#1F4D3A] transition-colors cursor-pointer"
                  >
                    <div className="font-display-arch text-sm font-medium text-[#1E1E1E]">{sp.title}</div>
                    <div className="text-xs text-[#6B6661] mt-1 leading-relaxed">{sp.desc}</div>
                  </button>
                ))}
              </div>
            )}

            {openMenu === 'news' && (
              <div className="grid grid-cols-4 gap-4">
                {[
                  { cat: 'Tin ngành', desc: 'Cập nhật thị trường vật liệu kiến trúc cao cấp' },
                  { cat: 'Khai trương showroom & sự kiện', desc: 'Sự kiện tại Showroom 17A Đường số 36, Q.7' },
                  { cat: 'Kinh nghiệm thi công', desc: 'Kỹ thuật cắt CNC 5 trục và ghép mòi 45° chuẩn Nhật' },
                  { cat: 'Xu hướng thiết kế', desc: 'Phối ghép đá thạch anh, nung kết và ván gỗ Egger' },
                ].map((item) => (
                  <button
                    key={item.cat}
                    type="button"
                    onClick={() => go('news', item.cat)}
                    className="text-left p-4 bg-white border border-[#E5E0D8] hover:border-[#1F4D3A] transition-colors cursor-pointer"
                  >
                    <div className="font-display-arch text-sm font-medium text-[#1E1E1E]">{item.cat}</div>
                    <div className="text-xs text-[#6B6661] mt-1 leading-relaxed">{item.desc}</div>
                  </button>
                ))}
              </div>
            )}

            {openMenu === 'support' && (
              <div className="grid grid-cols-5 gap-4">
                {[
                  { tab: 'warranty', title: 'Bảo hành', desc: 'Điều kiện bảo hành theo từng dòng vật liệu' },
                  { tab: 'maintenance', title: 'Hướng dẫn bảo dưỡng', desc: 'Quy cách vệ sinh riêng cho 5 dòng bề mặt' },
                  { tab: 'faq', title: 'FAQ Kỹ thuật', desc: 'Giải đáp thi công, thời gian giao hàng & chọn đá' },
                  { tab: 'catalog', title: 'Tải catalog', desc: 'Tài liệu thông số PDF theo từng dòng sản phẩm' },
                  { tab: 'quote', title: 'Liên hệ & Báo giá', desc: 'Gửi bản vẽ & đặt lịch xem mẫu tại Showroom' },
                ].map((sup) => (
                  <button
                    key={sup.tab}
                    type="button"
                    onClick={() => go('support', sup.tab)}
                    className="text-left p-4 bg-white border border-[#E5E0D8] hover:border-[#1F4D3A] transition-colors cursor-pointer"
                  >
                    <div className="font-display-arch text-sm font-medium text-[#1E1E1E]">{sup.title}</div>
                    <div className="text-xs text-[#6B6661] mt-1 leading-relaxed">{sup.desc}</div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-black/45" onClick={() => setMobileMenuOpen(false)} />
          <div className="relative w-full max-w-sm bg-[#FAF8F5] h-full overflow-y-auto p-6 flex flex-col justify-between shadow-2xl">
            <div className="space-y-5">
              <div className="flex items-center justify-between border-b border-[#E5E0D8] pb-4">
                <div>
                  <div className="font-display-arch text-lg font-medium tracking-[0.22em]">IVH</div>
                  <div className="text-[10px] uppercase tracking-[0.16em] text-[#8A8580]">
                    INTEC VIETNAM HOLDINGS
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 cursor-pointer"
                  aria-label="Đóng menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-1 divide-y divide-[#EAE5DD] text-sm font-medium">
                <button type="button" onClick={() => go('home')} className="w-full text-left py-3 cursor-pointer">
                  Trang chủ
                </button>
                <div className="py-3 space-y-2">
                  <button type="button" onClick={() => go('products', 'all')} className="w-full text-left font-semibold cursor-pointer">
                    Sản phẩm (Tất cả)
                  </button>
                  <div className="pl-3 space-y-2 text-xs text-[#4C4742]">
                    {FIVE_MATERIAL_LINES.map((line) => (
                      <button
                        key={line.key}
                        type="button"
                        onClick={() => go(lineRouteMap[line.key])}
                        className="flex items-center gap-2 py-1 cursor-pointer"
                      >
                        <span className="w-2 h-2" style={{ backgroundColor: line.accentColor }} />
                        <span>{line.displayName}</span>
                      </button>
                    ))}
                  </div>
                </div>
                <button type="button" onClick={() => go('spaces', 'mat-ban-bep')} className="w-full text-left py-3 cursor-pointer">
                  Không gian
                </button>
                <button type="button" onClick={() => go('projects')} className="w-full text-left py-3 cursor-pointer">
                  Dự án
                </button>
                <button type="button" onClick={() => go('news')} className="w-full text-left py-3 cursor-pointer">
                  Tin tức
                </button>
                <button type="button" onClick={() => go('support', 'quote')} className="w-full text-left py-3 cursor-pointer">
                  Hỗ trợ &amp; Báo giá
                </button>
                <button type="button" onClick={() => go('about', 'overview')} className="w-full text-left py-3 text-[#1F4D3A] cursor-pointer">
                  Về Intec (Giới thiệu &amp; Gia công)
                </button>
              </div>
            </div>

            <div className="pt-6 border-t border-[#E5E0D8] space-y-2.5">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenQuote();
                }}
                className="w-full py-3 bg-[#1F4D3A] text-[#FAF8F5] text-xs uppercase tracking-[0.16em] cursor-pointer"
              >
                Nhận báo giá
              </button>
              <a
                href={IVH_SETTINGS.hotlineHref}
                onClick={onTrackCall}
                className="w-full py-2.5 border border-[#1E1E1E] text-xs flex items-center justify-center gap-2 tabular-nums"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>{IVH_SETTINGS.hotline}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
