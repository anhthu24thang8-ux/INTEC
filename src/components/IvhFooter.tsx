import React, { useState, useEffect } from 'react';
import { Phone, MapPin, Mail, Network, Shield, Cookie, X } from 'lucide-react';
import { FIVE_MATERIAL_LINES, IVH_SETTINGS, MaterialLineKey } from '../data/ivhData';
import { AppViewRoute } from './IvhHeader';

interface IvhFooterProps {
  onNavigate: (route: AppViewRoute, param?: string) => void;
  onOpenQuote: () => void;
  onOpenSitemap: () => void;
  onTrackCall: () => void;
}

export const IvhFooter: React.FC<IvhFooterProps> = ({
  onNavigate,
  onOpenQuote,
  onOpenSitemap,
  onTrackCall,
}) => {
  const [policyModal, setPolicyModal] = useState<'privacy' | 'terms' | null>(null);

  const lineRouteMap: Record<MaterialLineKey, AppViewRoute> = {
    quartz: 'line-quartz',
    porcelain: 'line-porcelain',
    lioli: 'line-lioli',
    'slate-lite': 'line-slate-lite',
    egger: 'line-egger',
  };

  return (
    <>
      <footer className="bg-[#1E1E1E] text-[#E6E1D9] border-t border-[#33302B] pb-20 lg:pb-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-12 border-b border-white/10">
            {/* Brand + Addresses */}
            <div className="lg:col-span-4 space-y-4">
              <div>
                <div className="font-display-arch text-2xl font-medium tracking-[0.22em] text-white">
                  IVH
                </div>
                <div className="text-[10px] uppercase tracking-[0.18em] text-[#B8A99A] mt-1">
                  INTEC VIETNAM HOLDINGS · Thành lập 2022
                </div>
              </div>
              <p className="text-xs text-[#A8A29A] leading-relaxed">
                Nhà phân phối độc quyền đá thạch anh Caesarstone tại Việt Nam và đơn vị gia công bề mặt chuẩn Nhật Bản cho các dự án căn hộ, văn phòng, cửa hàng, resort, khách sạn và nhà hàng.
              </p>

              <div className="space-y-2 text-xs text-[#D5CFC6] pt-1">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#B8A99A] shrink-0 mt-0.5" />
                  <span>
                    <strong>Showroom &amp; Văn phòng:</strong> {IVH_SETTINGS.officeAddress}
                  </span>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#7D8A96] shrink-0 mt-0.5" />
                  <span>
                    <strong>Nhà máy gia công:</strong> {IVH_SETTINGS.factoryAddress}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#1F4D3A] shrink-0" />
                  <a href={IVH_SETTINGS.hotlineHref} onClick={onTrackCall} className="hover:text-white tabular-nums">
                    {IVH_SETTINGS.hotline}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#B8A99A] shrink-0" />
                  <span>{IVH_SETTINGS.email}</span>
                </div>
              </div>
            </div>

            {/* Sản phẩm (5 dòng) */}
            <div className="lg:col-span-2 space-y-3">
              <h3 className="text-[11px] uppercase tracking-[0.18em] text-[#8A8580]">Sản phẩm</h3>
              <ul className="space-y-2 text-xs">
                {FIVE_MATERIAL_LINES.map((line) => (
                  <li key={line.key}>
                    <button
                      type="button"
                      onClick={() => onNavigate(lineRouteMap[line.key])}
                      className="flex items-center gap-2 hover:text-white cursor-pointer text-left"
                    >
                      <span className="w-2 h-2 shrink-0" style={{ backgroundColor: line.accentColor }} />
                      <span>{line.displayName}</span>
                    </button>
                  </li>
                ))}
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('products', 'all')}
                    className="text-[#B8A99A] hover:text-white cursor-pointer pt-1"
                  >
                    Bảng màu &amp; Catalog
                  </button>
                </li>
              </ul>
            </div>

            {/* Không gian & Dự án */}
            <div className="lg:col-span-2 space-y-3">
              <h3 className="text-[11px] uppercase tracking-[0.18em] text-[#8A8580]">Không gian &amp; Dự án</h3>
              <ul className="space-y-2 text-xs text-[#CFC9C0]">
                <li>
                  <button type="button" onClick={() => onNavigate('spaces', 'mat-ban-bep')} className="hover:text-white cursor-pointer">
                    Mặt bàn bếp
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onNavigate('spaces', 'phong-tam')} className="hover:text-white cursor-pointer">
                    Phòng tắm
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onNavigate('spaces', 'op-vach')} className="hover:text-white cursor-pointer">
                    Ốp vách
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onNavigate('spaces', 'san-nha')} className="hover:text-white cursor-pointer">
                    Sàn nhà
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onNavigate('spaces', 'ngoai-troi')} className="hover:text-white cursor-pointer">
                    Ngoài trời
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onNavigate('projects')} className="hover:text-white text-[#B8A99A] cursor-pointer pt-1">
                    Danh sách dự án
                  </button>
                </li>
              </ul>
            </div>

            {/* Hỗ trợ */}
            <div className="lg:col-span-2 space-y-3">
              <h3 className="text-[11px] uppercase tracking-[0.18em] text-[#8A8580]">Hỗ trợ</h3>
              <ul className="space-y-2 text-xs text-[#CFC9C0]">
                <li>
                  <button type="button" onClick={() => onNavigate('support', 'warranty')} className="hover:text-white cursor-pointer">
                    Bảo hành theo dòng
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onNavigate('support', 'maintenance')} className="hover:text-white cursor-pointer">
                    Hướng dẫn bảo dưỡng
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onNavigate('support', 'faq')} className="hover:text-white cursor-pointer">
                    Câu hỏi thường gặp (FAQ)
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onNavigate('support', 'catalog')} className="hover:text-white cursor-pointer">
                    Tải catalog PDF
                  </button>
                </li>
                <li>
                  <button type="button" onClick={onOpenQuote} className="hover:text-white text-[#B8A99A] cursor-pointer">
                    Liên hệ &amp; Báo giá
                  </button>
                </li>
              </ul>
            </div>

            {/* Về Intec */}
            <div className="lg:col-span-2 space-y-3">
              <h3 className="text-[11px] uppercase tracking-[0.18em] text-[#8A8580]">Về Intec</h3>
              <ul className="space-y-2 text-xs text-[#CFC9C0]">
                <li>
                  <button type="button" onClick={() => onNavigate('about', 'overview')} className="hover:text-white cursor-pointer">
                    Giới thiệu IVH (2022)
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onNavigate('about', 'factory')} className="hover:text-white cursor-pointer">
                    Năng lực gia công Nhật Bản
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onNavigate('about', 'careers')} className="hover:text-white cursor-pointer">
                    Tuyển dụng
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenSitemap}
                    className="inline-flex items-center gap-1.5 text-[#B8A99A] hover:text-white cursor-pointer pt-1"
                  >
                    <Network className="w-3.5 h-3.5" />
                    <span>Sơ đồ trang, 301 &amp; XML</span>
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar: Copyright, Social Links [Cần xác nhận], Policies */}
          <div className="pt-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 text-[11px] text-[#8A8580]">
            <div>
              © {new Date().getFullYear()} INTEC VIETNAM HOLDINGS (IVH). Cấu trúc đa ngôn ngữ sẵn sàng mở rộng bản tiếng Anh (EN).
            </div>

            <div className="flex flex-wrap items-center gap-4">
              {IVH_SETTINGS.socialLinks.map((soc) => (
                <a
                  key={soc.name}
                  href={soc.url}
                  onClick={(e) => {
                    if (soc.url.startsWith('#')) e.preventDefault();
                  }}
                  className="hover:text-white transition-colors"
                >
                  {soc.name} <span className="opacity-70">{soc.note}</span>
                </a>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setPolicyModal('privacy')}
                className="hover:text-white cursor-pointer"
              >
                Chính sách bảo mật
              </button>
              <button
                type="button"
                onClick={() => setPolicyModal('terms')}
                className="hover:text-white cursor-pointer"
              >
                Điều khoản sử dụng
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Privacy & Terms Modal */}
      {policyModal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-[#FAF8F5] w-full max-w-lg border border-[#1E1E1E] p-6 space-y-4 text-xs text-[#4C4742]">
            <div className="flex items-center justify-between border-b border-[#DED8CE] pb-3">
              <span className="flex items-center gap-2 font-display-arch text-base font-medium text-[#1E1E1E]">
                <Shield className="w-4 h-4 text-[#1F4D3A]" />
                {policyModal === 'privacy' ? 'Chính Sách Bảo Mật Thông Tin' : 'Điều Khoản Sử Dụng Website'}
              </span>
              <button type="button" onClick={() => setPolicyModal(null)} className="cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="leading-relaxed">
              {policyModal === 'privacy'
                ? 'Thông tin liên hệ, số điện thoại, địa chỉ và tệp bản vẽ quý khách gửi qua biểu mẫu báo giá hoặc giỏ mẫu được INTEC VIETNAM HOLDINGS sử dụng duy nhất cho mục đích tư vấn kỹ thuật và lập dự toán công trình. [Cần xác nhận văn bản pháp lý đầy đủ từ IVH]'
                : 'Hình ảnh bề mặt đá và ván gỗ trên website mang tính chất tham khảo một phần tấm slab. Vui lòng đối chiếu mẫu thực tế tại Showroom 17A Đường số 36, P. Tân Hưng, TP.HCM trước khi xác nhận đặt hàng. [Cần xác nhận điều khoản chi tiết từ IVH]'}
            </p>
            <button
              type="button"
              onClick={() => setPolicyModal(null)}
              className="px-4 py-2 bg-[#1F4D3A] text-white cursor-pointer"
            >
              Đóng
            </button>
          </div>
        </div>
      )}
    </>
  );
};

interface IvhCookieBannerProps {
  onConsentSaved?: () => void;
}

export const IvhCookieBanner: React.FC<IvhCookieBannerProps> = ({ onConsentSaved }) => {
  const [visible, setVisible] = useState(false);
  const [customOpen, setCustomOpen] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(true);

  useEffect(() => {
    try {
      if (!window.localStorage.getItem('ivh_cookie_pref_v2')) {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  const saveConsent = (mode: string) => {
    try {
      window.localStorage.setItem('ivh_cookie_pref_v2', mode);
    } catch {
      // Ignore storage error
    }
    setVisible(false);
    setCustomOpen(false);
    onConsentSaved?.();
  };

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Tùy chọn Cookie"
      className="fixed bottom-16 lg:bottom-4 right-4 left-4 sm:left-auto sm:max-w-md z-40 bg-[#FAF8F5] border border-[#1E1E1E] shadow-2xl p-5 space-y-3"
    >
      <div className="flex items-center gap-2 text-xs font-medium text-[#1E1E1E]">
        <Cookie className="w-4 h-4 text-[#1F4D3A]" />
        <span>Thông báo Cookie &amp; Đo lường trải nghiệm</span>
      </div>
      <p className="text-xs text-[#5E5954] leading-relaxed">
        Chúng tôi dùng cookie thiết yếu để lưu danh sách Yêu thích và Giỏ mẫu ngay trên trình duyệt của bạn.
      </p>

      {customOpen && (
        <div className="bg-white border border-[#DED8CE] p-3 space-y-2 text-xs">
          <label className="flex items-center justify-between">
            <span>Cookie thiết yếu (Giỏ mẫu &amp; Yêu thích)</span>
            <span className="text-[#1F4D3A] font-medium">Luôn bật</span>
          </label>
          <label className="flex items-center justify-between cursor-pointer">
            <span>Đo lường chuyển đổi (Báo giá, Gọi, Zalo)</span>
            <input
              type="checkbox"
              checked={analyticsEnabled}
              onChange={(e) => setAnalyticsEnabled(e.target.checked)}
            />
          </label>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2 pt-1">
        <button
          type="button"
          onClick={() => saveConsent('all')}
          className="px-3.5 py-2 bg-[#1F4D3A] text-white text-xs font-medium cursor-pointer"
        >
          Đồng ý tất cả
        </button>
        <button
          type="button"
          onClick={() => saveConsent('essential')}
          className="px-3.5 py-2 border border-[#1E1E1E] text-[#1E1E1E] text-xs cursor-pointer"
        >
          Chỉ cần thiết
        </button>
        {!customOpen ? (
          <button
            type="button"
            onClick={() => setCustomOpen(true)}
            className="px-3 py-2 text-xs text-[#5E5954] hover:text-[#1E1E1E] underline cursor-pointer"
          >
            Tùy chỉnh
          </button>
        ) : (
          <button
            type="button"
            onClick={() => saveConsent(analyticsEnabled ? 'custom-all' : 'custom-essential')}
            className="px-3 py-2 text-xs font-medium text-[#1F4D3A] underline cursor-pointer"
          >
            Lưu tùy chỉnh
          </button>
        )}
      </div>
    </div>
  );
};
