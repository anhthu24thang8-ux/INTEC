import React, { useState } from 'react';
import { PageRoute } from '../types';
import { COMPANY_INFO } from '../data/catalogData';
import { Phone, Search, Menu, X, ArrowRight, Layers, FileText } from 'lucide-react';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, subParam?: string) => void;
  onOpenQuoteModal: (productCode?: string) => void;
  onOpenSearchModal: () => void;
  onOpenSitemapModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
  onOpenQuoteModal,
  onOpenSearchModal,
  onOpenSitemapModal
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productsDropdownOpen, setProductsDropdownOpen] = useState(false);
  const [spacesDropdownOpen, setSpacesDropdownOpen] = useState(false);

  const navItems: { label: string; page: PageRoute; hasDropdown?: 'products' | 'spaces' }[] = [
    { label: 'Trang chủ', page: 'home' },
    { label: 'Sản phẩm', page: 'products', hasDropdown: 'products' },
    { label: 'Không gian', page: 'spaces', hasDropdown: 'spaces' },
    { label: 'Dự án', page: 'projects' },
    { label: 'Tin tức', page: 'news' },
    { label: 'Hỗ trợ', page: 'support' },
  ];

  const handleNavClick = (page: PageRoute, subParam?: string) => {
    onNavigate(page, subParam);
    setMobileMenuOpen(false);
    setProductsDropdownOpen(false);
    setSpacesDropdownOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-200 transition-all">
      {/* Top micro-bar for B2B Trust & Direct Japanese Fabrication Tag */}
      <div className="bg-[#07221c] text-stone-200 text-xs py-1.5 px-4 hidden md:block border-b border-emerald-950">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="font-medium text-emerald-300">Nhà phân phối độc quyền Caesarstone Quartz tại Việt Nam</span>
            <span className="text-stone-400">·</span>
            <span className="text-stone-300">Nhà máy gia công Tây Ninh quy chuẩn Nhật Bản</span>
          </div>
          <div className="flex items-center gap-4 text-stone-300">
            <button 
              onClick={onOpenSitemapModal}
              className="flex items-center gap-1.5 text-stone-200 hover:text-white transition-colors cursor-pointer text-xs"
              title="Xem sơ đồ trang, chuyển hướng 301 và Wireframe thiết kế"
            >
              <FileText className="w-3.5 h-3.5 text-amber-400" />
              <span className="font-medium underline underline-offset-2">Sơ đồ trang & Wireframe</span>
            </button>
            <span className="text-stone-400">·</span>
            <span>Showroom: 17A Đường số 36, P. Tân Hưng, Q.7, TP.HCM</span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar - adhering strictly to Top Bar Contract */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-6">
        {/* Zone 1: Brand Wordmark (Single line, authoritative) */}
        <button 
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-2.5 text-left group cursor-pointer focus:outline-none"
        >
          <div className="w-9 h-9 rounded bg-[#0d3b30] flex items-center justify-center text-white font-serif-luxury font-bold text-lg tracking-wider shadow-sm group-hover:bg-[#07221c] transition-colors">
            IVH
          </div>
          <div className="flex flex-col">
            <span className="font-serif-luxury text-lg md:text-xl font-bold tracking-tight text-stone-900 group-hover:text-[#0d3b30] transition-colors whitespace-nowrap">
              INTEC VIETNAM
            </span>
            <span className="text-[10px] uppercase tracking-widest text-stone-700 font-medium">
              Holdings · Stone & Wood
            </span>
          </div>
        </button>

        {/* Zone 2: Navigation Links (single-line, concise) */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-stone-700">
          {navItems.map((item) => (
            <div 
              key={item.page}
              className="relative group"
              onMouseEnter={() => {
                if (item.hasDropdown === 'products') setProductsDropdownOpen(true);
                if (item.hasDropdown === 'spaces') setSpacesDropdownOpen(true);
              }}
              onMouseLeave={() => {
                if (item.hasDropdown === 'products') setProductsDropdownOpen(false);
                if (item.hasDropdown === 'spaces') setSpacesDropdownOpen(false);
              }}
            >
              <button
                onClick={() => handleNavClick(item.page)}
                className={`py-2 whitespace-nowrap transition-colors flex items-center gap-1 cursor-pointer ${
                  currentPage === item.page
                    ? 'text-[#0d3b30] font-semibold border-b-2 border-[#0d3b30]'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                <span>{item.label}</span>
                {item.hasDropdown && (
                  <span className="text-stone-400 text-[10px]">▼</span>
                )}
              </button>

              {/* Products Mega Dropdown */}
              {item.hasDropdown === 'products' && productsDropdownOpen && (
                <div className="absolute top-full left-0 w-72 bg-white rounded-lg shadow-xl border border-stone-200 py-3 px-2 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                  <div className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-stone-600">
                    Danh mục vật liệu
                  </div>
                  <button
                    onClick={() => handleNavClick('products', 'all')}
                    className="w-full text-left px-3 py-2 text-xs font-medium text-stone-800 hover:bg-stone-50 hover:text-[#0d3b30] rounded flex items-center justify-between"
                  >
                    <span>Tất cả sản phẩm</span>
                    <ArrowRight className="w-3.5 h-3.5 text-stone-400" />
                  </button>
                  <button
                    onClick={() => handleNavClick('products', 'Caesarstone Quartz')}
                    className="w-full text-left px-3 py-2 text-xs font-medium text-stone-800 hover:bg-stone-50 hover:text-[#0d3b30] rounded flex items-center justify-between"
                  >
                    <span className="flex items-center gap-1.5">
                      Quartz Caesarstone
                      <span className="text-[10px] text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded font-bold">Độc quyền</span>
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-stone-400" />
                  </button>
                  <button
                    onClick={() => handleNavClick('products', 'Đá nung kết Porcelain')}
                    className="w-full text-left px-3 py-2 text-xs font-medium text-stone-800 hover:bg-stone-50 hover:text-[#0d3b30] rounded flex items-center justify-between"
                  >
                    <span>Đá nung kết Porcelain</span>
                    <ArrowRight className="w-3.5 h-3.5 text-stone-400" />
                  </button>
                  <button
                    onClick={() => handleNavClick('products', 'Lioli')}
                    className="w-full text-left px-3 py-2 text-xs font-medium text-stone-800 hover:bg-stone-50 hover:text-[#0d3b30] rounded flex items-center justify-between"
                  >
                    <span>Lioli khổ cực đại</span>
                    <ArrowRight className="w-3.5 h-3.5 text-stone-400" />
                  </button>
                  <button
                    onClick={() => handleNavClick('products', 'Slate Lite')}
                    className="w-full text-left px-3 py-2 text-xs font-medium text-stone-800 hover:bg-stone-50 hover:text-[#0d3b30] rounded flex items-center justify-between"
                  >
                    <span>Slate Lite (Đá phiến Đức)</span>
                    <ArrowRight className="w-3.5 h-3.5 text-stone-400" />
                  </button>
                  <button
                    onClick={() => handleNavClick('products', 'Ván gỗ Egger')}
                    className="w-full text-left px-3 py-2 text-xs font-medium text-stone-800 hover:bg-stone-50 hover:text-[#0d3b30] rounded flex items-center justify-between"
                  >
                    <span>Ván gỗ Egger CHLB Đức</span>
                    <ArrowRight className="w-3.5 h-3.5 text-stone-400" />
                  </button>
                  <div className="my-1.5 border-t border-stone-100" />
                  <button
                    onClick={() => handleNavClick('support', 'catalog')}
                    className="w-full text-left px-3 py-2 text-xs font-semibold text-[#0d3b30] hover:bg-emerald-50 rounded flex items-center justify-between"
                  >
                    <span>Bảng màu & Catalog PDF</span>
                    <span className="text-[10px] bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded">Tải về</span>
                  </button>
                </div>
              )}

              {/* Spaces Mega Dropdown */}
              {item.hasDropdown === 'spaces' && spacesDropdownOpen && (
                <div className="absolute top-full left-0 w-64 bg-white rounded-lg shadow-xl border border-stone-200 py-3 px-2 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                  <div className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-stone-600">
                    Ứng dụng không gian
                  </div>
                  <button
                    onClick={() => handleNavClick('spaces', 'mat-ban-bep')}
                    className="w-full text-left px-3 py-2 text-xs font-medium text-stone-800 hover:bg-stone-50 hover:text-[#0d3b30] rounded flex items-center justify-between"
                  >
                    <span className="font-semibold text-emerald-900">Mặt bàn bếp (Thử màu 3D)</span>
                    <span className="text-[10px] text-amber-700 bg-amber-50 px-1 py-0.5 rounded">Visualizer</span>
                  </button>
                  <button
                    onClick={() => handleNavClick('spaces', 'phong-tam')}
                    className="w-full text-left px-3 py-2 text-xs font-medium text-stone-800 hover:bg-stone-50 hover:text-[#0d3b30] rounded"
                  >
                    Phòng tắm & Lavabo
                  </button>
                  <button
                    onClick={() => handleNavClick('spaces', 'op-vach')}
                    className="w-full text-left px-3 py-2 text-xs font-medium text-stone-800 hover:bg-stone-50 hover:text-[#0d3b30] rounded"
                  >
                    Ốp vách tiêu điểm
                  </button>
                  <button
                    onClick={() => handleNavClick('spaces', 'san-nha')}
                    className="w-full text-left px-3 py-2 text-xs font-medium text-stone-800 hover:bg-stone-50 hover:text-[#0d3b30] rounded"
                  >
                    Sàn nhà & Cầu thang
                  </button>
                  <button
                    onClick={() => handleNavClick('spaces', 'ngoai-troi')}
                    className="w-full text-left px-3 py-2 text-xs font-medium text-stone-800 hover:bg-stone-50 hover:text-[#0d3b30] rounded"
                  >
                    Mặt tiền & Ngoài trời
                  </button>
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Zone 3: Actions - Search, Hotline, Primary Quote CTA */}
        <div className="flex items-center gap-3">
          {/* Color Code Search Quick Trigger */}
          <button
            onClick={onOpenSearchModal}
            className="flex items-center gap-2 px-3 py-2 text-xs font-medium text-stone-600 bg-stone-100 hover:bg-stone-200 rounded-lg transition-colors cursor-pointer"
            title="Tìm mã màu đá (ví dụ 5140, Calacatta...)"
          >
            <Search className="w-3.5 h-3.5 text-stone-500" />
            <span className="hidden xl:inline text-stone-500">Tìm mã màu...</span>
          </button>

          {/* Fixed Landline Phone on Menu */}
          <a
            href={`tel:${COMPANY_INFO.phoneCall}`}
            className="hidden md:flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-stone-800 hover:text-[#0d3b30] border border-stone-200 hover:border-[#0d3b30] rounded-lg transition-colors whitespace-nowrap shrink-0"
            title="Gọi đường dây cố định"
          >
            <Phone className="w-3.5 h-3.5 text-[#0d3b30]" />
            <span>{COMPANY_INFO.phoneDisplay}</span>
          </a>

          {/* Primary Action Button: Nhận Báo Giá */}
          <button
            onClick={() => onOpenQuoteModal()}
            className="px-4 py-2 text-xs md:text-sm font-semibold text-white bg-[#0d3b30] hover:bg-[#07221c] rounded-lg shadow-sm transition-all hover:shadow cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-1.5"
          >
            <span>Nhận Báo Giá</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-stone-600 hover:text-stone-900 rounded-lg"
            aria-label="Mở menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-stone-200 bg-white px-4 pt-3 pb-6 shadow-xl animate-in slide-in-from-top duration-200">
          <div className="flex flex-col space-y-1">
            {navItems.map((item) => (
              <button
                key={item.page}
                onClick={() => handleNavClick(item.page)}
                className={`text-left px-3 py-2.5 rounded-md text-sm font-medium ${
                  currentPage === item.page
                    ? 'bg-emerald-50 text-[#0d3b30] font-semibold'
                    : 'text-stone-700 hover:bg-stone-50'
                }`}
              >
                {item.label}
              </button>
            ))}

            <div className="pt-3 border-t border-stone-100 flex flex-col gap-2">
              <button
                onClick={() => {
                  onOpenSearchModal();
                  setMobileMenuOpen(false);
                }}
                className="flex items-center gap-2 px-3 py-2 text-sm text-stone-700 bg-stone-100 rounded-md"
              >
                <Search className="w-4 h-4 text-stone-500" />
                <span>Tìm mã màu (5140, Calacatta...)</span>
              </button>

              <button
                onClick={() => {
                  onOpenSitemapModal();
                  setMobileMenuOpen(false);
                }}
                className="flex items-center gap-2 px-3 py-2 text-sm text-[#0d3b30] bg-emerald-50 rounded-md font-medium"
              >
                <FileText className="w-4 h-4 text-[#0d3b30]" />
                <span>Sơ đồ trang, Wireframe & 301</span>
              </button>

              <a
                href={`tel:${COMPANY_INFO.phoneCall}`}
                className="flex items-center justify-center gap-2 px-3 py-2.5 text-sm font-semibold text-stone-800 border border-stone-300 rounded-md"
              >
                <Phone className="w-4 h-4 text-[#0d3b30]" />
                <span>Hotline: {COMPANY_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
