import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  Heart,
  ShoppingBag,
  Phone,
  Mail,
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  Building2,
  Briefcase,
} from 'lucide-react';
import {
  BRAND_LINES,
  BrandLineId,
  LanguageCode,
  SHOWROOM_CONTACT,
} from '../data/showroomData';

export type ShowroomRoute =
  | 'home'
  | 'brand-quartz'
  | 'brand-porcelain'
  | 'brand-lioli'
  | 'catalogue'
  | 'spaces'
  | 'projects'
  | 'news'
  | 'support'
  | 'about';

interface ShowroomHeaderProps {
  currentRoute: ShowroomRoute;
  language: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  onNavigate: (route: ShowroomRoute, param?: string) => void;
  onOpenSearch: () => void;
  onOpenFavourites: () => void;
  onOpenSampleCart: () => void;
  onOpenModal: (modal: 'ar' | 'where-to-buy' | 'brochures' | 'trade', param?: string) => void;
  onScrollToConsult: () => void;
  favouritesCount: number;
  sampleCartCount: number;
}

type MegaMenuKey =
  | 'brands'
  | 'catalogue'
  | 'inspiration'
  | 'visualise'
  | 'seebuy'
  | 'support'
  | null;

export const ShowroomHeader: React.FC<ShowroomHeaderProps> = ({
  currentRoute,
  language,
  onLanguageChange,
  onNavigate,
  onOpenSearch,
  onOpenFavourites,
  onOpenSampleCart,
  onOpenModal,
  onScrollToConsult,
  favouritesCount,
  sampleCartCount,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<MegaMenuKey>(null);
  const [isProOpen, setIsProOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<MegaMenuKey>('brands');

  const headerRef = useRef<HTMLDivElement>(null);
  const closeTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
        setIsProOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleMenuEnter = (key: MegaMenuKey) => {
    if (closeTimeoutRef.current) window.clearTimeout(closeTimeoutRef.current);
    setOpenMenu(key);
  };

  const handleMenuLeave = () => {
    closeTimeoutRef.current = window.setTimeout(() => {
      setOpenMenu(null);
    }, 140);
  };

  const navGo = (route: ShowroomRoute, param?: string) => {
    setOpenMenu(null);
    setMobileMenuOpen(false);
    setIsProOpen(false);
    onNavigate(route, param);
  };

  const t = {
    pro: language === 'EN' ? 'Pro' : 'Chuyên gia',
    tradeZone: language === 'EN' ? 'Trade Zone (Architects & Designers)' : 'Trade Zone (Kiến trúc sư & NTK)',
    b2bPortal: language === 'EN' ? 'B2B Contractor & Developer Portal' : 'Cổng B2B Nhà thầu & Chủ đầu tư',
    ourBrands: language === 'EN' ? 'Our Brands' : 'Thương hiệu',
    catalogue: language === 'EN' ? 'Colour Catalogue' : 'Bảng màu',
    inspiration: language === 'EN' ? 'Inspiration' : 'Cảm hứng',
    visualise: language === 'EN' ? 'Visualise' : 'Mô phỏng',
    seeBuy: language === 'EN' ? 'See & Buy' : 'Showroom & Mua hàng',
    support: language === 'EN' ? 'Support' : 'Hỗ trợ',
    about: language === 'EN' ? 'About Us' : 'Về chúng tôi',
    explore: language === 'EN' ? 'Explore' : 'Khám phá',
    allColours: language === 'EN' ? 'All Surfaces' : 'Tất cả bề mặt',
    gallery: language === 'EN' ? 'Inspiration Gallery' : 'Thư viện không gian',
    projects: language === 'EN' ? 'Architectural Projects' : 'Dự án tiêu biểu',
    blog: language === 'EN' ? 'Design Journal & Blog' : 'Tin tức & Xu hướng',
    brochures: language === 'EN' ? 'Line Brochures (PDF)' : 'Catalog theo dòng (PDF)',
    viewInRoom: language === 'EN' ? 'View in Room Configurator' : 'Phối màu trong bếp 3D',
    arExperience: language === 'EN' ? 'AR Surface Experience' : 'Trải nghiệm thực tế AR',
    showroom: language === 'EN' ? 'Flagship Showroom HCMC' : 'Showroom Quận 7 TP.HCM',
    orderSamples: language === 'EN' ? 'Order Surface Samples' : 'Đặt mẫu đá thực tế',
    whereToBuy: language === 'EN' ? 'Where to Buy & Dealers' : 'Hệ thống đại lý & Điểm bán',
    care: language === 'EN' ? 'Care & Maintenance' : 'Hướng dẫn bảo dưỡng',
    warranty: language === 'EN' ? 'Warranty by Line' : 'Bảo hành theo dòng',
    faq: language === 'EN' ? 'Technical FAQ' : 'Câu hỏi thường gặp',
    contact: language === 'EN' ? 'Consult & Request Quote' : 'Liên hệ & Báo giá',
  };

  const linesList: BrandLineId[] = ['quartz', 'porcelain', 'lioli'];

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-40 transition-all duration-300 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#E5E0D8] ${
        isScrolled ? 'shadow-[0_4px_24px_rgba(30,30,30,0.06)]' : ''
      }`}
    >
      {/* Top Utility Bar */}
      <div
        className={`border-b border-[#E8E3DA] transition-all duration-300 overflow-visible ${
          isScrolled ? 'h-0 opacity-0 pointer-events-none overflow-hidden border-b-0' : 'h-9 opacity-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between text-[11px] tracking-[0.12em] uppercase text-[#5E5954]">
          {/* Left: Pro Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setIsProOpen((prev) => !prev)}
              className="flex items-center gap-1.5 hover:text-[#1E1E1E] transition-colors py-1 cursor-pointer font-medium"
            >
              <span>{t.pro}</span>
              <ChevronDown className={`w-3 h-3 transition-transform ${isProOpen ? 'rotate-180' : ''}`} />
            </button>

            {isProOpen && (
              <div className="absolute left-0 top-full mt-1 w-64 bg-[#FAF8F5] border border-[#DED8CE] shadow-xl py-2 z-50">
                <button
                  type="button"
                  onClick={() => {
                    setIsProOpen(false);
                    onOpenModal('trade', 'trade-zone');
                  }}
                  className="w-full text-left px-4 py-2.5 hover:bg-[#EFECE6] flex items-center gap-2.5 text-[#1E1E1E] normal-case tracking-normal text-xs cursor-pointer"
                >
                  <Briefcase className="w-3.5 h-3.5 text-[#8C6B4F]" />
                  <span>{t.tradeZone}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsProOpen(false);
                    onOpenModal('trade', 'b2b-portal');
                  }}
                  className="w-full text-left px-4 py-2.5 hover:bg-[#EFECE6] flex items-center gap-2.5 text-[#1E1E1E] normal-case tracking-normal text-xs cursor-pointer"
                >
                  <Building2 className="w-3.5 h-3.5 text-[#7D8A96]" />
                  <span>{t.b2bPortal}</span>
                </button>
              </div>
            )}
          </div>

          {/* Right: Language Switch, Hotline, Contact */}
          <div className="flex items-center gap-4 sm:gap-6">
            {/* VI / EN Toggle */}
            <div className="flex items-center gap-1.5 font-medium">
              <button
                type="button"
                onClick={() => onLanguageChange('VI')}
                className={`cursor-pointer px-1 transition-colors ${
                  language === 'VI' ? 'text-[#1E1E1E] font-semibold underline underline-offset-4' : 'text-[#8A8580] hover:text-[#1E1E1E]'
                }`}
              >
                VI
              </button>
              <span className="text-[#CBC4BA]">/</span>
              <button
                type="button"
                onClick={() => onLanguageChange('EN')}
                className={`cursor-pointer px-1 transition-colors ${
                  language === 'EN' ? 'text-[#1E1E1E] font-semibold underline underline-offset-4' : 'text-[#8A8580] hover:text-[#1E1E1E]'
                }`}
              >
                EN
              </button>
            </div>

            <a
              href={SHOWROOM_CONTACT.hotlineHref}
              className="hidden sm:flex items-center gap-1.5 hover:text-[#1E1E1E] transition-colors font-medium tabular-nums"
            >
              <Phone className="w-3 h-3" />
              <span>{SHOWROOM_CONTACT.hotline}</span>
            </a>

            <button
              type="button"
              onClick={onScrollToConsult}
              aria-label={t.contact}
              title={t.contact}
              className="flex items-center gap-1.5 hover:text-[#1E1E1E] transition-colors cursor-pointer"
            >
              <Mail className="w-3.5 h-3.5" />
              <span className="hidden md:inline">{language === 'EN' ? 'Contact' : 'Liên hệ'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation Bar */}
      <div
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-300 flex items-center justify-between ${
          isScrolled ? 'h-16' : 'h-20'
        }`}
      >
        {/* Mobile Hamburger + Logo */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden p-2 -ml-2 text-[#1E1E1E] hover:bg-[#EFECE6] cursor-pointer"
            aria-label="Open navigation menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => navGo('home')}
            className="text-left group cursor-pointer"
          >
            <div className="font-display-arch text-lg sm:text-xl font-normal tracking-[0.26em] uppercase text-[#1E1E1E] leading-none">
              CAESARSTONE
            </div>
            <div className="text-[9px] tracking-[0.22em] uppercase text-[#8A8580] mt-1">
              By {SHOWROOM_CONTACT.partnerName}
            </div>
          </button>
        </div>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-7 text-[12px] uppercase tracking-[0.14em] font-normal text-[#1E1E1E]">
          {/* Our Brands */}
          <div
            onMouseEnter={() => handleMenuEnter('brands')}
            onMouseLeave={handleMenuLeave}
            className="relative py-2"
          >
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'brands' ? null : 'brands')}
              className={`flex items-center gap-1 cursor-pointer transition-colors hover:text-[#8C6B4F] ${
                currentRoute.startsWith('brand-') ? 'underline underline-offset-8 decoration-1' : ''
              }`}
            >
              <span>{t.ourBrands}</span>
              <ChevronDown className="w-3 h-3 opacity-60" />
            </button>
          </div>

          {/* Colour Catalogue */}
          <div
            onMouseEnter={() => handleMenuEnter('catalogue')}
            onMouseLeave={handleMenuLeave}
            className="relative py-2"
          >
            <button
              type="button"
              onClick={() => navGo('catalogue', 'all')}
              className={`flex items-center gap-1 cursor-pointer transition-colors hover:text-[#8C6B4F] ${
                currentRoute === 'catalogue' ? 'underline underline-offset-8 decoration-1' : ''
              }`}
            >
              <span>{t.catalogue}</span>
              <ChevronDown className="w-3 h-3 opacity-60" />
            </button>
          </div>

          {/* Inspiration */}
          <div
            onMouseEnter={() => handleMenuEnter('inspiration')}
            onMouseLeave={handleMenuLeave}
            className="relative py-2"
          >
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'inspiration' ? null : 'inspiration')}
              className={`flex items-center gap-1 cursor-pointer transition-colors hover:text-[#8C6B4F] ${
                currentRoute === 'projects' || currentRoute === 'news'
                  ? 'underline underline-offset-8 decoration-1'
                  : ''
              }`}
            >
              <span>{t.inspiration}</span>
              <ChevronDown className="w-3 h-3 opacity-60" />
            </button>
          </div>

          {/* Visualise */}
          <div
            onMouseEnter={() => handleMenuEnter('visualise')}
            onMouseLeave={handleMenuLeave}
            className="relative py-2"
          >
            <button
              type="button"
              onClick={() => navGo('spaces', 'mat-ban-bep')}
              className={`flex items-center gap-1 cursor-pointer transition-colors hover:text-[#8C6B4F] ${
                currentRoute === 'spaces' ? 'underline underline-offset-8 decoration-1' : ''
              }`}
            >
              <span>{t.visualise}</span>
              <ChevronDown className="w-3 h-3 opacity-60" />
            </button>
          </div>

          {/* See & Buy */}
          <div
            onMouseEnter={() => handleMenuEnter('seebuy')}
            onMouseLeave={handleMenuLeave}
            className="relative py-2"
          >
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'seebuy' ? null : 'seebuy')}
              className="flex items-center gap-1 cursor-pointer transition-colors hover:text-[#8C6B4F]"
            >
              <span>{t.seeBuy}</span>
              <ChevronDown className="w-3 h-3 opacity-60" />
            </button>
          </div>

          {/* Support */}
          <div
            onMouseEnter={() => handleMenuEnter('support')}
            onMouseLeave={handleMenuLeave}
            className="relative py-2"
          >
            <button
              type="button"
              onClick={() => navGo('support', 'warranty')}
              className={`flex items-center gap-1 cursor-pointer transition-colors hover:text-[#8C6B4F] ${
                currentRoute === 'support' ? 'underline underline-offset-8 decoration-1' : ''
              }`}
            >
              <span>{t.support}</span>
              <ChevronDown className="w-3 h-3 opacity-60" />
            </button>
          </div>

          {/* About Us */}
          <button
            type="button"
            onClick={() => navGo('about', 'overview')}
            className={`py-2 cursor-pointer transition-colors hover:text-[#8C6B4F] ${
              currentRoute === 'about' ? 'underline underline-offset-8 decoration-1' : ''
            }`}
          >
            {t.about}
          </button>
        </nav>

        {/* Right Action Icons: Search, Favourites, Sample Cart */}
        <div className="flex items-center gap-1 sm:gap-2">
          <button
            type="button"
            onClick={onOpenSearch}
            className="p-2.5 text-[#1E1E1E] hover:bg-[#EFECE6] transition-colors cursor-pointer"
            aria-label="Search surfaces, gallery and articles"
          >
            <Search className="w-[18px] h-[18px] stroke-[1.6]" />
          </button>

          <button
            type="button"
            onClick={onOpenFavourites}
            className="relative p-2.5 text-[#1E1E1E] hover:bg-[#EFECE6] transition-colors cursor-pointer"
            aria-label="Saved favourites"
          >
            <Heart className="w-[18px] h-[18px] stroke-[1.6]" />
            {favouritesCount > 0 && (
              <span className="absolute top-1 right-1 min-w-[16px] h-4 px-1 bg-[#1E1E1E] text-[#FAF8F5] text-[10px] font-medium flex items-center justify-center tabular-nums">
                {favouritesCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenSampleCart}
            className="relative p-2.5 text-[#1E1E1E] hover:bg-[#EFECE6] transition-colors cursor-pointer"
            aria-label="Sample cart"
          >
            <ShoppingBag className="w-[18px] h-[18px] stroke-[1.6]" />
            {sampleCartCount > 0 && (
              <span className="absolute top-1 right-1 min-w-[16px] h-4 px-1 bg-[#8C6B4F] text-[#FAF8F5] text-[10px] font-medium flex items-center justify-center tabular-nums">
                {sampleCartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Desktop Mega-Menu Panel */}
      {openMenu && (
        <div
          onMouseEnter={() => handleMenuEnter(openMenu)}
          onMouseLeave={handleMenuLeave}
          className="hidden lg:block absolute left-0 right-0 top-full bg-[#FAF8F5] border-b border-[#DCD5CA] shadow-[0_24px_48px_rgba(30,30,30,0.08)] z-50"
        >
          <div className="max-w-7xl mx-auto px-8 py-8">
            {openMenu === 'brands' && (
              <div className="grid grid-cols-3 gap-6">
                {linesList.map((lineId) => {
                  const brand = BRAND_LINES[lineId];
                  const targetRoute: ShowroomRoute =
                    lineId === 'quartz'
                      ? 'brand-quartz'
                      : lineId === 'porcelain'
                      ? 'brand-porcelain'
                      : 'brand-lioli';
                  return (
                    <div
                      key={lineId}
                      className="group border border-[#E6E0D6] bg-white hover:border-[#1E1E1E] transition-colors flex flex-col"
                    >
                      <div className="h-36 overflow-hidden relative bg-[#EAE6DF]">
                        <img
                          src={brand.heroImage}
                          alt={brand.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        <div
                          className="absolute bottom-0 left-0 right-0 h-1"
                          style={{ backgroundColor: brand.accentColor }}
                        />
                      </div>
                      <div className="p-5 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-[#8A8580]">
                            <span
                              className="w-2 h-2 inline-block"
                              style={{ backgroundColor: brand.accentColor }}
                            />
                            <span>{brand.shortLabel}</span>
                          </div>
                          <h3 className="font-display-arch text-lg font-normal text-[#1E1E1E] mt-1">
                            {brand.name}
                          </h3>
                          <p className="text-xs text-[#615D58] mt-1.5 leading-relaxed">
                            {brand.tagline[language]}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => navGo(targetRoute)}
                          className="mt-4 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#1E1E1E] font-medium hover:gap-3 transition-all cursor-pointer self-start"
                        >
                          <span>{t.explore}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {openMenu === 'catalogue' && (
              <div className="grid grid-cols-4 gap-6">
                <button
                  type="button"
                  onClick={() => navGo('catalogue', 'all')}
                  className="text-left p-5 border border-[#E5E0D8] hover:border-[#1E1E1E] bg-white transition-colors cursor-pointer"
                >
                  <div className="text-[10px] uppercase tracking-[0.2em] text-[#8A8580]">00</div>
                  <div className="font-display-arch text-base text-[#1E1E1E] mt-1">{t.allColours}</div>
                  <div className="text-xs text-[#6B6661] mt-1">
                    {language === 'EN' ? 'Compare all 3 surface lines' : 'Xem toàn bộ 3 dòng bề mặt'}
                  </div>
                </button>
                {linesList.map((lineId, i) => {
                  const brand = BRAND_LINES[lineId];
                  return (
                    <button
                      key={lineId}
                      type="button"
                      onClick={() => navGo('catalogue', lineId)}
                      className="text-left p-5 border border-[#E5E0D8] hover:border-[#1E1E1E] bg-white transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-[#8A8580]">
                        <span className="w-2 h-2" style={{ backgroundColor: brand.accentColor }} />
                        <span>0{i + 1} · {brand.shortLabel}</span>
                      </div>
                      <div className="font-display-arch text-base text-[#1E1E1E] mt-1">{brand.name}</div>
                      <div className="text-xs text-[#6B6661] mt-1 line-clamp-2">
                        {brand.tagline[language]}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            {openMenu === 'inspiration' && (
              <div className="grid grid-cols-4 gap-6">
                <button
                  type="button"
                  onClick={() => {
                    setOpenMenu(null);
                    if (currentRoute !== 'home') {
                      navGo('home');
                    }
                    setTimeout(() => {
                      document.getElementById('inspiration-gallery')?.scrollIntoView({ behavior: 'smooth' });
                    }, 120);
                  }}
                  className="text-left p-5 border border-[#E5E0D8] hover:border-[#1E1E1E] bg-white cursor-pointer"
                >
                  <div className="text-[10px] uppercase tracking-[0.2em] text-[#8A8580]">01</div>
                  <div className="font-display-arch text-base mt-1">{t.gallery}</div>
                  <div className="text-xs text-[#6B6661] mt-1">
                    {language === 'EN' ? 'Filter photography by line & room' : 'Lọc ảnh thực tế theo dòng & phòng'}
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => navGo('projects')}
                  className="text-left p-5 border border-[#E5E0D8] hover:border-[#1E1E1E] bg-white cursor-pointer"
                >
                  <div className="text-[10px] uppercase tracking-[0.2em] text-[#8A8580]">02</div>
                  <div className="font-display-arch text-base mt-1">{t.projects}</div>
                  <div className="text-xs text-[#6B6661] mt-1">
                    {language === 'EN' ? 'Residences, hospitality & commercial' : 'Biệt thự, khách sạn & thương mại'}
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => navGo('news')}
                  className="text-left p-5 border border-[#E5E0D8] hover:border-[#1E1E1E] bg-white cursor-pointer"
                >
                  <div className="text-[10px] uppercase tracking-[0.2em] text-[#8A8580]">03</div>
                  <div className="font-display-arch text-base mt-1">{t.blog}</div>
                  <div className="text-xs text-[#6B6661] mt-1">
                    {language === 'EN' ? 'Material guides & installation craft' : 'Kinh nghiệm thi công & xu hướng'}
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setOpenMenu(null);
                    onOpenModal('brochures');
                  }}
                  className="text-left p-5 border border-[#E5E0D8] hover:border-[#1E1E1E] bg-white cursor-pointer"
                >
                  <div className="text-[10px] uppercase tracking-[0.2em] text-[#8A8580]">04</div>
                  <div className="font-display-arch text-base mt-1">{t.brochures}</div>
                  <div className="text-xs text-[#6B6661] mt-1">
                    {language === 'EN' ? 'Quartz, Porcelain & Lioli Lookbooks' : 'Catalog Quartz, Porcelain & Lioli'}
                  </div>
                </button>
              </div>
            )}

            {openMenu === 'visualise' && (
              <div className="grid grid-cols-2 gap-6 max-w-3xl">
                <button
                  type="button"
                  onClick={() => navGo('spaces', 'mat-ban-bep')}
                  className="text-left p-6 border border-[#E5E0D8] hover:border-[#1E1E1E] bg-white cursor-pointer"
                >
                  <div className="text-[10px] uppercase tracking-[0.2em] text-[#8A8580]">
                    {language === 'EN' ? 'Interactive Studio' : 'Phối cảnh trực quan'}
                  </div>
                  <div className="font-display-arch text-lg mt-1">{t.viewInRoom}</div>
                  <div className="text-xs text-[#6B6661] mt-1.5">
                    {language === 'EN'
                      ? 'Preview countertop slabs and backsplashes across kitchen architecture styles.'
                      : 'Thử nghiệm phối màu mặt đảo bếp và vách tường theo phong cách nội thất.'}
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setOpenMenu(null);
                    onOpenModal('ar');
                  }}
                  className="text-left p-6 border border-[#E5E0D8] hover:border-[#1E1E1E] bg-white cursor-pointer"
                >
                  <div className="text-[10px] uppercase tracking-[0.2em] text-[#8A8580]">
                    {language === 'EN' ? 'Mobile Spatial Tool' : 'Công cụ AR trên di động'}
                  </div>
                  <div className="font-display-arch text-lg mt-1">{t.arExperience}</div>
                  <div className="text-xs text-[#6B6661] mt-1.5">
                    {language === 'EN'
                      ? 'Inspect real-scale veining on your own kitchen island or bathroom vanity.'
                      : 'Quét mã để đặt bề mặt đá tỷ lệ 1:1 trực tiếp tại công trình.'}
                  </div>
                </button>
              </div>
            )}

            {openMenu === 'seebuy' && (
              <div className="grid grid-cols-3 gap-6">
                <button
                  type="button"
                  onClick={() => {
                    setOpenMenu(null);
                    onOpenModal('where-to-buy', 'showroom');
                  }}
                  className="text-left p-5 border border-[#E5E0D8] hover:border-[#1E1E1E] bg-white cursor-pointer"
                >
                  <div className="text-[10px] uppercase tracking-[0.2em] text-[#8A8580]">District 7, HCMC</div>
                  <div className="font-display-arch text-base mt-1">{t.showroom}</div>
                  <div className="text-xs text-[#6B6661] mt-1">{SHOWROOM_CONTACT.showroomAddress}</div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setOpenMenu(null);
                    onOpenSampleCart();
                  }}
                  className="text-left p-5 border border-[#E5E0D8] hover:border-[#1E1E1E] bg-white cursor-pointer"
                >
                  <div className="text-[10px] uppercase tracking-[0.2em] text-[#8A8580]">
                    Max {SHOWROOM_CONTACT.maxSamplesPerOrder} Samples
                  </div>
                  <div className="font-display-arch text-base mt-1">{t.orderSamples}</div>
                  <div className="text-xs text-[#6B6661] mt-1">
                    {language === 'EN'
                      ? 'Curate up to 4 tactile surface samples shipped directly to your studio.'
                      : 'Chọn tối đa 4 mẫu đá thực tế giao tận văn phòng hoặc công trình.'}
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setOpenMenu(null);
                    onOpenModal('where-to-buy', 'dealers');
                  }}
                  className="text-left p-5 border border-[#E5E0D8] hover:border-[#1E1E1E] bg-white cursor-pointer"
                >
                  <div className="text-[10px] uppercase tracking-[0.2em] text-[#8A8580]">Vietnam Network</div>
                  <div className="font-display-arch text-base mt-1">{t.whereToBuy}</div>
                  <div className="text-xs text-[#6B6661] mt-1">
                    {language === 'EN'
                      ? 'Showrooms and certified fabrication partners nationwide.'
                      : 'Showroom chính hãng và đối tác gia công được chứng nhận.'}
                  </div>
                </button>
              </div>
            )}

            {openMenu === 'support' && (
              <div className="grid grid-cols-4 gap-6">
                <button
                  type="button"
                  onClick={() => navGo('support', 'care')}
                  className="text-left p-5 border border-[#E5E0D8] hover:border-[#1E1E1E] bg-white cursor-pointer"
                >
                  <div className="text-[10px] uppercase tracking-[0.2em] text-[#8A8580]">Quartz · Porcelain · Lioli</div>
                  <div className="font-display-arch text-base mt-1">{t.care}</div>
                  <div className="text-xs text-[#6B6661] mt-1">
                    {language === 'EN' ? 'Line-specific cleaning & heat guidelines' : 'Hướng dẫn vệ sinh & chịu nhiệt từng dòng'}
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => navGo('support', 'warranty')}
                  className="text-left p-5 border border-[#E5E0D8] hover:border-[#1E1E1E] bg-white cursor-pointer"
                >
                  <div className="text-[10px] uppercase tracking-[0.2em] text-[#8A8580]">Protection</div>
                  <div className="font-display-arch text-base mt-1">{t.warranty}</div>
                  <div className="text-xs text-[#6B6661] mt-1">
                    {language === 'EN' ? 'Residential & commercial warranty schedules' : 'Chính sách bảo hành nhà ở & dự án'}
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => navGo('support', 'faq')}
                  className="text-left p-5 border border-[#E5E0D8] hover:border-[#1E1E1E] bg-white cursor-pointer"
                >
                  <div className="text-[10px] uppercase tracking-[0.2em] text-[#8A8580]">Answers</div>
                  <div className="font-display-arch text-base mt-1">{t.faq}</div>
                  <div className="text-xs text-[#6B6661] mt-1">
                    {language === 'EN' ? 'Thickness, fabrication joints & lead times' : 'Độ dày, gia công mòi 45° & tiến độ'}
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setOpenMenu(null);
                    onScrollToConsult();
                  }}
                  className="text-left p-5 border border-[#1E1E1E] bg-[#1E1E1E] text-[#FAF8F5] cursor-pointer"
                >
                  <div className="text-[10px] uppercase tracking-[0.2em] text-[#B8A99A]">Showroom Team</div>
                  <div className="font-display-arch text-base mt-1">{t.contact}</div>
                  <div className="text-xs text-[#D5CFC6] mt-1">
                    {language === 'EN' ? 'Book an architectural consultation or quote' : 'Đặt lịch tư vấn hoặc yêu cầu báo giá'}
                  </div>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/45"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative w-full max-w-sm bg-[#FAF8F5] h-full overflow-y-auto p-6 flex flex-col justify-between shadow-2xl">
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-[#E5E0D8] pb-4">
                <div>
                  <div className="font-display-arch text-lg tracking-[0.24em] uppercase text-[#1E1E1E]">
                    CAESARSTONE
                  </div>
                  <div className="text-[9px] tracking-[0.18em] uppercase text-[#8A8580]">
                    {SHOWROOM_CONTACT.partnerName}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 text-[#1E1E1E] cursor-pointer"
                  aria-label="Close navigation menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-3 divide-y divide-[#E8E3DA]">
                {/* Brands */}
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setMobileExpanded(mobileExpanded === 'brands' ? null : 'brands')}
                    className="w-full flex items-center justify-between py-2 text-xs uppercase tracking-[0.16em] font-medium cursor-pointer"
                  >
                    <span>{t.ourBrands}</span>
                    <ChevronDown className={`w-4 h-4 transition-transform ${mobileExpanded === 'brands' ? 'rotate-180' : ''}`} />
                  </button>
                  {mobileExpanded === 'brands' && (
                    <div className="pl-3 pb-3 space-y-2.5">
                      {linesList.map((lineId) => {
                        const brand = BRAND_LINES[lineId];
                        const target: ShowroomRoute =
                          lineId === 'quartz'
                            ? 'brand-quartz'
                            : lineId === 'porcelain'
                            ? 'brand-porcelain'
                            : 'brand-lioli';
                        return (
                          <button
                            key={lineId}
                            type="button"
                            onClick={() => navGo(target)}
                            className="flex items-center gap-2.5 text-sm text-[#1E1E1E] py-1 cursor-pointer"
                          >
                            <span className="w-2.5 h-2.5" style={{ backgroundColor: brand.accentColor }} />
                            <span>{brand.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Direct Links */}
                <button
                  type="button"
                  onClick={() => navGo('catalogue', 'all')}
                  className="w-full text-left py-3 text-xs uppercase tracking-[0.16em] font-medium cursor-pointer block"
                >
                  {t.catalogue}
                </button>

                <button
                  type="button"
                  onClick={() => navGo('projects')}
                  className="w-full text-left py-3 text-xs uppercase tracking-[0.16em] font-medium cursor-pointer block"
                >
                  {t.projects}
                </button>

                <button
                  type="button"
                  onClick={() => navGo('spaces', 'mat-ban-bep')}
                  className="w-full text-left py-3 text-xs uppercase tracking-[0.16em] font-medium cursor-pointer block"
                >
                  {t.visualise}
                </button>

                <button
                  type="button"
                  onClick={() => navGo('news')}
                  className="w-full text-left py-3 text-xs uppercase tracking-[0.16em] font-medium cursor-pointer block"
                >
                  {t.blog}
                </button>

                <button
                  type="button"
                  onClick={() => navGo('support', 'warranty')}
                  className="w-full text-left py-3 text-xs uppercase tracking-[0.16em] font-medium cursor-pointer block"
                >
                  {t.support}
                </button>

                <button
                  type="button"
                  onClick={() => navGo('about', 'overview')}
                  className="w-full text-left py-3 text-xs uppercase tracking-[0.16em] font-medium cursor-pointer block"
                >
                  {t.about}
                </button>
              </div>
            </div>

            <div className="pt-6 border-t border-[#E5E0D8] space-y-3">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onScrollToConsult();
                }}
                className="w-full py-3 bg-[#1E1E1E] text-[#FAF8F5] text-xs uppercase tracking-[0.18em] cursor-pointer"
              >
                {t.contact}
              </button>
              <a
                href={SHOWROOM_CONTACT.hotlineHref}
                className="w-full py-2.5 border border-[#1E1E1E] text-[#1E1E1E] text-xs uppercase tracking-[0.16em] flex items-center justify-center gap-2"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>{SHOWROOM_CONTACT.hotline}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
