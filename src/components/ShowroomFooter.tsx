import React from 'react';
import { Phone, MapPin, Mail, ArrowUpRight } from 'lucide-react';
import {
  BRAND_LINES,
  LanguageCode,
  SHOWROOM_CONTACT,
} from '../data/showroomData';
import { ShowroomRoute } from './ShowroomHeader';

interface ShowroomFooterProps {
  language: LanguageCode;
  onNavigate: (route: ShowroomRoute, param?: string) => void;
  onOpenModal: (modal: 'ar' | 'where-to-buy' | 'brochures' | 'trade', param?: string) => void;
  onScrollToConsult: () => void;
}

export const ShowroomFooter: React.FC<ShowroomFooterProps> = ({
  language,
  onNavigate,
  onOpenModal,
  onScrollToConsult,
}) => {
  return (
    <footer className="bg-[#1E1E1E] text-[#E6E1D9] border-t border-[#33302B] pb-20 lg:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Identity & Address */}
          <div className="lg:col-span-4 space-y-4">
            <div>
              <div className="font-display-arch text-2xl tracking-[0.26em] uppercase text-white">
                CAESARSTONE
              </div>
              <div className="text-[10px] tracking-[0.22em] uppercase text-[#B8A99A] mt-1">
                Showroom & Distributor · {SHOWROOM_CONTACT.partnerName}
              </div>
            </div>
            <p className="text-xs text-[#A8A29A] leading-relaxed max-w-sm">
              {language === 'EN'
                ? 'Architectural surfaces gallery featuring Caesarstone Quartz, Caesarstone Porcelain, and Lioli large-format slabs—backed by Japanese-standard CNC fabrication.'
                : 'Không gian trưng bày bề mặt kiến trúc Caesarstone Quartz, Caesarstone Porcelain và tấm khổ lớn Lioli — gia công chuẩn xác theo quy trình Nhật Bản.'}
            </p>
            <div className="space-y-2 pt-2 text-xs text-[#CFC9C0]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#B8A99A] shrink-0 mt-0.5" />
                <span>{SHOWROOM_CONTACT.showroomAddress}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#B8A99A] shrink-0" />
                <a href={SHOWROOM_CONTACT.hotlineHref} className="hover:text-white tabular-nums">
                  {SHOWROOM_CONTACT.hotline}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#B8A99A] shrink-0" />
                <span>{SHOWROOM_CONTACT.email}</span>
              </div>
            </div>
          </div>

          {/* Our Brands */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-[11px] uppercase tracking-[0.2em] text-[#8A8580]">
              {language === 'EN' ? 'Our Brands' : 'Thương hiệu'}
            </h3>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('brand-quartz')}
                  className="flex items-center gap-2 hover:text-white cursor-pointer"
                >
                  <span className="w-2 h-2" style={{ backgroundColor: BRAND_LINES.quartz.accentColor }} />
                  <span>Caesarstone Quartz</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('brand-porcelain')}
                  className="flex items-center gap-2 hover:text-white cursor-pointer"
                >
                  <span className="w-2 h-2" style={{ backgroundColor: BRAND_LINES.porcelain.accentColor }} />
                  <span>Caesarstone Porcelain</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('brand-lioli')}
                  className="flex items-center gap-2 hover:text-white cursor-pointer"
                >
                  <span className="w-2 h-2" style={{ backgroundColor: BRAND_LINES.lioli.accentColor }} />
                  <span>Lioli Large-Format</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Explore & Tools */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-[11px] uppercase tracking-[0.2em] text-[#8A8580]">
              {language === 'EN' ? 'Catalogue & Tools' : 'Danh mục & Công cụ'}
            </h3>
            <ul className="space-y-2.5 text-xs text-[#CFC9C0]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('catalogue', 'all')}
                  className="hover:text-white cursor-pointer"
                >
                  {language === 'EN' ? 'Full Colour Catalogue' : 'Bảng màu toàn hệ thống'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('spaces', 'mat-ban-bep')}
                  className="hover:text-white cursor-pointer"
                >
                  {language === 'EN' ? 'View in Room Configurator' : 'Phối màu không gian bếp'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('projects')}
                  className="hover:text-white cursor-pointer"
                >
                  {language === 'EN' ? 'Architectural Projects' : 'Dự án tiêu biểu'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('news')}
                  className="hover:text-white cursor-pointer"
                >
                  {language === 'EN' ? 'Editorial Journal & Guides' : 'Tin tức & Kinh nghiệm'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal('brochures')}
                  className="hover:text-white cursor-pointer"
                >
                  {language === 'EN' ? 'Download Line Brochures' : 'Tải Catalog PDF'}
                </button>
              </li>
            </ul>
          </div>

          {/* Support & About */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-[11px] uppercase tracking-[0.2em] text-[#8A8580]">
              {language === 'EN' ? 'Support & Showroom' : 'Hỗ trợ & Doanh nghiệp'}
            </h3>
            <ul className="space-y-2.5 text-xs text-[#CFC9C0]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('support', 'warranty')}
                  className="hover:text-white cursor-pointer"
                >
                  {language === 'EN' ? 'Warranty by Surface Line' : 'Bảo hành theo dòng đá'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('support', 'care')}
                  className="hover:text-white cursor-pointer"
                >
                  {language === 'EN' ? 'Care & Maintenance' : 'Hướng dẫn bảo dưỡng'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('support', 'faq')}
                  className="hover:text-white cursor-pointer"
                >
                  {language === 'EN' ? 'Technical FAQ' : 'Câu hỏi thường gặp'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about', 'overview')}
                  className="hover:text-white cursor-pointer"
                >
                  {language === 'EN' ? 'About Us & 3D Company Profile' : 'Về IVH & Hồ sơ năng lực 3D'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onScrollToConsult}
                  className="text-[#B8A99A] hover:text-white inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>{language === 'EN' ? 'Book Consultation' : 'Đặt lịch tư vấn'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Social Links */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] text-[#8A8580]">
          <div>
            © {new Date().getFullYear()} {SHOWROOM_CONTACT.partnerName} · Authorized Caesarstone &amp; Lioli Surfaces Showroom.
          </div>

          <div className="flex items-center gap-5 uppercase tracking-[0.16em]">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors"
            >
              Facebook
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors"
            >
              Instagram
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors"
            >
              YouTube
            </a>
            <a
              href="https://zalo.me"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors"
            >
              Zalo
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
