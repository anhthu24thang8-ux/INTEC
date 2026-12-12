import React, { useState, useEffect, useMemo } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Flame,
  Maximize2,
  Droplets,
  Sun,
  Layers,
  Heart,
  SlidersHorizontal,
  Eye,
  Compass,
  MapPin,
  PackageCheck,
  Upload,
  CheckCircle2,
} from 'lucide-react';
import {
  BRAND_LINES,
  BrandLineId,
  GALLERY_PROJECTS,
  LanguageCode,
  SURFACE_SWATCHES,
  SurfaceSwatch,
  SwatchRoom,
} from '../data/showroomData';
import { ShowroomRoute } from './ShowroomHeader';

interface ShowroomHomeViewProps {
  language: LanguageCode;
  onNavigate: (route: ShowroomRoute, param?: string) => void;
  onInspectSwatch: (swatch: SurfaceSwatch) => void;
  onToggleFavourite: (swatchId: string) => void;
  onToggleCompare: (swatchId: string) => void;
  onAddSample: (swatchId: string) => void;
  onOpenModal: (modal: 'ar' | 'where-to-buy' | 'brochures' | 'trade', param?: string) => void;
  onOpenSampleCart: () => void;
  favouriteIds: string[];
  compareIds: string[];
  sampleCartIds: string[];
}

export const ShowroomHomeView: React.FC<ShowroomHomeViewProps> = ({
  language,
  onNavigate,
  onInspectSwatch,
  onToggleFavourite,
  onToggleCompare,
  onAddSample,
  onOpenModal,
  onOpenSampleCart,
  favouriteIds,
  compareIds,
  sampleCartIds,
}) => {
  const lineOrder: BrandLineId[] = ['quartz', 'porcelain', 'lioli'];

  // 1. Hero Slider State
  const [heroIndex, setHeroIndex] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);

  useEffect(() => {
    if (heroPaused) return;
    const timer = window.setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % lineOrder.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [heroPaused, lineOrder.length]);

  const activeHeroLine = BRAND_LINES[lineOrder[heroIndex]];

  // 5. Swatch Carousel Filter State
  const [swatchLineFilter, setSwatchLineFilter] = useState<'all' | BrandLineId>('all');
  const filteredCarouselSwatches = useMemo(() => {
    if (swatchLineFilter === 'all') return SURFACE_SWATCHES;
    return SURFACE_SWATCHES.filter((s) => s.line === swatchLineFilter);
  }, [swatchLineFilter]);

  // 7. Inspiration Gallery Filters
  const [galleryLineFilter, setGalleryLineFilter] = useState<'all' | BrandLineId>('all');
  const [galleryRoomFilter, setGalleryRoomFilter] = useState<'all' | SwatchRoom>('all');

  const filteredGallery = useMemo(() => {
    return GALLERY_PROJECTS.filter((item) => {
      if (galleryLineFilter !== 'all' && item.line !== galleryLineFilter) return false;
      if (galleryRoomFilter !== 'all' && item.room !== galleryRoomFilter) return false;
      return true;
    });
  }, [galleryLineFilter, galleryRoomFilter]);

  // 9. Consultation Form State
  const [formName, setFormName] = useState('');
  const [formRole, setFormRole] = useState<'Homeowner' | 'Architect' | 'Designer' | 'Contractor'>('Homeowner');
  const [formEmail, setFormEmail] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formCity, setFormCity] = useState('TP. Hồ Chí Minh');
  const [formContactMethod, setFormContactMethod] = useState<'Phone' | 'Email' | 'Zalo'>('Phone');
  const [formRequestType, setFormRequestType] = useState<'Consultation' | 'Quote'>('Consultation');
  const [formProjectType, setFormProjectType] = useState<'Residential' | 'Commercial'>('Residential');
  const [formApplication, setFormApplication] = useState<string>('Kitchen');
  const [formLine, setFormLine] = useState<'quartz' | 'porcelain' | 'lioli' | 'unsure'>('quartz');
  const [selectedConsultSwatches, setSelectedConsultSwatches] = useState<string[]>(['qz-5140']);
  const [attachedFile, setAttachedFile] = useState<string>('');
  const [consultNotes, setConsultNotes] = useState('');
  const [consultSubmitted, setConsultSubmitted] = useState(false);

  const toggleConsultSwatch = (id: string) => {
    setSelectedConsultSwatches((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 3) return prev;
      return [...prev, id];
    });
  };

  const handleConsultSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formPhone.trim()) return;
    setConsultSubmitted(true);
  };

  const renderBenefitIcon = (iconKey: string, accentColor: string) => {
    const props = { className: 'w-4 h-4 shrink-0', style: { color: accentColor } };
    switch (iconKey) {
      case 'flame':
        return <Flame {...props} />;
      case 'maximize':
        return <Maximize2 {...props} />;
      case 'droplets':
        return <Droplets {...props} />;
      case 'sun':
        return <Sun {...props} />;
      case 'layers':
        return <Layers {...props} />;
      default:
        return <ShieldCheck {...props} />;
    }
  };

  const t = {
    introEyebrow:
      language === 'EN'
        ? 'Architectural Surfaces Family'
        : 'Hệ Sinh Thái Bề Mặt Kiến Trúc',
    introHeading:
      language === 'EN'
        ? 'Three distinct mineral expressions. One architectural standard.'
        : 'Ba dòng bề mặt riêng biệt. Một chuẩn mực kiến trúc.',
    introBody:
      language === 'EN'
        ? '[Editable Brand Overview] Curated around the Caesarstone house of surfaces, our flagship showroom unites everyday engineered Quartz, indoor-outdoor thermal-proof Porcelain, and monumental large-format Lioli slabs for private residences, hospitality, and landmark developments.'
        : '[Nội dung giới thiệu có thể chỉnh sửa] Showroom quy tụ ba dòng vật liệu chiến lược xoay quanh thương hiệu Caesarstone: Quartz cho bếp gia đình, Porcelain chịu nhiệt trong nhà và ngoài trời, cùng tấm khổ cực đại Lioli cho không gian kiến trúc đẳng cấp.',
    browseAll: language === 'EN' ? 'Browse All Colours' : 'Xem tất cả bảng màu',
    chooseSurface: language === 'EN' ? 'Choose Your Surface' : 'Chọn Dòng Bề Mặt Phù Hợp',
    chooseSurfaceSub:
      language === 'EN'
        ? 'Select a material family tailored to your thermal, spatial, and structural requirements.'
        : 'Mỗi dòng vật liệu sở hữu thế mạnh riêng về chịu nhiệt, kích thước slab và không gian ứng dụng.',
    bestForLabel: language === 'EN' ? 'Best For' : 'Ứng dụng tối ưu',
    compareHeading: language === 'EN' ? 'Compare the Lines' : 'So Sánh Ba Dòng Sản Phẩm',
    compareSub:
      language === 'EN'
        ? 'Side-by-side architectural specification guide. Technical placeholder rows can be updated with final laboratory certifications.'
        : 'Bảng đối chiếu nhanh đặc tính kỹ thuật giữa Quartz, Porcelain và Lioli (các thông số mẫu dễ dàng cập nhật theo tài liệu hãng).',
    coloursLikeHeading: language === 'EN' ? 'Colours You May Like' : 'Sắc Đá Được Ưa Chuộng',
    orderSample: language === 'EN' ? 'Order Sample' : 'Đặt mẫu',
    compare: language === 'EN' ? 'Compare' : 'So sánh',
    compared: language === 'EN' ? 'In Compare' : 'Đang so sánh',
    visualiseHeading: language === 'EN' ? 'Visualise Your Countertop' : 'Trực Quan Hóa Không Gian Bếp & Vách Đá',
    galleryHeading: language === 'EN' ? 'Architectural Inspiration' : 'Thư Viện Công Trình Thực Tế',
    warrantyTitle:
      language === 'EN'
        ? 'Engineered for decades. Protected by transparent warranties.'
        : 'Bền vững qua nhiều thập kỷ. Bảo chứng bằng chính sách bảo hành minh bạch.',
    warrantyNote:
      language === 'EN'
        ? 'Warranty periods and coverage scopes differ across Caesarstone Quartz (up to 25 years residential), Caesarstone Porcelain (15 years indoor/outdoor), and Lioli architectural slabs.'
        : 'Thời hạn và phạm vi bảo hành được quy định riêng cho từng dòng vật liệu: Quartz (lên tới 25 năm dân dụng), Porcelain (15 năm trong & ngoài trời) và Lioli.',
    warrantyBtn: language === 'EN' ? 'Warranty Details' : 'Chi tiết bảo hành',
    consultHeading:
      language === 'EN'
        ? 'Request a Showroom Consultation or Project Quote'
        : 'Đặt Lịch Tư Vấn Showroom Hoặc Nhận Báo Giá',
    consultSub:
      language === 'EN'
        ? 'Share your project scope, architectural drawings, and up to 3 preferred surface swatches.'
        : 'Gửi thông tin công trình, bản vẽ đính kèm và chọn tối đa 3 mã màu bạn quan tâm.',
  };

  return (
    <div className="bg-[#FAF8F5] text-[#1E1E1E]">
      {/* SECTION 1: Full-Screen Hero Slider (3 Slides — 1 per line) */}
      <section
        className="relative h-[86vh] min-h-[580px] max-h-[860px] w-full overflow-hidden bg-[#1E1E1E]"
        onMouseEnter={() => setHeroPaused(true)}
        onMouseLeave={() => setHeroPaused(false)}
      >
        {lineOrder.map((lineId, idx) => {
          const line = BRAND_LINES[lineId];
          const active = idx === heroIndex;
          return (
            <div
              key={lineId}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                active ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              <img
                src={line.heroImage}
                alt={line.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center scale-[1.01]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-black/20" />
            </div>
          );
        })}

        {/* Hero Overlay Content */}
        <div className="relative z-20 h-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex flex-col justify-end pb-16 sm:pb-24">
          <div className="max-w-2xl text-[#FAF8F5]">
            <div className="inline-flex items-center gap-2.5 px-3 py-1.5 bg-black/45 backdrop-blur-sm border border-white/20 text-[11px] uppercase tracking-[0.22em] mb-5">
              <span
                className="w-2.5 h-2.5 inline-block"
                style={{ backgroundColor: activeHeroLine.accentColor }}
              />
              <span>{activeHeroLine.name}</span>
            </div>

            <h1 className="font-display-arch text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight leading-[1.08]">
              {activeHeroLine.heroHeadline[language]}
            </h1>

            <p className="mt-4 text-sm sm:text-base text-[#EAE5DD] max-w-xl leading-relaxed font-light">
              {activeHeroLine.heroSubline[language]}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() =>
                  onNavigate(
                    activeHeroLine.id === 'quartz'
                      ? 'brand-quartz'
                      : activeHeroLine.id === 'porcelain'
                      ? 'brand-porcelain'
                      : 'brand-lioli'
                  )
                }
                className="px-7 py-3.5 text-xs uppercase tracking-[0.2em] font-medium bg-[#FAF8F5] text-[#1E1E1E] hover:bg-white transition-colors inline-flex items-center gap-3 cursor-pointer"
                style={{ borderBottom: `3px solid ${activeHeroLine.accentColor}` }}
              >
                <span>{activeHeroLine.ctaLabel[language]}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('catalogue', activeHeroLine.id)}
                className="px-7 py-3.5 text-xs uppercase tracking-[0.2em] font-medium border border-white/55 text-[#FAF8F5] hover:bg-white/10 transition-colors cursor-pointer"
              >
                {t.browseAll}
              </button>
            </div>
          </div>

          {/* Slide Navigation Controls */}
          <div className="mt-10 pt-6 border-t border-white/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3 sm:gap-6 overflow-x-auto">
              {lineOrder.map((lineId, idx) => {
                const line = BRAND_LINES[lineId];
                const isActive = idx === heroIndex;
                return (
                  <button
                    key={lineId}
                    type="button"
                    onClick={() => setHeroIndex(idx)}
                    className={`text-left pb-2 transition-all cursor-pointer shrink-0 border-b-2 ${
                      isActive ? 'opacity-100 text-white' : 'opacity-60 hover:opacity-90 text-white/80 border-transparent'
                    }`}
                    style={{ borderColor: isActive ? line.accentColor : 'transparent' }}
                  >
                    <div className="text-[10px] uppercase tracking-[0.22em]">0{idx + 1} · {line.shortLabel}</div>
                    <div className="text-xs font-medium mt-0.5">{line.name}</div>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 self-end sm:self-auto">
              <button
                type="button"
                onClick={() => setHeroIndex((prev) => (prev - 1 + lineOrder.length) % lineOrder.length)}
                className="w-10 h-10 border border-white/35 text-white hover:bg-white hover:text-[#1E1E1E] flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Previous slide"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setHeroIndex((prev) => (prev + 1) % lineOrder.length)}
                className="w-10 h-10 border border-white/35 text-white hover:bg-white hover:text-[#1E1E1E] flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Next slide"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Intro Block */}
      <section className="py-20 sm:py-24 px-6 border-b border-[#E7E2D9]">
        <div className="max-w-3xl mx-auto text-center">
          <div className="text-[11px] uppercase tracking-[0.24em] text-[#8A8580]">
            {t.introEyebrow}
          </div>
          <h2 className="font-display-arch text-3xl sm:text-4xl font-light text-[#1E1E1E] mt-3 leading-snug">
            {t.introHeading}
          </h2>
          <p className="mt-5 text-sm sm:text-base text-[#5E5954] leading-relaxed">
            {t.introBody}
          </p>
          <div className="mt-8">
            <button
              type="button"
              onClick={() => onNavigate('catalogue', 'all')}
              className="px-8 py-3.5 bg-[#1E1E1E] text-[#FAF8F5] text-xs uppercase tracking-[0.2em] hover:bg-[#333333] transition-colors inline-flex items-center gap-3 cursor-pointer"
            >
              <span>{t.browseAll}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 3: "Choose Your Surface" — 3 Tall Brand Cards */}
      <section className="py-20 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <div className="text-[11px] uppercase tracking-[0.22em] text-[#8A8580]">
              {language === 'EN' ? '01 / Brand Portfolio' : '01 / Danh mục dòng đá'}
            </div>
            <h2 className="font-display-arch text-3xl sm:text-4xl font-light mt-2">
              {t.chooseSurface}
            </h2>
          </div>
          <p className="text-sm text-[#5E5954] max-w-md">{t.chooseSurfaceSub}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {lineOrder.map((lineId) => {
            const line = BRAND_LINES[lineId];
            const targetRoute: ShowroomRoute =
              lineId === 'quartz'
                ? 'brand-quartz'
                : lineId === 'porcelain'
                ? 'brand-porcelain'
                : 'brand-lioli';

            return (
              <article
                key={lineId}
                className="group bg-white border border-[#E5E0D8] transition-all duration-300 flex flex-col hover:shadow-[0_20px_44px_rgba(30,30,30,0.06)]"
                style={{ ['--line-accent' as string]: line.accentColor }}
              >
                {/* Tall Lifestyle Image */}
                <div
                  onClick={() => onNavigate(targetRoute)}
                  className="aspect-[4/5] overflow-hidden relative bg-[#EAE6DF] cursor-pointer"
                >
                  <img
                    src={line.cardImage}
                    alt={line.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  {/* Subtle hover underline reveal with line accent */}
                  <div
                    className="absolute bottom-0 left-0 right-0 h-1.5 transition-all duration-300 opacity-75 group-hover:opacity-100"
                    style={{ backgroundColor: line.accentColor }}
                  />
                  <div className="absolute top-4 left-4 px-3 py-1 bg-[#FAF8F5]/95 text-[#1E1E1E] text-[10px] uppercase tracking-[0.2em] font-medium">
                    {line.shortLabel}
                  </div>
                </div>

                {/* Card Details */}
                <div className="p-7 flex-1 flex flex-col justify-between space-y-6">
                  <div>
                    <h3 className="font-display-arch text-2xl font-normal text-[#1E1E1E] group-hover:underline underline-offset-4 decoration-1">
                      {line.name}
                    </h3>
                    <p className="mt-2 text-sm text-[#5E5954] leading-relaxed">
                      {line.tagline[language]}
                    </p>

                    {/* 3 Key Benefits */}
                    <ul className="mt-6 space-y-3 border-t border-[#EEEAE3] pt-5">
                      {line.benefits.map((b) => (
                        <li key={b.title.EN} className="flex items-start gap-3">
                          <div className="mt-0.5">{renderBenefitIcon(b.iconKey, line.accentColor)}</div>
                          <div>
                            <div className="text-xs font-medium text-[#1E1E1E]">{b.title[language]}</div>
                            <div className="text-[11px] text-[#78726C]">{b.desc[language]}</div>
                          </div>
                        </li>
                      ))}
                    </ul>

                    {/* Best For Architectural Labels */}
                    <div className="mt-6 pt-4 border-t border-[#EEEAE3]">
                      <div className="text-[10px] uppercase tracking-[0.2em] text-[#8A8580] mb-2">
                        {t.bestForLabel}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {line.bestFor[language].map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 border border-[#E5E0D8] text-[11px] text-[#4C4742] bg-[#FAF8F5]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onNavigate(targetRoute)}
                    className="w-full py-3.5 px-5 border border-[#1E1E1E] text-[#1E1E1E] text-xs uppercase tracking-[0.18em] font-medium flex items-center justify-between transition-colors group-hover:text-white cursor-pointer"
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = line.accentColor;
                      e.currentTarget.style.borderColor = line.accentColor;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'transparent';
                      e.currentTarget.style.borderColor = '#1E1E1E';
                    }}
                  >
                    <span>{line.ctaLabel[language]}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* SECTION 4: "Compare the Lines" — Structured Architectural Matrix (section:nth-of-type(4)) */}
      <section className="py-20 sm:py-24 bg-[#F3EFE9] border-y border-[#E5E0D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <div className="text-[11px] uppercase tracking-[0.22em] text-[#8A8580]">
              {language === 'EN' ? '02 / Technical Comparison' : '02 / So sánh thông số'}
            </div>
            <h2 className="font-display-arch text-3xl sm:text-4xl font-light mt-2">
              {t.compareHeading}
            </h2>
            <p className="mt-2.5 text-sm text-[#5E5954] leading-relaxed">{t.compareSub}</p>
          </div>

          <div className="overflow-x-auto bg-white border border-[#DED8CE]">
            <table className="w-full min-w-[760px] text-left border-collapse">
              <thead>
                <tr className="border-b border-[#DED8CE] bg-[#FAF8F5]">
                  <th className="py-5 px-6 text-[11px] uppercase tracking-[0.2em] font-medium text-[#8A8580] w-[22%]">
                    {language === 'EN' ? 'Specification' : 'Hạng mục thông số'}
                  </th>
                  {lineOrder.map((lineId) => {
                    const line = BRAND_LINES[lineId];
                    return (
                      <th
                        key={lineId}
                        className="py-5 px-6 w-[26%] border-l border-[#ECE7DF]"
                        style={{ borderTop: `3px solid ${line.accentColor}` }}
                      >
                        <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-[#8A8580]">
                          <span className="w-2 h-2" style={{ backgroundColor: line.accentColor }} />
                          <span>{line.shortLabel}</span>
                        </div>
                        <div className="font-display-arch text-lg font-normal text-[#1E1E1E] mt-1">
                          {line.name}
                        </div>
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ECE7DF] text-sm">
                <tr>
                  <td className="py-4 px-6 font-medium text-[#1E1E1E] bg-[#FAF8F5]/60">
                    {language === 'EN' ? 'Composition / Material' : 'Cấu tạo vật liệu'}
                  </td>
                  {lineOrder.map((lineId) => (
                    <td key={lineId} className="py-4 px-6 border-l border-[#ECE7DF] text-[#4B4742]">
                      {BRAND_LINES[lineId].comparison.material[language]}
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="py-4 px-6 font-medium text-[#1E1E1E] bg-[#FAF8F5]/60">
                    {language === 'EN' ? 'Slab Dimensions' : 'Kích thước tấm (Slab)'}
                  </td>
                  {lineOrder.map((lineId) => (
                    <td key={lineId} className="py-4 px-6 border-l border-[#ECE7DF] text-[#4B4742] tabular-nums">
                      {BRAND_LINES[lineId].comparison.slabSize}
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="py-4 px-6 font-medium text-[#1E1E1E] bg-[#FAF8F5]/60">
                    {language === 'EN' ? 'Thickness Range' : 'Độ dày tiêu chuẩn'}
                  </td>
                  {lineOrder.map((lineId) => (
                    <td key={lineId} className="py-4 px-6 border-l border-[#ECE7DF] text-[#4B4742] tabular-nums">
                      {BRAND_LINES[lineId].comparison.thickness}
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="py-4 px-6 font-medium text-[#1E1E1E] bg-[#FAF8F5]/60">
                    {language === 'EN' ? 'Surface Finishes' : 'Bề mặt hoàn thiện'}
                  </td>
                  {lineOrder.map((lineId) => (
                    <td key={lineId} className="py-4 px-6 border-l border-[#ECE7DF] text-[#4B4742]">
                      {BRAND_LINES[lineId].comparison.finishes[language]}
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="py-4 px-6 font-medium text-[#1E1E1E] bg-[#FAF8F5]/60">
                    {language === 'EN' ? 'Indoor / Outdoor Use' : 'Trong nhà / Ngoài trời'}
                  </td>
                  {lineOrder.map((lineId) => (
                    <td key={lineId} className="py-4 px-6 border-l border-[#ECE7DF] text-[#4B4742]">
                      {BRAND_LINES[lineId].comparison.indoorOutdoor[language]}
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="py-4 px-6 font-medium text-[#1E1E1E] bg-[#FAF8F5]/60">
                    {language === 'EN' ? 'Heat & Thermal Shock' : 'Khả năng chịu nhiệt'}
                  </td>
                  {lineOrder.map((lineId) => (
                    <td key={lineId} className="py-4 px-6 border-l border-[#ECE7DF] text-[#4B4742]">
                      {BRAND_LINES[lineId].comparison.heatResistance[language]}
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="py-4 px-6 font-medium text-[#1E1E1E] bg-[#FAF8F5]/60">
                    {language === 'EN' ? 'Signature Applications' : 'Ứng dụng tiêu biểu'}
                  </td>
                  {lineOrder.map((lineId) => (
                    <td key={lineId} className="py-4 px-6 border-l border-[#ECE7DF] text-[#4B4742]">
                      {BRAND_LINES[lineId].comparison.bestApplications[language]}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* SECTION 5: "Colours You May Like" Carousel */}
      <section className="py-20 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="text-[11px] uppercase tracking-[0.22em] text-[#8A8580]">
              {language === 'EN' ? '03 / Curated Swatches' : '03 / Bảng màu tuyển chọn'}
            </div>
            <h2 className="font-display-arch text-3xl sm:text-4xl font-light mt-2">
              {t.coloursLikeHeading}
            </h2>
          </div>

          {/* Line Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {(['all', 'quartz', 'porcelain', 'lioli'] as const).map((filterKey) => {
              const isSelected = swatchLineFilter === filterKey;
              const accent = filterKey === 'all' ? '#1E1E1E' : BRAND_LINES[filterKey].accentColor;
              const label =
                filterKey === 'all'
                  ? language === 'EN'
                    ? 'All Lines'
                    : 'Tất cả'
                  : BRAND_LINES[filterKey].shortLabel;

              return (
                <button
                  key={filterKey}
                  type="button"
                  onClick={() => setSwatchLineFilter(filterKey)}
                  className={`px-4 py-2 text-[11px] uppercase tracking-[0.18em] border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#1E1E1E] text-[#FAF8F5] border-[#1E1E1E]'
                      : 'bg-white text-[#4C4742] border-[#DED8CE] hover:border-[#1E1E1E]'
                  }`}
                  style={isSelected && filterKey !== 'all' ? { borderBottom: `3px solid ${accent}` } : undefined}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Swatch Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredCarouselSwatches.slice(0, 8).map((swatch) => {
            const brand = BRAND_LINES[swatch.line];
            const isFav = favouriteIds.includes(swatch.id);
            const isCompared = compareIds.includes(swatch.id);
            const isSampled = sampleCartIds.includes(swatch.id);

            return (
              <div
                key={swatch.id}
                className="group bg-white border border-[#E5E0D8] flex flex-col justify-between transition-colors hover:border-[#1E1E1E]"
              >
                <div>
                  {/* Swatch Visual (Hover switches to room lifestyle photo) */}
                  <div
                    onClick={() => onInspectSwatch(swatch)}
                    className="relative aspect-[4/3] overflow-hidden bg-[#EAE5DD] cursor-pointer"
                  >
                    <img
                      src={swatch.imageSwatch}
                      alt={`${swatch.code} ${swatch.name}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-opacity duration-500 group-hover:opacity-0"
                    />
                    <img
                      src={swatch.imageRoom}
                      alt={`${swatch.name} installed`}
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                    />

                    {/* Top Left Badges (Zero-pill square tags) */}
                    <div className="absolute top-3 left-3 flex items-center gap-1.5">
                      <span
                        className="px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] font-medium text-white"
                        style={{ backgroundColor: brand.accentColor }}
                      >
                        {brand.shortLabel}
                      </span>
                      {swatch.isNew && (
                        <span className="px-2 py-1 text-[10px] uppercase tracking-[0.18em] bg-[#1E1E1E] text-[#FAF8F5]">
                          {language === 'EN' ? 'New' : 'Mới'}
                        </span>
                      )}
                    </div>

                    {/* Favourite Heart */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavourite(swatch.id);
                      }}
                      className="absolute top-3 right-3 w-8 h-8 bg-[#FAF8F5]/90 hover:bg-white flex items-center justify-center cursor-pointer"
                      aria-label={`Save ${swatch.name} to favourites`}
                    >
                      <Heart
                        className={`w-4 h-4 ${
                          isFav ? 'fill-[#8C6B4F] text-[#8C6B4F]' : 'text-[#1E1E1E]'
                        }`}
                      />
                    </button>
                  </div>

                  {/* Card Text */}
                  <div className="p-5">
                    <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-[#8A8580]">
                      <span className="tabular-nums">{swatch.code}</span>
                      <span>{swatch.finish}</span>
                    </div>
                    <h3
                      onClick={() => onInspectSwatch(swatch)}
                      className="font-display-arch text-lg font-normal text-[#1E1E1E] mt-1 cursor-pointer hover:underline underline-offset-4"
                    >
                      {swatch.name}
                    </h3>
                    <p className="text-xs text-[#6B6661] mt-1.5 line-clamp-2">
                      {swatch.description[language]}
                    </p>
                  </div>
                </div>

                {/* Card Square Actions */}
                <div className="px-5 pb-5 pt-3 border-t border-[#F0ECE4] grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => onAddSample(swatch.id)}
                    className={`py-2.5 text-[10px] uppercase tracking-[0.16em] border transition-colors cursor-pointer ${
                      isSampled
                        ? 'bg-[#8C6B4F] text-white border-[#8C6B4F]'
                        : 'bg-[#1E1E1E] text-[#FAF8F5] border-[#1E1E1E] hover:bg-[#333333]'
                    }`}
                  >
                    {isSampled
                      ? language === 'EN'
                        ? 'Added'
                        : 'Đã chọn'
                      : t.orderSample}
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleCompare(swatch.id)}
                    className={`py-2.5 text-[10px] uppercase tracking-[0.16em] border transition-colors flex items-center justify-center gap-1.5 cursor-pointer ${
                      isCompared
                        ? 'bg-[#F3EFE9] text-[#1E1E1E] border-[#1E1E1E] font-medium'
                        : 'bg-white text-[#1E1E1E] border-[#DED8CE] hover:border-[#1E1E1E]'
                    }`}
                  >
                    <SlidersHorizontal className="w-3 h-3" />
                    <span>{isCompared ? t.compared : t.compare}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => onNavigate('catalogue', swatchLineFilter)}
            className="px-8 py-3.5 border border-[#1E1E1E] text-[#1E1E1E] text-xs uppercase tracking-[0.2em] hover:bg-[#1E1E1E] hover:text-[#FAF8F5] transition-colors inline-flex items-center gap-3 cursor-pointer"
          >
            <span>
              {language === 'EN' ? 'Open Full Colour Catalogue' : 'Mở toàn bộ danh mục màu'}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* SECTION 6: "Visualise Your Countertop" — 4 Feature Cards */}
      <section className="py-20 bg-[#1E1E1E] text-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <div className="text-[11px] uppercase tracking-[0.22em] text-[#B8A99A]">
                {language === 'EN' ? '04 / Architectural Tools' : '04 / Công cụ thiết kế'}
              </div>
              <h2 className="font-display-arch text-3xl sm:text-4xl font-light mt-2">
                {t.visualiseHeading}
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <button
              type="button"
              onClick={() => onNavigate('spaces', 'mat-ban-bep')}
              className="text-left p-7 border border-white/15 hover:border-[#B8A99A] bg-white/[0.03] transition-colors group cursor-pointer flex flex-col justify-between min-h-[210px]"
            >
              <div>
                <Eye className="w-6 h-6 text-[#B8A99A] stroke-[1.5]" />
                <h3 className="font-display-arch text-xl font-normal mt-5">
                  {language === 'EN' ? 'View in Room' : 'Phối cảnh trong phòng'}
                </h3>
                <p className="text-xs text-[#C7C1B8] mt-2 leading-relaxed">
                  {language === 'EN'
                    ? 'Test slabs across minimalist, neoclassical, and dark luxury kitchen islands.'
                    : 'Thử màu đảo bếp và vách tường trên các phong cách kiến trúc khác nhau.'}
                </p>
              </div>
              <div className="mt-6 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#B8A99A] group-hover:gap-3 transition-all">
                <span>{language === 'EN' ? 'Launch Studio' : 'Mở công cụ'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </button>

            <button
              type="button"
              onClick={() => onOpenModal('ar')}
              className="text-left p-7 border border-white/15 hover:border-[#7D8A96] bg-white/[0.03] transition-colors group cursor-pointer flex flex-col justify-between min-h-[210px]"
            >
              <div>
                <Compass className="w-6 h-6 text-[#7D8A96] stroke-[1.5]" />
                <h3 className="font-display-arch text-xl font-normal mt-5">
                  {language === 'EN' ? 'AR Experience' : 'Trải nghiệm thực tế AR'}
                </h3>
                <p className="text-xs text-[#C7C1B8] mt-2 leading-relaxed">
                  {language === 'EN'
                    ? 'Project true-scale mineral veining directly onto your site countertop.'
                    : 'Đặt bề mặt đá tỷ lệ thật trực tiếp vào công trình bằng camera.'}
                </p>
              </div>
              <div className="mt-6 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#7D8A96] group-hover:gap-3 transition-all">
                <span>{language === 'EN' ? 'Preview AR' : 'Xem hướng dẫn AR'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </button>

            <button
              type="button"
              onClick={() => onOpenModal('where-to-buy', 'showroom')}
              className="text-left p-7 border border-white/15 hover:border-[#8C6B4F] bg-white/[0.03] transition-colors group cursor-pointer flex flex-col justify-between min-h-[210px]"
            >
              <div>
                <MapPin className="w-6 h-6 text-[#8C6B4F] stroke-[1.5]" />
                <h3 className="font-display-arch text-xl font-normal mt-5">
                  {language === 'EN' ? 'Where to Buy' : 'Showroom & Điểm bán'}
                </h3>
                <p className="text-xs text-[#C7C1B8] mt-2 leading-relaxed">
                  {language === 'EN'
                    ? 'Visit our District 7 Flagship Gallery to view full 3-metre architectural slabs.'
                    : 'Tham quan Flagship Showroom Quận 7 để xem trực tiếp tấm đá khổ lớn.'}
                </p>
              </div>
              <div className="mt-6 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#8C6B4F] group-hover:gap-3 transition-all">
                <span>{language === 'EN' ? 'Find Locations' : 'Xem địa chỉ'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </button>

            <button
              type="button"
              onClick={onOpenSampleCart}
              className="text-left p-7 border border-white/15 hover:border-[#FAF8F5] bg-white/[0.03] transition-colors group cursor-pointer flex flex-col justify-between min-h-[210px]"
            >
              <div>
                <PackageCheck className="w-6 h-6 text-[#FAF8F5] stroke-[1.5]" />
                <h3 className="font-display-arch text-xl font-normal mt-5">
                  {language === 'EN' ? 'Order Samples' : 'Đặt mẫu đá thực tế'}
                </h3>
                <p className="text-xs text-[#C7C1B8] mt-2 leading-relaxed">
                  {language === 'EN'
                    ? 'Curate up to 4 tactile finish samples across Quartz, Porcelain, and Lioli.'
                    : 'Chọn tối đa 4 mẫu đá cầm tay để đối chiếu ánh sáng tại công trình.'}
                </p>
              </div>
              <div className="mt-6 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#FAF8F5] group-hover:gap-3 transition-all">
                <span>{language === 'EN' ? 'Open Sample Box' : 'Mở hộp mẫu'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 7: Inspiration Gallery (Masonry Grid filterable by line + room) */}
      <section id="inspiration-gallery" className="py-20 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <div className="text-[11px] uppercase tracking-[0.22em] text-[#8A8580]">
              {language === 'EN' ? '05 / Built Environments' : '05 / Cảm hứng công trình'}
            </div>
            <h2 className="font-display-arch text-3xl sm:text-4xl font-light mt-2">
              {t.galleryHeading}
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            {/* Filter by Line */}
            <div className="flex flex-wrap gap-1.5">
              {(['all', 'quartz', 'porcelain', 'lioli'] as const).map((lineKey) => (
                <button
                  key={lineKey}
                  type="button"
                  onClick={() => setGalleryLineFilter(lineKey)}
                  className={`px-3 py-2 text-[10px] uppercase tracking-[0.16em] border cursor-pointer ${
                    galleryLineFilter === lineKey
                      ? 'bg-[#1E1E1E] text-[#FAF8F5] border-[#1E1E1E]'
                      : 'bg-white text-[#4C4742] border-[#DED8CE] hover:border-[#1E1E1E]'
                  }`}
                >
                  {lineKey === 'all'
                    ? language === 'EN'
                      ? 'All Lines'
                      : 'Mọi dòng'
                    : BRAND_LINES[lineKey].shortLabel}
                </button>
              ))}
            </div>

            {/* Filter by Room */}
            <div className="flex flex-wrap gap-1.5">
              {(['all', 'Kitchen', 'Bathroom', 'Wall', 'Floor', 'Commercial'] as const).map((roomKey) => (
                <button
                  key={roomKey}
                  type="button"
                  onClick={() => setGalleryRoomFilter(roomKey)}
                  className={`px-3 py-2 text-[10px] uppercase tracking-[0.16em] border cursor-pointer ${
                    galleryRoomFilter === roomKey
                      ? 'bg-[#8C6B4F] text-white border-[#8C6B4F]'
                      : 'bg-[#FAF8F5] text-[#4C4742] border-[#DED8CE] hover:border-[#1E1E1E]'
                  }`}
                >
                  {roomKey === 'all' ? (language === 'EN' ? 'All Rooms' : 'Mọi không gian') : roomKey}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Masonry Grid */}
        {filteredGallery.length === 0 ? (
          <div className="py-14 text-center border border-[#E5E0D8] bg-white text-sm text-[#6B6661]">
            {language === 'EN'
              ? 'No gallery photos match this exact combination. Reset filters to explore all interiors.'
              : 'Chưa có ảnh phù hợp bộ lọc hiện tại. Vui lòng chọn lại bộ lọc.'}
          </div>
        ) : (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {filteredGallery.map((item) => {
              const brand = BRAND_LINES[item.line];
              return (
                <article
                  key={item.id}
                  className="break-inside-avoid group relative overflow-hidden bg-white border border-[#E5E0D8]"
                >
                  <div className={`${item.aspectClass} overflow-hidden bg-[#EAE5DD]`}>
                    <img
                      src={item.image}
                      alt={item.title[language]}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.18em]">
                      <span className="flex items-center gap-1.5 font-medium text-[#1E1E1E]">
                        <span className="w-2 h-2" style={{ backgroundColor: brand.accentColor }} />
                        {brand.shortLabel}
                      </span>
                      <span className="text-[#8A8580]">{item.room}</span>
                    </div>
                    <h3 className="font-display-arch text-lg font-normal text-[#1E1E1E] mt-1.5">
                      {item.title[language]}
                    </h3>
                    <div className="mt-2 flex items-center justify-between text-xs text-[#6B6661]">
                      <span>{item.swatchCode}</span>
                      <span>{item.location}</span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* SECTION 8: Warranty Band */}
      <section className="py-16 sm:py-20 bg-[#EFECE6] border-y border-[#E0DAD0]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="flex items-start gap-6 max-w-2xl">
            <div className="w-14 h-14 border border-[#1E1E1E] bg-[#FAF8F5] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-7 h-7 text-[#1E1E1E] stroke-[1.4]" />
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-[0.22em] text-[#8A8580]">
                {language === 'EN' ? 'Quality Assurance' : 'Cam kết chất lượng chính hãng'}
              </div>
              <h2 className="font-display-arch text-2xl sm:text-3xl font-light text-[#1E1E1E] mt-1">
                {t.warrantyTitle}
              </h2>
              <p className="text-sm text-[#5E5954] mt-2 leading-relaxed">{t.warrantyNote}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('support', 'warranty')}
            className="px-7 py-3.5 border border-[#1E1E1E] bg-[#1E1E1E] text-[#FAF8F5] hover:bg-transparent hover:text-[#1E1E1E] text-xs uppercase tracking-[0.2em] transition-colors shrink-0 cursor-pointer"
          >
            {t.warrantyBtn}
          </button>
        </div>
      </section>

      {/* SECTION 9: Interactive Consultation & Project Quote Form */}
      <section id="consultation-form" className="py-20 sm:py-24 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="text-[11px] uppercase tracking-[0.22em] text-[#8A8580]">
            {language === 'EN' ? '06 / Bespoke Advisory' : '06 / Tư vấn chuyên sâu'}
          </div>
          <h2 className="font-display-arch text-3xl sm:text-4xl font-light mt-2">
            {t.consultHeading}
          </h2>
          <p className="text-sm text-[#5E5954] mt-3">{t.consultSub}</p>
        </div>

        {consultSubmitted ? (
          <div className="bg-white border border-[#1E1E1E] p-10 text-center space-y-4">
            <CheckCircle2 className="w-10 h-10 text-[#8C6B4F] mx-auto" />
            <h3 className="font-display-arch text-2xl font-normal">
              {language === 'EN' ? 'Consultation Request Received' : 'Đã tiếp nhận yêu cầu tư vấn'}
            </h3>
            <p className="text-sm text-[#5E5954] max-w-lg mx-auto">
              {language === 'EN'
                ? `Thank you, ${formName}. Our architectural surfaces specialist will reach out via ${formContactMethod} shortly regarding your ${formLine === 'unsure' ? 'surface selection' : BRAND_LINES[formLine].name} inquiry.`
                : `Cảm ơn ${formName}. Chuyên viên vật liệu sẽ liên hệ qua ${formContactMethod} trong thời gian sớm nhất.`}
            </p>
            <button
              type="button"
              onClick={() => setConsultSubmitted(false)}
              className="mt-4 px-6 py-2.5 border border-[#1E1E1E] text-xs uppercase tracking-[0.18em] cursor-pointer"
            >
              {language === 'EN' ? 'Submit Another Request' : 'Gửi yêu cầu khác'}
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleConsultSubmit}
            className="bg-white border border-[#E5E0D8] p-6 sm:p-10 space-y-7"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-[11px] uppercase tracking-[0.16em] text-[#5E5954] mb-1.5">
                  {language === 'EN' ? 'Full Name *' : 'Họ và tên *'}
                </label>
                <input
                  type="text"
                  required
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder={language === 'EN' ? 'e.g. Minh Nguyen' : 'VD: Nguyễn Minh Anh'}
                  className="w-full px-4 py-3 border border-[#DED8CE] bg-[#FAF8F5] text-sm focus:border-[#1E1E1E] outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.16em] text-[#5E5954] mb-1.5">
                  {language === 'EN' ? 'Role' : 'Vai trò'}
                </label>
                <select
                  value={formRole}
                  onChange={(e) => setFormRole(e.target.value as typeof formRole)}
                  className="w-full px-4 py-3 border border-[#DED8CE] bg-[#FAF8F5] text-sm focus:border-[#1E1E1E] outline-none"
                >
                  <option value="Homeowner">{language === 'EN' ? 'Homeowner' : 'Chủ nhà'}</option>
                  <option value="Architect">{language === 'EN' ? 'Architect' : 'Kiến trúc sư'}</option>
                  <option value="Designer">{language === 'EN' ? 'Interior Designer' : 'Nhà thiết kế nội thất'}</option>
                  <option value="Contractor">{language === 'EN' ? 'Contractor / Developer' : 'Nhà thầu / Chủ đầu tư'}</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.16em] text-[#5E5954] mb-1.5">
                  Email *
                </label>
                <input
                  type="email"
                  required
                  value={formEmail}
                  onChange={(e) => setFormEmail(e.target.value)}
                  placeholder="studio@domain.com"
                  className="w-full px-4 py-3 border border-[#DED8CE] bg-[#FAF8F5] text-sm focus:border-[#1E1E1E] outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.16em] text-[#5E5954] mb-1.5">
                  {language === 'EN' ? 'Phone / Zalo *' : 'Số điện thoại / Zalo *'}
                </label>
                <input
                  type="tel"
                  required
                  value={formPhone}
                  onChange={(e) => setFormPhone(e.target.value)}
                  placeholder="09xx xxx xxx"
                  className="w-full px-4 py-3 border border-[#DED8CE] bg-[#FAF8F5] text-sm focus:border-[#1E1E1E] outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.16em] text-[#5E5954] mb-1.5">
                  {language === 'EN' ? 'City / Province' : 'Thành phố / Tỉnh'}
                </label>
                <input
                  type="text"
                  value={formCity}
                  onChange={(e) => setFormCity(e.target.value)}
                  className="w-full px-4 py-3 border border-[#DED8CE] bg-[#FAF8F5] text-sm focus:border-[#1E1E1E] outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.16em] text-[#5E5954] mb-1.5">
                  {language === 'EN' ? 'Preferred Contact Method' : 'Kênh liên hệ ưu tiên'}
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['Phone', 'Email', 'Zalo'] as const).map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setFormContactMethod(method)}
                      className={`py-3 text-xs border cursor-pointer ${
                        formContactMethod === method
                          ? 'bg-[#1E1E1E] text-[#FAF8F5] border-[#1E1E1E]'
                          : 'bg-[#FAF8F5] text-[#4C4742] border-[#DED8CE]'
                      }`}
                    >
                      {method}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-2 border-t border-[#EEEAE3]">
              <div>
                <label className="block text-[11px] uppercase tracking-[0.16em] text-[#5E5954] mb-1.5">
                  {language === 'EN' ? 'Request Type' : 'Nhu cầu'}
                </label>
                <select
                  value={formRequestType}
                  onChange={(e) => setFormRequestType(e.target.value as typeof formRequestType)}
                  className="w-full px-4 py-3 border border-[#DED8CE] bg-[#FAF8F5] text-sm"
                >
                  <option value="Consultation">{language === 'EN' ? 'Showroom Consultation' : 'Tư vấn tại Showroom'}</option>
                  <option value="Quote">{language === 'EN' ? 'Fabrication & Supply Quote' : 'Báo giá cung cấp & gia công'}</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.16em] text-[#5E5954] mb-1.5">
                  {language === 'EN' ? 'Project Type' : 'Loại công trình'}
                </label>
                <select
                  value={formProjectType}
                  onChange={(e) => setFormProjectType(e.target.value as typeof formProjectType)}
                  className="w-full px-4 py-3 border border-[#DED8CE] bg-[#FAF8F5] text-sm"
                >
                  <option value="Residential">{language === 'EN' ? 'Residential' : 'Nhà ở / Biệt thự'}</option>
                  <option value="Commercial">{language === 'EN' ? 'Commercial / Hospitality' : 'Thương mại / Khách sạn'}</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.16em] text-[#5E5954] mb-1.5">
                  {language === 'EN' ? 'Application' : 'Hạng mục'}
                </label>
                <select
                  value={formApplication}
                  onChange={(e) => setFormApplication(e.target.value)}
                  className="w-full px-4 py-3 border border-[#DED8CE] bg-[#FAF8F5] text-sm"
                >
                  <option value="Kitchen">{language === 'EN' ? 'Kitchen Countertop' : 'Mặt bàn bếp'}</option>
                  <option value="Bathroom">{language === 'EN' ? 'Bathroom Vanity' : 'Phòng tắm'}</option>
                  <option value="Wall">{language === 'EN' ? 'Feature Wall Cladding' : 'Ốp vách trang trí'}</option>
                  <option value="Floor">{language === 'EN' ? 'Flooring' : 'Sàn nhà'}</option>
                  <option value="Outdoor">{language === 'EN' ? 'Outdoor Kitchen / Facade' : 'Ngoài trời / Mặt tiền'}</option>
                  <option value="Other">{language === 'EN' ? 'Other' : 'Hạng mục khác'}</option>
                </select>
              </div>
            </div>

            {/* Interested Line */}
            <div>
              <label className="block text-[11px] uppercase tracking-[0.16em] text-[#5E5954] mb-2">
                {language === 'EN' ? 'Interested Surface Line' : 'Dòng sản phẩm quan tâm'}
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {(['quartz', 'porcelain', 'lioli', 'unsure'] as const).map((lineKey) => {
                  const active = formLine === lineKey;
                  const label =
                    lineKey === 'unsure'
                      ? language === 'EN'
                        ? 'Not sure yet'
                        : 'Chưa xác định'
                      : BRAND_LINES[lineKey].name;
                  return (
                    <button
                      key={lineKey}
                      type="button"
                      onClick={() => setFormLine(lineKey)}
                      className={`py-3 px-3 text-xs border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#1E1E1E] text-[#FAF8F5] border-[#1E1E1E]'
                          : 'bg-[#FAF8F5] text-[#4C4742] border-[#DED8CE]'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Pick up to 3 colours */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-[11px] uppercase tracking-[0.16em] text-[#5E5954]">
                  {language === 'EN'
                    ? `Select up to 3 colours of interest (${selectedConsultSwatches.length}/3)`
                    : `Chọn tối đa 3 mã màu quan tâm (${selectedConsultSwatches.length}/3)`}
                </label>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 max-h-52 overflow-y-auto p-1">
                {SURFACE_SWATCHES.map((sw) => {
                  const chosen = selectedConsultSwatches.includes(sw.id);
                  const brand = BRAND_LINES[sw.line];
                  return (
                    <button
                      key={sw.id}
                      type="button"
                      onClick={() => toggleConsultSwatch(sw.id)}
                      className={`text-left p-2.5 border transition-colors flex items-center gap-2.5 cursor-pointer ${
                        chosen
                          ? 'border-[#1E1E1E] bg-[#F3EFE9]'
                          : 'border-[#E5E0D8] bg-[#FAF8F5] hover:border-[#8A8580]'
                      }`}
                    >
                      <img
                        src={sw.imageSwatch}
                        alt={sw.name}
                        referrerPolicy="no-referrer"
                        className="w-9 h-9 object-cover shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-1 text-[9px] uppercase tracking-wider text-[#8A8580]">
                          <span className="w-1.5 h-1.5" style={{ backgroundColor: brand.accentColor }} />
                          <span className="truncate">{sw.code}</span>
                        </div>
                        <div className="text-xs text-[#1E1E1E] truncate font-medium">{sw.name}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* File upload + notes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-[11px] uppercase tracking-[0.16em] text-[#5E5954] mb-1.5">
                  {language === 'EN' ? 'Attach Drawing / Spec Sheet (JPG, PDF)' : 'Đính kèm bản vẽ (JPG, PDF)'}
                </label>
                <label className="flex items-center gap-3 px-4 py-3 border border-dashed border-[#BEB7AC] bg-[#FAF8F5] text-xs text-[#5E5954] cursor-pointer hover:border-[#1E1E1E]">
                  <Upload className="w-4 h-4 shrink-0" />
                  <span className="truncate">
                    {attachedFile || (language === 'EN' ? 'Choose file from device...' : 'Chọn tệp từ thiết bị...')}
                  </span>
                  <input
                    type="file"
                    accept=".jpg,.jpeg,.png,.pdf"
                    className="hidden"
                    onChange={(e) => setAttachedFile(e.target.files?.[0]?.name || '')}
                  />
                </label>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.16em] text-[#5E5954] mb-1.5">
                  {language === 'EN' ? 'Dimensions / Notes' : 'Ghi chú kích thước / Yêu cầu'}
                </label>
                <input
                  type="text"
                  value={consultNotes}
                  onChange={(e) => setConsultNotes(e.target.value)}
                  placeholder={language === 'EN' ? 'Approximate sqm, timeline...' : 'Diện tích dự kiến, tiến độ...'}
                  className="w-full px-4 py-3 border border-[#DED8CE] bg-[#FAF8F5] text-sm focus:border-[#1E1E1E] outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-[#1E1E1E] text-[#FAF8F5] text-xs uppercase tracking-[0.22em] hover:bg-[#333333] transition-colors cursor-pointer"
            >
              {language === 'EN' ? 'Submit Inquiry' : 'Gửi yêu cầu tư vấn'}
            </button>
          </form>
        )}
      </section>
    </div>
  );
};
