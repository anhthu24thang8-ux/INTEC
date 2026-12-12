import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  Shield,
  Flame,
  Maximize2,
  Feather,
  Leaf,
  MapPin,
  Wrench,
  Layers,
  Grid,
  Play,
  ShieldCheck,
  Clock,
  BookOpen,
  Phone,
  CheckCircle2,
  Building2,
} from 'lucide-react';
import { ProductItem } from '../types';
import {
  FIVE_MATERIAL_LINES,
  IVH_SETTINGS,
  MaterialLineKey,
} from '../data/ivhData';
import { ARTICLES_DATA, PROJECTS_DATA, SPACES_DATA } from '../data/catalogData';
import { AppViewRoute } from './IvhHeader';

interface IvhHomeViewProps {
  onNavigate: (route: AppViewRoute, param?: string) => void;
  onSelectProduct: (product: ProductItem) => void;
  onOpenQuote: (prefCode?: string) => void;
  onOpenSampleBag: () => void;
  onAddSample: (productId: string) => void;
  onToggleCompare: (productId: string) => void;
  onToggleFavourite: (productId: string) => void;
  onOpenVisualiserModal: (mode: 'room' | 'ar' | 'showroom') => void;
  favouriteIds: string[];
  compareIds: string[];
  sampleBagIds: string[];
}

interface DealerLocation {
  id: string;
  region: string;
  name: string;
  type: string;
  address: string;
  hours: string;
  phone: string;
  mapQuery: string;
  statusNote?: string;
}

const EGGER_PRODUCT_LINES = [
  {
    code: 'EGGER-01',
    name: 'Egger Eurodekor (MFC / MDF Chống Ẩm)',
    image: '/src/assets/images/caesarstone_quartz_kitchen_1796980688586.jpg',
    desc: 'Tấm ván phủ Melamine chuẩn E1 châu Âu, đa dạng vân gỗ sồi, óc chó và màu đơn sắc trung tính cho tủ bếp và tủ áo.',
    specs: 'Ứng dụng: Thùng tủ, cánh tủ nội thất, văn phòng',
  },
  {
    code: 'EGGER-02',
    name: 'Egger Feelwood (Vân Gỗ Đồng Bộ)',
    image: '/src/assets/images/project_penthouse_wall_1794475093100.jpg',
    desc: 'Bề mặt dập nổi đồng bộ theo thớ gỗ (Synchronized Pore), mang lại cảm giác chạm chân thực như gỗ tự nhiên.',
    specs: 'Ứng dụng: Cánh tủ bếp cao cấp, vách ốp phòng khách',
  },
  {
    code: 'EGGER-03',
    name: 'Egger Laminate & PerfectSense',
    image: '/src/assets/images/hero_luxury_stone_kitchen_1794475091639.jpg',
    desc: 'Bề mặt mờ chống bám vân tay hoặc bóng gương sắc nét, kháng trầy xước và dễ vệ sinh hàng ngày.',
    specs: 'Ứng dụng: Cánh tủ, mặt bàn làm việc, quầy lễ tân',
  },
  {
    code: 'EGGER-04',
    name: 'Egger Compact Laminate',
    image: '/src/assets/images/commercial_facade_showroom_1796980690539.jpg',
    desc: 'Tấm lõi đặc chịu ẩm cao, độ bền cơ học vượt trội cho vách ngăn khu vực ẩm ướt và mặt bàn thương mại.',
    specs: 'Ứng dụng: Bàn café, nhà hàng, vách phòng thay đồ [Cần xác nhận độ dày nhập khẩu]',
  },
];

const HETTICH_PRODUCT_LINES = [
  {
    code: 'HETTICH-01',
    name: 'Bản Lề Giảm Chấn Sensys',
    image: '/src/assets/images/caesarstone_quartz_kitchen_1796980688586.jpg',
    desc: 'Dòng bản lề cao cấp tích hợp giảm chấn Silent System góc đóng rộng, giúp cánh tủ đóng mở êm ái và ổn định lâu dài.',
    specs: '[Cần xác nhận mã góc mở & tải trọng phân phối tại IVH]',
  },
  {
    code: 'HETTICH-02',
    name: 'Hệ Ngăn Kéo AvanTech YOU & InnoTech Atira',
    image: '/src/assets/images/luxury_bathroom_vanity_1796980689034.jpg',
    desc: 'Thành hộp ngăn kéo kim loại thanh mảnh, thiết kế đồng bộ tối giản, hỗ trợ tùy biến màu sắc và phụ kiện chia khay.',
    specs: '[Cần xác nhận kích thước chiều sâu & chiều cao thành hộp]',
  },
  {
    code: 'HETTICH-03',
    name: 'Ray Trượt Âm Quadro',
    image: '/src/assets/images/stone_factory_cnc_craft_1794475091629.jpg',
    desc: 'Cơ cấu ray bi thép giấu kín dưới đáy ngăn kéo, trượt nhẹ ngay cả khi chứa bộ nồi chảo hoặc chén đĩa nặng.',
    specs: '[Cần xác nhận tải trọng 30kg / 50kg / 70kg]',
  },
  {
    code: 'HETTICH-04',
    name: 'Hệ Cánh Trượt WingLine & TopLine',
    image: '/src/assets/images/lioli_large_format_wall_1796980689297.jpg',
    desc: 'Giải pháp cửa trượt và cửa xếp gấp mượt mà cho tủ quần áo kịch trần và hệ tủ bếp giấu thiết bị.',
    specs: '[Cần xác nhận quy cách hệ ray & cánh tối đa]',
  },
];

const IVH_DEALER_LOCATIONS: DealerLocation[] = [
  {
    id: 'hcm-flagship',
    region: 'TP. Hồ Chí Minh',
    name: 'Trụ Sở & Flagship Showroom IVH',
    type: 'Showroom Chính Thức',
    address: IVH_SETTINGS.officeAddress,
    hours: 'Thứ 2 – Thứ 7 · 08:30 – 17:30',
    phone: IVH_SETTINGS.hotline,
    mapQuery: '17A Đường số 36, Phường Tân Hưng, Quận 7, TP. Hồ Chí Minh',
  },
  {
    id: 'tay-ninh-factory',
    region: 'Tây Ninh',
    name: 'Nhà Máy Gia Công CNC Chuẩn Nhật IVH',
    type: 'Nhà Máy & Trung Tâm Gia Công',
    address: IVH_SETTINGS.factoryAddress,
    hours: 'Thứ 2 – Thứ 7 · Tiếp nhận tham quan theo lịch hẹn',
    phone: IVH_SETTINGS.hotline,
    mapQuery: 'Xã Lương Hòa, Huyện Bến Lức, Long An / Tây Ninh Việt Nam',
  },
  {
    id: 'hanoi-dealer',
    region: 'Hà Nội & Miền Bắc',
    name: 'Điểm Đại Lý Phân Phối Khu Vực Miền Bắc',
    type: 'Đại Lý Ủy Quyền',
    address: '[Cần xác nhận địa chỉ đại lý chính thức tại Hà Nội từ IVH]',
    hours: '08:30 – 17:30 [Cần xác nhận]',
    phone: IVH_SETTINGS.hotline,
    mapQuery: 'Hoàn Kiếm, Hà Nội, Việt Nam',
    statusNote: 'Đang cập nhật địa chỉ đại lý khu vực Miền Bắc',
  },
  {
    id: 'danang-dealer',
    region: 'Đà Nẵng & Miền Trung',
    name: 'Điểm Đại Lý Phân Phối Khu Vực Miền Trung',
    type: 'Đại Lý Ủy Quyền',
    address: '[Cần xác nhận địa chỉ đại lý chính thức tại Đà Nẵng từ IVH]',
    hours: '08:30 – 17:30 [Cần xác nhận]',
    phone: IVH_SETTINGS.hotline,
    mapQuery: 'Hải Châu, Đà Nẵng, Việt Nam',
    statusNote: 'Đang cập nhật địa chỉ đại lý khu vực Miền Trung',
  },
];

export const IvhHomeView: React.FC<IvhHomeViewProps> = ({
  onNavigate,
  onSelectProduct,
  onOpenQuote,
  onOpenVisualiserModal,
}) => {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [selectedDealerId, setSelectedDealerId] = useState<string>(IVH_DEALER_LOCATIONS[0].id);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const listener = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', listener);
    return () => mq.removeEventListener('change', listener);
  }, []);

  const lineRouteMap: Record<MaterialLineKey, AppViewRoute> = {
    quartz: 'line-quartz',
    porcelain: 'line-porcelain',
    lioli: 'line-lioli',
    'slate-lite': 'line-slate-lite',
    egger: 'line-egger',
  };

  // 3 main Caesarstone lines requested for Section 1 (section:nth-of-type(3))
  const caesarstoneThreeLines = [
    {
      ...FIVE_MATERIAL_LINES.find((l) => l.key === 'quartz')!,
      customTitle: 'Quartz Caesarstone',
      customSub: 'Đá thạch anh nhân tạo',
    },
    {
      ...FIVE_MATERIAL_LINES.find((l) => l.key === 'porcelain')!,
      customTitle: 'Porcelain Caesarstone',
      customSub: 'Đá nung kết chịu nhiệt & tia UV',
    },
    {
      ...FIVE_MATERIAL_LINES.find((l) => l.key === 'lioli')!,
      customTitle: 'Lioli Caesarstone',
      customSub: 'Đá tấm khổ cực đại cho kiến trúc',
    },
  ];

  const featuredProject = PROJECTS_DATA[0];
  const latestArticles = ARTICLES_DATA.slice(0, 3);
  const activeDealer =
    IVH_DEALER_LOCATIONS.find((d) => d.id === selectedDealerId) || IVH_DEALER_LOCATIONS[0];

  const renderBenefitIcon = (icon: string, color: string) => {
    const cls = 'w-4 h-4 shrink-0';
    switch (icon) {
      case 'flame':
        return <Flame className={cls} style={{ color }} />;
      case 'maximize':
        return <Maximize2 className={cls} style={{ color }} />;
      case 'feather':
        return <Feather className={cls} style={{ color }} />;
      case 'leaf':
        return <Leaf className={cls} style={{ color }} />;
      default:
        return <Shield className={cls} style={{ color }} />;
    }
  };

  return (
    <div className="bg-[#FAF8F5] text-[#1E1E1E]">
      {/* 1. HERO VIDEO NỀN CÔNG TRÌNH (<=8s, muted, poster + prefers-reduced-motion) */}
      <section className="relative h-[82vh] min-h-[560px] max-h-[820px] overflow-hidden bg-[#1E1E1E]">
        <img
          src="/src/assets/images/hero_luxury_stone_kitchen_1794475091639.jpg"
          alt="Công trình mặt bếp và đảo đá Caesarstone thi công bởi INTEC VIETNAM HOLDINGS"
          referrerPolicy="no-referrer"
          className={`absolute inset-0 w-full h-full object-cover ${
            prefersReducedMotion ? '' : 'ivh-hero-drift'
          }`}
        />

        {!prefersReducedMotion && (
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/src/assets/images/hero_luxury_stone_kitchen_1794475091639.jpg"
            className="absolute inset-0 w-full h-full object-cover opacity-85"
            aria-hidden="true"
          />
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/25" />

        <div className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-end pb-14 sm:pb-20">
          <div className="max-w-3xl text-[#FAF8F5] space-y-5">
            <div className="text-xs uppercase tracking-[0.2em] text-[#D7D0C5]">
              INTEC VIETNAM HOLDINGS (IVH) · Nhà phân phối độc quyền Caesarstone tại Việt Nam
            </div>

            <h1 className="font-display-arch text-3xl sm:text-5xl lg:text-[52px] font-light leading-[1.12] tracking-tight text-balance">
              Vật Liệu Bề Mặt Kiến Trúc &amp; Chuẩn Gia Công Nhật Bản
            </h1>

            <p className="text-sm sm:text-base text-[#E6E0D6] max-w-2xl leading-relaxed font-light">
              Thành lập từ năm 2022 với đội ngũ đào tạo trong nước và tại Nhật Bản, IVH cung cấp trọn bộ giải pháp đá Caesarstone Quartz, đá nung kết Porcelain, Lioli, Slate Lite, ván gỗ Egger và phụ kiện Hettich cho căn hộ, biệt thự, khách sạn và công trình thương mại.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('products', 'all')}
                className="px-7 py-3.5 bg-[#1F4D3A] text-[#FAF8F5] hover:bg-[#16382A] text-xs font-medium uppercase tracking-[0.18em] inline-flex items-center gap-2.5 transition-colors cursor-pointer"
              >
                <span>Xem bảng màu</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onOpenQuote()}
                className="px-7 py-3.5 border border-[#FAF8F5]/75 text-[#FAF8F5] hover:bg-white/10 text-xs font-medium uppercase tracking-[0.18em] transition-colors cursor-pointer"
              >
                Nhận báo giá
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. BỐN LỐI VÀO NHANH */}
      <section className="border-b border-[#E5E0D8] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#E5E0D8]">
          <button
            type="button"
            onClick={() => onNavigate('products', 'all')}
            className="p-6 text-left hover:bg-[#FAF8F5] transition-colors group cursor-pointer flex items-start gap-4"
          >
            <Grid className="w-5 h-5 text-[#1F4D3A] shrink-0 mt-0.5" />
            <div>
              <div className="font-display-arch text-sm font-medium text-[#1E1E1E] group-hover:text-[#1F4D3A]">
                Chọn đá
              </div>
              <p className="text-xs text-[#6B6661] mt-1">Tra cứu bảng màu 5 dòng vật liệu</p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('spaces', 'mat-ban-bep')}
            className="p-6 text-left hover:bg-[#FAF8F5] transition-colors group cursor-pointer flex items-start gap-4"
          >
            <Layers className="w-5 h-5 text-[#1F4D3A] shrink-0 mt-0.5" />
            <div>
              <div className="font-display-arch text-sm font-medium text-[#1E1E1E] group-hover:text-[#1F4D3A]">
                Theo không gian
              </div>
              <p className="text-xs text-[#6B6661] mt-1">Bếp, phòng tắm, vách, sàn &amp; ngoài trời</p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => {
              document.getElementById('ivh-fabrication-section')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="p-6 text-left hover:bg-[#FAF8F5] transition-colors group cursor-pointer flex items-start gap-4"
          >
            <Wrench className="w-5 h-5 text-[#1F4D3A] shrink-0 mt-0.5" />
            <div>
              <div className="font-display-arch text-sm font-medium text-[#1E1E1E] group-hover:text-[#1F4D3A]">
                Gia công
              </div>
              <p className="text-xs text-[#6B6661] mt-1">Kỹ thuật CNC 5 trục tại Tây Ninh</p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onOpenVisualiserModal('showroom')}
            className="p-6 text-left hover:bg-[#FAF8F5] transition-colors group cursor-pointer flex items-start gap-4"
          >
            <MapPin className="w-5 h-5 text-[#1F4D3A] shrink-0 mt-0.5" />
            <div>
              <div className="font-display-arch text-sm font-medium text-[#1E1E1E] group-hover:text-[#1F4D3A]">
                Tìm showroom
              </div>
              <p className="text-xs text-[#6B6661] mt-1">17A Đường số 36, P. Tân Hưng, TP.HCM</p>
            </div>
          </button>
        </div>
      </section>

      {/* SECTION 1 (nth-of-type 3): CAESARSTONE — LỰA CHỌN BỀ MẶT CHO KIẾN TRÚC (3 DÒNG CHÍNH) */}
      <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-[#8A8580]">
              Thương Hiệu Đối Tác Chủ Lực
            </div>
            <h2 className="font-display-arch text-2xl sm:text-4xl font-light text-[#1E1E1E] mt-1.5">
              Caesarstone — Lựa Chọn Bề Mặt Cho Kiến Trúc
            </h2>
          </div>
          <p className="text-sm text-[#5E5954] max-w-md">
            Ba dòng vật liệu bề mặt chủ lực thuộc hệ sinh thái phân phối tại IVH: Quartz Caesarstone, Porcelain Caesarstone và Lioli Caesarstone.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {caesarstoneThreeLines.map((line) => (
            <article
              key={line.key}
              className="group bg-white border border-[#E5E0D8] flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_32px_rgba(30,30,30,0.06)]"
            >
              <div>
                <div
                  onClick={() => onNavigate(lineRouteMap[line.key])}
                  className="aspect-[4/3] overflow-hidden relative bg-[#EAE5DD] cursor-pointer"
                >
                  <img
                    src={line.cardImage}
                    alt={line.customTitle}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div
                    className="absolute bottom-0 left-0 right-0 h-1.5 transition-opacity opacity-80 group-hover:opacity-100"
                    style={{ backgroundColor: line.accentColor }}
                  />
                </div>

                <div className="p-6 space-y-4">
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.14em] text-[#8A8580]">
                      {line.customSub}
                    </div>
                    <h3 className="font-display-arch text-xl font-medium text-[#1E1E1E] mt-1">
                      {line.customTitle}
                    </h3>
                    <p className="text-xs text-[#5E5954] mt-2 leading-relaxed">
                      {line.intro}
                    </p>
                  </div>

                  <ul className="space-y-2 pt-3 border-t border-[#F0ECE4]">
                    {line.benefits.map((b) => (
                      <li key={b.title} className="flex items-start gap-2 text-xs">
                        <span className="mt-0.5">{renderBenefitIcon(b.icon, line.accentColor)}</span>
                        <span className="text-[#4B4742] leading-snug">
                          <strong className="font-medium text-[#1E1E1E]">{b.title}:</strong> {b.detail}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-2 flex flex-wrap gap-1.5 text-[11px] text-[#6B6661]">
                    {line.applications.map((app, i) => (
                      <React.Fragment key={app}>
                        <span>{app}</span>
                        {i < line.applications.length - 1 && <span aria-hidden="true">·</span>}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-6 pb-6">
                <button
                  type="button"
                  onClick={() => onNavigate(lineRouteMap[line.key])}
                  className="w-full py-3 px-4 border border-[#1E1E1E] text-xs font-medium uppercase tracking-[0.14em] flex items-center justify-between transition-colors cursor-pointer group-hover:text-white"
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = line.accentColor;
                    e.currentTarget.style.borderColor = line.accentColor;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                    e.currentTarget.style.borderColor = '#1E1E1E';
                  }}
                >
                  <span>Khám phá {line.customTitle}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* SECTION 2 (nth-of-type 4): THƯƠNG HIỆU EGGER & DANH SÁCH CÁC DÒNG SẢN PHẨM */}
      <section className="py-16 sm:py-20 bg-[#F2EEE7] border-y border-[#E5E0D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <div className="text-xs uppercase tracking-[0.2em] text-[#9A7B5B]">
                Vật Liệu Gỗ Nội Thất Châu Âu
              </div>
              <h2 className="font-display-arch text-2xl sm:text-4xl font-light text-[#1E1E1E] mt-1.5">
                Thương Hiệu EGGER
              </h2>
              <p className="text-sm text-[#5E5954] mt-2 leading-relaxed">
                Hệ giải pháp ván gỗ công nghiệp và bề mặt trang trí đồng bộ cho tủ bếp, tủ áo và không gian thương mại hiện đại [Cần xác nhận mã bộ sưu tập đang lưu kho tại IVH].
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('line-egger')}
              className="px-6 py-3 border border-[#9A7B5B] text-[#1E1E1E] hover:bg-[#9A7B5B] hover:text-white text-xs font-medium uppercase tracking-[0.14em] transition-colors inline-flex items-center gap-2 shrink-0 cursor-pointer self-start md:self-auto"
            >
              <span>Khám phá toàn bộ EGGER</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* List các dòng sản phẩm của thương hiệu Egger với hình đại diện dưới tên sản phẩm */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {EGGER_PRODUCT_LINES.map((item) => (
              <div
                key={item.code}
                className="group bg-white border border-[#DED8CE] border-t-4 border-t-[#9A7B5B] p-6 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="text-[11px] font-mono text-[#9A7B5B]">{item.code}</div>
                  <h3 className="font-display-arch text-lg font-medium text-[#1E1E1E] leading-snug">
                    {item.name}
                  </h3>
                  <div className="aspect-[16/10] overflow-hidden bg-[#EAE5DD] border border-[#ECE7DF]">
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <p className="text-xs text-[#5E5954] leading-relaxed">{item.desc}</p>
                </div>

                <div className="pt-3 border-t border-[#F0ECE4] space-y-3">
                  <div className="text-[11px] text-[#6B6661]">{item.specs}</div>
                  <button
                    type="button"
                    onClick={() => onNavigate('products', 'Ván gỗ Egger')}
                    className="text-xs font-medium text-[#1F4D3A] hover:underline inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span>Xem bảng mã EGGER</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3 (new): THƯƠNG HIỆU HETTICH & DANH SÁCH CÁC DÒNG SẢN PHẨM */}
      <section className="py-16 sm:py-20 bg-white border-b border-[#E5E0D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <div className="text-xs uppercase tracking-[0.2em] text-[#5E6266]">
                Phụ Kiện Nội Thất Đức
              </div>
              <h2 className="font-display-arch text-2xl sm:text-4xl font-light text-[#1E1E1E] mt-1.5">
                Thương Hiệu Hettich
              </h2>
              <p className="text-sm text-[#5E5954] mt-2 leading-relaxed">
                Hệ phụ kiện chuyển động kỹ thuật Đức giúp tối ưu công năng tủ bếp, đảo bếp và hệ tủ kiến trúc khi kết hợp cùng đá Caesarstone và ván gỗ Egger [Cần xác nhận danh mục phân phối chính thức từ IVH].
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenQuote('Phụ kiện nội thất Hettich')}
              className="px-6 py-3 bg-[#1E1E1E] text-white hover:bg-[#1F4D3A] text-xs font-medium uppercase tracking-[0.14em] transition-colors inline-flex items-center gap-2 shrink-0 cursor-pointer self-start md:self-auto"
            >
              <span>Nhận báo giá phụ kiện Hettich</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {HETTICH_PRODUCT_LINES.map((item) => (
              <div
                key={item.code}
                className="group bg-[#FAF8F5] border border-[#DED8CE] border-t-4 border-t-[#5E6266] p-6 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="text-[11px] font-mono text-[#5E6266]">{item.code}</div>
                  <h3 className="font-display-arch text-lg font-medium text-[#1E1E1E] leading-snug">
                    {item.name}
                  </h3>
                  <div className="aspect-[16/10] overflow-hidden bg-[#EAE5DD] border border-[#E5E0D8]">
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <p className="text-xs text-[#5E5954] leading-relaxed">{item.desc}</p>
                </div>

                <div className="pt-3 border-t border-[#E5E0D8] space-y-3">
                  <div className="text-[11px] text-[#8C6B4F]">{item.specs}</div>
                  <button
                    type="button"
                    onClick={() => onOpenQuote(`${item.code} - ${item.name}`)}
                    className="text-xs font-medium text-[#1F4D3A] hover:underline inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span>Tư vấn &amp; dự toán dòng này</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION: KỸ THUẬT GIA CÔNG (h2 updated as requested) */}
      <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-[#8A8580]">
              Gia Công Chuẩn Nhật &amp; Giải Pháp Không Gian
            </div>
            <h2 className="font-display-arch text-2xl sm:text-4xl font-light mt-1.5">
              Kỹ Thuật Gia Công
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('spaces', 'mat-ban-bep')}
            className="text-xs uppercase tracking-[0.16em] text-[#1F4D3A] font-medium hover:underline cursor-pointer self-start md:self-auto"
          >
            Xem chi tiết kỹ thuật theo từng không gian
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {SPACES_DATA.map((sp) => (
            <button
              key={sp.id}
              type="button"
              onClick={() => onNavigate('spaces', sp.slug)}
              className="group relative aspect-[3/4] overflow-hidden bg-[#1E1E1E] text-left cursor-pointer"
            >
              <img
                src={sp.imageHero}
                alt={sp.title}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 text-[#FAF8F5]">
                <h3 className="font-display-arch text-lg font-medium">{sp.title}</h3>
                <div className="mt-1.5 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-[#D7D0C5] group-hover:text-white">
                  <span>Xem kỹ thuật</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* SECTION: DỰ ÁN TIÊU BIỂU (Đã lược bỏ div Quy trình gia công theo yêu cầu) */}
      <section id="ivh-fabrication-section" className="py-16 sm:py-24 bg-[#1E1E1E] text-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 relative min-h-[340px] overflow-hidden bg-black">
              <img
                src={featuredProject.imageCover}
                alt={featuredProject.title}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="absolute bottom-5 left-5 px-4 py-2.5 bg-black/75 border border-white/25 text-xs uppercase tracking-[0.16em] inline-flex items-center gap-2 hover:bg-[#1F4D3A] transition-colors cursor-pointer"
              >
                <Play className="w-3.5 h-3.5" />
                <span>Xem video &amp; hồ sơ công trình</span>
              </button>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between bg-[#262523] p-7 sm:p-9 border border-white/10">
              <div className="space-y-4">
                <div className="text-xs uppercase tracking-[0.2em] text-[#B8A99A]">
                  Dự Án Tiêu Biểu
                </div>
                <h2 className="font-display-arch text-2xl sm:text-3xl font-light leading-snug">
                  {featuredProject.title}
                </h2>
                <p className="text-xs text-[#C7C1B8]">
                  {featuredProject.category} · {featuredProject.location} · {featuredProject.year}
                </p>
                <p className="text-sm text-[#DFD9D0] leading-relaxed">
                  {featuredProject.description}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-white/10 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('projects')}
                  className="px-6 py-3 bg-[#1F4D3A] text-white text-xs uppercase tracking-[0.16em] hover:bg-[#16382A] transition-colors cursor-pointer"
                >
                  Khám phá dự án thực tế
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: DẢI CHÍNH SÁCH BẢO HÀNH (h2 updated as requested) */}
      <section className="py-14 bg-white border-b border-[#E5E0D8]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="flex items-start gap-5 max-w-2xl">
            <div className="w-12 h-12 border border-[#1F4D3A] bg-[#FAF8F5] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6 text-[#1F4D3A]" />
            </div>
            <div>
              <h2 className="font-display-arch text-xl sm:text-2xl font-medium text-[#1E1E1E]">
                Chính Sách Bảo Hành
              </h2>
              <p className="text-sm text-[#5E5954] mt-1.5 leading-relaxed">
                Điều kiện và thời hạn bảo hành được quy định riêng theo từng dòng vật liệu (Quartz Caesarstone, Porcelain, Lioli, Slate Lite, Egger, Hettich) và phạm vi lắp đặt nội/ngoại thất [Cần xác nhận biểu phí &amp; điều khoản chi tiết từng hãng].
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('support', 'warranty')}
            className="px-6 py-3 bg-[#1F4D3A] text-white text-xs font-medium uppercase tracking-[0.16em] hover:bg-[#16382A] transition-colors shrink-0 cursor-pointer"
          >
            Chi tiết bảo hành
          </button>
        </div>
      </section>

      {/* SECTION: 3 BÀI TIN MỚI NHẤT */}
      <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-[#8A8580]">
              Kiến Thức &amp; Sự Kiện
            </div>
            <h2 className="font-display-arch text-2xl sm:text-4xl font-light mt-1.5">
              Tin Tức &amp; Kinh Nghiệm Thi Công
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('news')}
            className="text-xs uppercase tracking-[0.16em] text-[#1F4D3A] font-medium hover:underline cursor-pointer"
          >
            Xem tất cả bài viết
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {latestArticles.map((art) => (
            <article
              key={art.id}
              onClick={() => onNavigate('news', art.id)}
              className="group bg-white border border-[#E5E0D8] hover:border-[#1E1E1E] transition-colors cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[16/10] overflow-hidden bg-[#EAE5DD]">
                  <img
                    src={art.coverImage}
                    alt={art.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-6 space-y-2.5">
                  <div className="flex items-center gap-2 text-xs text-[#8A8580]">
                    <span className="text-[#1F4D3A] font-medium">{art.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{art.date}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {art.readTime}
                    </span>
                  </div>
                  <h3 className="font-display-arch text-base font-medium text-[#1E1E1E] group-hover:text-[#1F4D3A] leading-snug">
                    {art.title}
                  </h3>
                  <p className="text-xs text-[#5E5954] line-clamp-3 leading-relaxed">
                    {art.excerpt}
                  </p>
                </div>
              </div>
              <div className="px-6 pb-5 flex items-center gap-1.5 text-xs font-medium text-[#1F4D3A]">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Đọc bài viết</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* SECTION MỚI: BẢN ĐỒ CẬP NHẬT HỆ THỐNG ĐẠI LÝ & ĐIỂM TRƯNG BÀY CỦA IVH */}
      <section id="ivh-dealer-map" className="py-16 sm:py-24 bg-[#F2EEE7] border-t border-[#E5E0D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="text-xs uppercase tracking-[0.2em] text-[#8A8580]">
                Mạng Lưới Toàn Quốc
              </div>
              <h2 className="font-display-arch text-2xl sm:text-4xl font-light text-[#1E1E1E] mt-1.5">
                Hệ Thống Đại Lý IVH
              </h2>
              <p className="text-sm text-[#5E5954] mt-2 max-w-2xl">
                Chọn điểm trưng bày, nhà máy hoặc khu vực đại lý bên dưới để xem vị trí trực tiếp trên bản đồ và đặt lịch xem mẫu thực tế.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenQuote(`Đăng ký hợp tác đại lý hoặc hẹn xem mẫu tại: ${activeDealer.name}`)}
              className="px-6 py-3 bg-[#1F4D3A] text-white hover:bg-[#16382A] text-xs font-medium uppercase tracking-[0.16em] transition-colors shrink-0 cursor-pointer self-start md:self-auto"
            >
              Đăng ký đại lý / Hẹn xem mẫu
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Dealer / Showroom List */}
            <div className="lg:col-span-5 space-y-3">
              {IVH_DEALER_LOCATIONS.map((dealer) => {
                const isSelected = dealer.id === activeDealer.id;
                return (
                  <button
                    key={dealer.id}
                    type="button"
                    onClick={() => setSelectedDealerId(dealer.id)}
                    className={`w-full text-left p-5 border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-white border-[#1F4D3A] border-l-4 border-l-[#1F4D3A] shadow-sm'
                        : 'bg-[#FAF8F5] border-[#DED8CE] hover:bg-white hover:border-[#1E1E1E]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.14em]">
                      <span className="text-[#1F4D3A] font-medium">{dealer.region}</span>
                      <span className="text-[#8A8580]">{dealer.type}</span>
                    </div>
                    <h3 className="font-display-arch text-base font-medium text-[#1E1E1E] mt-1.5">
                      {dealer.name}
                    </h3>
                    <p className="text-xs text-[#5E5954] mt-1.5 leading-relaxed">
                      {dealer.address}
                    </p>
                    {dealer.statusNote && (
                      <div className="mt-2 text-[11px] text-[#8C6B4F]">
                        {dealer.statusNote}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Interactive Map View & Selected Dealer Details */}
            <div className="lg:col-span-7 bg-white border border-[#DED8CE] flex flex-col justify-between overflow-hidden">
              <div className="relative h-[340px] sm:h-[400px] bg-[#E5E0D8]">
                <iframe
                  key={activeDealer.id}
                  title={`Bản đồ vị trí ${activeDealer.name}`}
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(
                    activeDealer.mapQuery
                  )}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                  className="w-full h-full border-0"
                  loading="lazy"
                />
              </div>

              <div className="p-6 border-t border-[#E5E0D8] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1.5 text-xs">
                  <div className="flex items-center gap-2 font-medium text-[#1E1E1E] text-sm">
                    <Building2 className="w-4 h-4 text-[#1F4D3A]" />
                    <span>{activeDealer.name}</span>
                  </div>
                  <div className="flex items-start gap-2 text-[#5E5954]">
                    <MapPin className="w-3.5 h-3.5 text-[#1F4D3A] shrink-0 mt-0.5" />
                    <span>{activeDealer.address}</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-4 text-[#6B6661] pt-0.5">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      {activeDealer.hours}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-[#1F4D3A]" />
                      {activeDealer.phone}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenQuote(`Xem mẫu thực tế tại: ${activeDealer.name}`)}
                  className="px-5 py-2.5 border border-[#1E1E1E] text-xs font-medium hover:bg-[#1E1E1E] hover:text-white transition-colors shrink-0 cursor-pointer flex items-center gap-2"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#1F4D3A]" />
                  <span>Đặt lịch đến điểm này</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
