import React from 'react';
import { PageRoute } from '../types';
import { COMPANY_INFO } from '../data/catalogData';
import { Phone, Mail, MapPin, Factory, ArrowUpRight, FileText, Download } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: PageRoute, subParam?: string) => void;
  onOpenQuoteModal: () => void;
  onOpenSitemapModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenQuoteModal,
  onOpenSitemapModal
}) => {
  return (
    <footer className="bg-[#07221c] text-stone-300 pt-12 pb-24 md:pb-12 border-t border-emerald-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Directory Columns & Hệ thống đại lý phân phối */}
        <div className="py-10 border-b border-emerald-900/60 text-xs space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
            {/* Column 1: Brand & Overview */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded bg-[#0d3b30] flex items-center justify-center text-white font-serif-luxury font-bold text-xl tracking-wider border border-emerald-700">
                  IVH
                </div>
                <div>
                  <span className="font-serif-luxury text-lg font-bold text-white tracking-wide block">
                    INTEC VIETNAM HOLDINGS
                  </span>
                  <span className="text-[10px] tracking-widest text-emerald-400 uppercase font-semibold">
                    Thành lập 2022 · Chuẩn Gia Công Nhật Bản
                  </span>
                </div>
              </div>

              <p className="text-stone-400 leading-relaxed max-w-sm">
                Đơn vị gia công và phân phối các giải pháp đá ốp lát cao cấp: Caesarstone Quartz độc quyền, đá nung kết Porcelain khổ lớn, Lioli, đá phiến tự nhiên Slate Lite Đức và ván gỗ công nghiệp Egger.
              </p>

              <div className="pt-2 space-y-2">
                <div className="flex items-start gap-2.5 text-stone-300">
                  <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Trụ sở & Showroom:</strong> {COMPANY_INFO.officeAddress}</span>
                </div>
                <div className="flex items-start gap-2.5 text-stone-300">
                  <Factory className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span><strong>Nhà máy gia công:</strong> {COMPANY_INFO.factoryAddress}</span>
                </div>
                <div className="flex items-center gap-2.5 text-stone-300">
                  <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span><strong>Hotline cố định:</strong> <a href={`tel:${COMPANY_INFO.phoneCall}`} className="hover:text-white font-bold">{COMPANY_INFO.phoneDisplay}</a></span>
                </div>
                <div className="flex items-center gap-2.5 text-stone-300">
                  <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span><strong>Email:</strong> <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-white">{COMPANY_INFO.email}</a></span>
                </div>
              </div>
            </div>

            {/* Column 2: Danh Mục Vật Liệu */}
            <div className="space-y-3">
              <h5 className="font-bold text-white uppercase tracking-wider text-[11px] text-emerald-300">
                Vật Liệu Phân Phối
              </h5>
              <ul className="space-y-2 text-stone-400">
                <li>
                  <button 
                    onClick={() => onNavigate('products', 'Caesarstone Quartz')} 
                    className="hover:text-white transition-colors text-left flex items-center justify-between w-full cursor-pointer"
                  >
                    <span>Quartz Caesarstone</span>
                    <span className="text-[9px] bg-emerald-950 text-amber-300 px-1 py-0.5 rounded font-bold">Độc quyền</span>
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => onNavigate('products', 'Đá nung kết Porcelain')} 
                    className="hover:text-white transition-colors text-left cursor-pointer"
                  >
                    Đá nung kết Porcelain
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => onNavigate('products', 'Lioli')} 
                    className="hover:text-white transition-colors text-left cursor-pointer"
                  >
                    Lioli khổ lớn 3200x1600
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => onNavigate('products', 'Slate Lite')} 
                    className="hover:text-white transition-colors text-left cursor-pointer"
                  >
                    Slate Lite (Đá phiến Đức)
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => onNavigate('products', 'Ván gỗ Egger')} 
                    className="hover:text-white transition-colors text-left cursor-pointer"
                  >
                    Ván gỗ Egger CHLB Đức
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => onNavigate('support', 'catalog')} 
                    className="text-amber-400 hover:underline flex items-center gap-1 mt-2 font-medium cursor-pointer"
                  >
                    <Download className="w-3 h-3" />
                    <span>Tải Bảng Màu & Catalog PDF</span>
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 3: Ứng Dụng Không Gian */}
            <div className="space-y-3">
              <h5 className="font-bold text-white uppercase tracking-wider text-[11px] text-emerald-300">
                Ứng Dụng Không Gian
              </h5>
              <ul className="space-y-2 text-stone-400">
                <li>
                  <button 
                    onClick={() => onNavigate('spaces', 'mat-ban-bep')} 
                    className="hover:text-white transition-colors text-left font-medium text-emerald-200 cursor-pointer"
                  >
                    Mặt bàn bếp & Đảo bếp (Thử màu 3D)
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => onNavigate('spaces', 'phong-tam')} 
                    className="hover:text-white transition-colors text-left cursor-pointer"
                  >
                    Phòng tắm & Lavabo đúc liền
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => onNavigate('spaces', 'op-vach')} 
                    className="hover:text-white transition-colors text-left cursor-pointer"
                  >
                    Ốp vách tiêu điểm Bookmatched
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => onNavigate('spaces', 'san-nha')} 
                    className="hover:text-white transition-colors text-left cursor-pointer"
                  >
                    Sàn nhà & Cầu thang
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => onNavigate('spaces', 'ngoai-troi')} 
                    className="hover:text-white transition-colors text-left cursor-pointer"
                  >
                    Mặt tiền & Ngoại thất chịu nhiệt
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => onNavigate('projects')} 
                    className="hover:text-white transition-colors text-left text-stone-300 cursor-pointer"
                  >
                    Dự án Before & After thực tế
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 4: Về Intec & Tài Liệu Nghiệm Thu */}
            <div className="space-y-3">
              <h5 className="font-bold text-white uppercase tracking-wider text-[11px] text-emerald-300">
                Về Intec & Nghiệm Thu
              </h5>
              <ul className="space-y-2 text-stone-400">
                <li>
                  <button 
                    onClick={() => onNavigate('about')} 
                    className="hover:text-white transition-colors text-left cursor-pointer"
                  >
                    Giới thiệu Intec Vietnam Holdings
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => onNavigate('about', 'fabrication')} 
                    className="hover:text-white transition-colors text-left cursor-pointer"
                  >
                    Năng lực gia công chuẩn Nhật
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => onNavigate('about', 'careers')} 
                    className="hover:text-white transition-colors text-left cursor-pointer"
                  >
                    Cơ hội hợp tác & Tuyển dụng
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => onNavigate('support', 'warranty')} 
                    className="hover:text-white transition-colors text-left cursor-pointer"
                  >
                    Chính sách bảo hành 25 năm
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => onNavigate('support', 'faq')} 
                    className="hover:text-white transition-colors text-left cursor-pointer"
                  >
                    Câu hỏi thường gặp (FAQ)
                  </button>
                </li>
                <li>
                  <button 
                    onClick={onOpenSitemapModal} 
                    className="text-amber-400 hover:text-amber-300 font-semibold flex items-center gap-1 pt-1 cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Sơ đồ trang & 301 Wireframe</span>
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Mục Hệ Thống Đại Lý Phân Phối & Vị Trí Cửa Hàng */}
          <div className="pt-10 border-t border-emerald-900/60 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <h5 className="font-bold text-white uppercase tracking-wider text-[11px] text-emerald-300">
                  Hệ Thống Đại Lý Phân Phối &amp; Showroom Chính Hãng
                </h5>
                <p className="text-stone-400 text-xs mt-1">
                  Xem mẫu slab thực tế tỷ lệ 1:1 và nhận tư vấn kỹ thuật trực tiếp tại các điểm trưng bày ủy quyền trên toàn quốc.
                </p>
              </div>
              <button
                onClick={onOpenQuoteModal}
                className="inline-flex items-center gap-1.5 text-amber-400 hover:text-amber-300 font-semibold text-xs whitespace-nowrap cursor-pointer"
              >
                <span>Đăng ký đối tác đại lý &amp; Đặt lịch xem mẫu</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Cửa hàng 1: Flagship Showroom TP.HCM */}
              <div className="p-4 rounded-xl bg-emerald-950/60 border border-emerald-800/50 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300 bg-emerald-900/70 px-2 py-0.5 rounded">
                    Flagship Showroom · TP.HCM
                  </span>
                  <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                </div>
                <div className="font-semibold text-white text-xs">Trụ Sở &amp; Showroom Quận 7</div>
                <p className="text-stone-400 text-[11px] leading-relaxed">
                  {COMPANY_INFO.officeAddress}
                </p>
                <div className="text-[11px] text-stone-400 pt-1 border-t border-emerald-900/50 flex items-center justify-between gap-2">
                  <span>{COMPANY_INFO.showroomHours}</span>
                </div>
              </div>

              {/* Cửa hàng 2: Nhà Máy & Kho Tây Ninh */}
              <div className="p-4 rounded-xl bg-emerald-950/60 border border-emerald-800/50 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-300 bg-emerald-900/70 px-2 py-0.5 rounded">
                    Nhà Máy &amp; Tổng Kho
                  </span>
                  <Factory className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                </div>
                <div className="font-semibold text-white text-xs">Xưởng Gia Công Chuẩn Nhật</div>
                <p className="text-stone-400 text-[11px] leading-relaxed">
                  {COMPANY_INFO.factoryAddress}
                </p>
                <div className="text-[11px] text-stone-400 pt-1 border-t border-emerald-900/50">
                  Tham quan dây chuyền CNC theo lịch hẹn
                </div>
              </div>

              {/* Đại lý khu vực Miền Bắc */}
              <div className="p-4 rounded-xl bg-emerald-950/60 border border-emerald-800/50 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-stone-200 bg-emerald-900/70 px-2 py-0.5 rounded">
                    Khu Vực Miền Bắc
                  </span>
                  <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                </div>
                <div className="font-semibold text-white text-xs">Mạng Lưới Đại Lý Hà Nội</div>
                <p className="text-stone-400 text-[11px] leading-relaxed">
                  Hệ thống đối tác trưng bày Caesarstone Quartz, Porcelain &amp; Egger phục vụ Hà Nội, Hải Phòng, Quảng Ninh.
                </p>
                <div className="text-[11px] text-emerald-300 pt-1 border-t border-emerald-900/50">
                  <button
                    onClick={() => onNavigate('support', 'quote')}
                    className="hover:underline cursor-pointer"
                  >
                    Tra cứu điểm trưng bày gần nhất →
                  </button>
                </div>
              </div>

              {/* Đại lý khu vực Miền Trung */}
              <div className="p-4 rounded-xl bg-emerald-950/60 border border-emerald-800/50 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-stone-200 bg-emerald-900/70 px-2 py-0.5 rounded">
                    Khu Vực Miền Trung
                  </span>
                  <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                </div>
                <div className="font-semibold text-white text-xs">Đại Lý Đà Nẵng &amp; Nha Trang</div>
                <p className="text-stone-400 text-[11px] leading-relaxed">
                  Phân phối vật liệu dự án resort, khách sạn, biệt thự biển khu vực Đà Nẵng, Hội An, Khánh Hòa.
                </p>
                <div className="text-[11px] text-emerald-300 pt-1 border-t border-emerald-900/50">
                  <a href={`tel:${COMPANY_INFO.phoneCall}`} className="hover:underline">
                    Hotline điều phối: {COMPANY_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Micro Bar: Copyright, 301 Note, Social */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-stone-400">
          <div>
            © 2022 – 2026 INTEC VIETNAM HOLDINGS. Giữ toàn bộ quyền sở hữu trí tuệ. Bảo tồn URL cũ nền tảng WordPress bằng 301 Permanent Redirects.
          </div>
          <div className="flex items-center gap-4 text-stone-400">
            <span>Khách hàng: Căn hộ · Văn phòng · Biệt thự · Resort · Khách sạn</span>
            <span>·</span>
            <button onClick={onOpenQuoteModal} className="text-white hover:underline font-semibold cursor-pointer">
              Đăng ký nhận báo giá
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
