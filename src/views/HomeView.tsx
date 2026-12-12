import React, { useState, useRef, useEffect } from 'react';
import { PageRoute, ProductItem } from '../types';
import { 
  PRODUCTS, ARTICLES_DATA, COMPANY_INFO, 
  FABRICATED_ITEMS, HETTICH_CATEGORIES
} from '../data/catalogData';
import { 
  Play, Pause, ArrowRight, ShieldCheck, Factory, Award, CheckCircle, 
  ChevronRight, ChevronLeft, Sparkles, MapPin, Wrench, 
  Check, Volume2, VolumeX, Layers, Cog
} from 'lucide-react';

interface HomeViewProps {
  onNavigate: (page: PageRoute, subParam?: string) => void;
  onOpenQuoteModal: (productCode?: string) => void;
  onSelectProduct: (product: ProductItem) => void;
  onOpenSitemapModal: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  onNavigate,
  onOpenQuoteModal,
  onSelectProduct,
  onOpenSitemapModal
}) => {
  // Hero video play state
  const [isPlayingHeroVideo, setIsPlayingHeroVideo] = useState(true);
  const [isHeroMuted, setIsHeroMuted] = useState(true);

  // Factory video player state
  const [isPlayingFactoryVideo, setIsPlayingFactoryVideo] = useState(false);
  const [isFactoryVideoMuted, setIsFactoryVideoMuted] = useState(true);

  // Company image slider state
  const [activeCompanySlide, setActiveCompanySlide] = useState(0);

  const companySlides = [
    {
      image: '/assets/aistudio/image_46f63a56.png',
      badge: 'Trụ sở chính & Flagship Showroom IVH',
      title: 'Tòa Nhà IVH Caesarstone – 17A Đường Số 36',
      address: '17A Đường số 36, P. Tân Hưng, Quận 7, TP. Hồ Chí Minh',
      description: 'Tòa nhà kiến trúc góc phố hiện đại với showroom trưng bày hơn 120 mẫu slab đá Caesarstone Quartz, đá nung kết Porcelain khổ lớn và thư viện vật liệu 1:1.'
    },
    {
      image: '/src/assets/images/stone_factory_cnc_craft_1794475091629.jpg',
      badge: 'Xưởng Gia Công Cơ Khí Chính Xác',
      title: 'Nhà Máy Công Nghệ Cao IVH Tây Ninh',
      address: 'Thửa đất 432, Tờ bản đồ 34, Ấp 9, xã Lương Hòa, Tây Ninh',
      description: 'Quy mô hiện đại trang bị máy cắt cầu 5 trục CNC Prism-55, máy mài mòi nước 45° tự động và đội ngũ thợ đào tạo trực tiếp tại Nhật Bản.'
    },
    {
      image: '/src/assets/images/hero_luxury_stone_kitchen_1794475091639.jpg',
      badge: 'Không Gian Trải Nghiệm Mẫu 1:1',
      title: 'Không Gian Bếp Mẫu & Đảo Bếp Cao Cấp',
      address: 'Khu vực trưng bày thực tế tại Showroom Quận 7',
      description: 'Module hoàn thiện mặt đá thạch anh Caesarstone ghép mòi 45° không vết nối, khoét chậu âm và bếp từ phẳng mặt tuyệt đối.'
    },
    {
      image: '/src/assets/images/project_penthouse_wall_1794475093100.jpg',
      badge: 'Công Trình Hoàn Thiện Tiêu Biểu',
      title: 'Vách Đá Nung Kết Khổ Lớn Bookmatched',
      address: 'Dự án Căn hộ Penthouse The Metropole Thủ Thiêm',
      description: 'Ứng dụng tấm đá Lioli khổ lớn 3200x1600mm ghép vân đối xứng liên tục A-B mang lại vẻ đẹp tráng lệ cho không gian phòng khách.'
    }
  ];

  const nextCompanySlide = () => {
    setActiveCompanySlide((prev) => (prev + 1) % companySlides.length);
  };

  const prevCompanySlide = () => {
    setActiveCompanySlide((prev) => (prev - 1 + companySlides.length) % companySlides.length);
  };

  // Subtle auto-advance for company slider (every 5.5s)
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveCompanySlide((prev) => (prev + 1) % companySlides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [companySlides.length]);

  // Horizontal scroll refs for sliders
  const fabScrollRef = useRef<HTMLDivElement>(null);
  const caesarstoneScrollRef = useRef<HTMLDivElement>(null);
  const eggerScrollRef = useRef<HTMLDivElement>(null);
  const hettichScrollRef = useRef<HTMLDivElement>(null);

  const scrollContainer = (ref: React.RefObject<HTMLDivElement | null>, direction: 'left' | 'right') => {
    if (ref.current) {
      const scrollAmount = direction === 'left' ? -380 : 380;
      ref.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  // Specific product category lists
  const porcelainProducts = PRODUCTS.filter((p) => p.material === 'Đá nung kết Porcelain');
  const lioliProducts = PRODUCTS.filter((p) => p.material === 'Lioli');
  const quartzProducts = PRODUCTS.filter((p) => p.material === 'Caesarstone Quartz');
  const eggerProducts = PRODUCTS.filter((p) => p.material === 'Ván gỗ Egger');

  // Caesarstone Section Slideshow Lines (Porcelain -> Lioli Project -> Quartz)
  const [activeCaesarstoneLineIdx, setActiveCaesarstoneLineIdx] = useState(0);
  const caesarstoneLines = [
    {
      id: 'porcelain',
      title: 'Đá nung kết Porcelain',
      badge: 'Nhiệt áp 1200°C · Kháng UV 100%',
      tagline: 'Nén ép 25.000 tấn và nung kết nhiệt độ cao. Chịu sốc nhiệt trực tiếp 300°C từ nồi nóng, hoàn hảo cho mặt bếp, vách lò sưởi và quầy BBQ ngoài trời.',
      materialParam: 'Đá nung kết Porcelain',
      products: porcelainProducts
    },
    {
      id: 'lioli',
      title: 'Lioli Project',
      badge: 'Khổ cực đại 3200×1600mm · Bookmatched Ý',
      tagline: 'Tấm đá nung kết khổ lớn chuyên dụng cho các dự án cao cấp. Ghép vân đối xứng A-B liền mạch không vết cắt ngang cho sảnh khách sạn, penthouse.',
      materialParam: 'Lioli',
      products: lioliProducts
    },
    {
      id: 'quartz',
      title: 'Đá thạch anh Quartz',
      badge: '93% Cốt thạch anh · Bảo hành 25 năm',
      tagline: 'Thương hiệu Caesarstone độc quyền tại Việt Nam. Chứng nhận an toàn thực phẩm NSF 51, không rỗng xốp, chống ố vĩnh viễn và bộ vân Calacatta tinh xảo.',
      materialParam: 'Caesarstone Quartz',
      products: quartzProducts
    }
  ];

  const activeCaesarstoneLine = caesarstoneLines[activeCaesarstoneLineIdx];

  const selectCaesarstoneLine = (idx: number) => {
    setActiveCaesarstoneLineIdx(idx);
    if (caesarstoneScrollRef.current) {
      caesarstoneScrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  };

  const nextCaesarstoneLine = () => {
    selectCaesarstoneLine((activeCaesarstoneLineIdx + 1) % caesarstoneLines.length);
  };

  const prevCaesarstoneLine = () => {
    selectCaesarstoneLine((activeCaesarstoneLineIdx - 1 + caesarstoneLines.length) % caesarstoneLines.length);
  };

  // 3 Articles focusing on real project images and essential experiences
  const featuredNews = ARTICLES_DATA.slice(0, 3);

  return (
    <div className="space-y-16 sm:space-y-24 pb-20">
      {/* =========================================================================
          1. HERO VIDEO NỀN CÔNG TRÌNH (≤8 giây, tắt tiếng, có ảnh poster)
             + HAI NÚT "Xem bảng màu" VÀ "Nhận báo giá"
         ========================================================================= */}
      <section className="relative min-h-[580px] lg:min-h-[680px] flex items-center justify-center overflow-hidden bg-stone-950">
        {/* Background Image / Video Poster */}
        <div className="absolute inset-0 z-0">
          <img
            src="/src/assets/images/hero_luxury_stone_kitchen_1794475091639.jpg"
            alt="Công trình biệt thự cao cấp hoàn thiện đá Caesarstone bởi IVH"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover filter brightness-[0.68] scale-100 transition-transform duration-1000"
          />
          {/* Measured gradient scrim ensuring 4.5:1 text contrast */}
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/45 to-black/35" />
        </div>

        {/* Video Control Badges (≤8s, mute, pause) */}
        <div className="absolute top-6 right-6 z-20 flex items-center gap-2">
          <button
            onClick={() => setIsPlayingHeroVideo(!isPlayingHeroVideo)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/60 hover:bg-black/85 backdrop-blur-md text-white text-xs font-medium border border-white/20 transition-all cursor-pointer"
            title="Bật/Tắt phát video"
          >
            {isPlayingHeroVideo ? (
              <>
                <Pause className="w-3.5 h-3.5 text-amber-400" />
                <span className="hidden sm:inline">Tạm dừng video (≤8s)</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 text-amber-400" />
                <span className="hidden sm:inline">Phát video công trình</span>
              </>
            )}
          </button>

          <button
            onClick={() => setIsHeroMuted(!isHeroMuted)}
            className="p-1.5 rounded-full bg-black/60 hover:bg-black/85 backdrop-blur-md text-white text-xs border border-white/20 transition-all cursor-pointer"
            title="Tắt/Bật âm lượng"
          >
            {isHeroMuted ? <VolumeX className="w-3.5 h-3.5 text-stone-300" /> : <Volume2 className="w-3.5 h-3.5 text-amber-400" />}
          </button>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white py-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs font-semibold mb-6 backdrop-blur-md">
            <Award className="w-4 h-4 text-amber-400" />
            <span>Nhà Phân Phối Độc Quyền Caesarstone Quartz Tại Việt Nam</span>
          </div>

          <h1 className="font-serif-luxury text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white text-balance leading-tight max-w-4xl mx-auto mb-6">
            Đẳng Cấp Đá Nhân Tạo Thượng Hạng &amp; Năng Lực Gia Công Chuẩn Nhật
          </h1>

          <p className="text-base sm:text-lg text-stone-200 max-w-2xl mx-auto mb-10 font-normal leading-relaxed text-balance">
            INTEC VIETNAM HOLDINGS chuyên gia công tinh xảo mòi nước 45° không lộ chỉ keo và phân phối độc quyền Caesarstone Quartz, đá nung kết Porcelain, Lioli khổ lớn, Slate Lite Đức và ván gỗ Egger.
          </p>

          {/* Two Prominent Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
            <button
              onClick={() => onNavigate('products')}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-white hover:bg-stone-100 text-stone-900 font-bold text-sm transition-all shadow-lg hover:shadow-xl cursor-pointer flex items-center justify-center gap-2 group"
            >
              <span>Xem Bảng Màu Đá</span>
              <ArrowRight className="w-4 h-4 text-[#0d3b30] group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => onOpenQuoteModal()}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#0d3b30] hover:bg-[#07221c] text-white font-bold text-sm transition-all shadow-lg hover:shadow-emerald-900/40 border border-emerald-500/30 cursor-pointer flex items-center justify-center gap-2"
            >
              <span>Nhận Báo Giá Dự Toán</span>
              <Sparkles className="w-4 h-4 text-amber-300" />
            </button>
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. HÌNH ẢNH CÔNG TY (Bố trí dọc 1 bên hình 1 bên chữ, hình dạng lướt xem)
             Tham khảo từ web cũ https://intecvietnamholdings.vn/
         ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-stone-50 rounded-2xl border border-stone-200 p-6 sm:p-10 lg:p-12 overflow-hidden shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* CỘT 1 (BÊN TRÁI): HÌNH ẢNH DẠNG LƯỚT XEM TƯƠNG TÁC */}
            <div className="lg:col-span-6 space-y-3">
              {/* Main Active Image Slide Viewport */}
              <div className="rounded-2xl overflow-hidden border border-stone-200 shadow-lg relative group h-[380px] sm:h-[450px] bg-stone-900">
                <img
                  src={companySlides[activeCompanySlide].image}
                  alt={companySlides[activeCompanySlide].title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-all duration-500"
                />

                {/* Scrim Overlay for Captions */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent flex flex-col justify-between p-5 sm:p-6 text-white pointer-events-none">
                  {/* Top Bar on Image: Slide Badge & Counter */}
                  <div className="flex items-center justify-between pointer-events-auto">
                    <span className="bg-emerald-950/85 backdrop-blur-md text-amber-300 text-[11px] font-bold px-3 py-1 rounded-full border border-emerald-700/60 shadow-sm">
                      {companySlides[activeCompanySlide].badge}
                    </span>
                    <span className="bg-black/60 backdrop-blur-md text-stone-300 text-xs font-mono font-semibold px-2.5 py-0.5 rounded-full">
                      0{activeCompanySlide + 1} / 0{companySlides.length}
                    </span>
                  </div>

                  {/* Bottom Captions on Image */}
                  <div className="space-y-1.5 pointer-events-auto">
                    <h3 className="font-serif-luxury text-lg sm:text-xl font-bold text-white drop-shadow-md">
                      {companySlides[activeCompanySlide].title}
                    </h3>
                    <div className="flex items-center gap-1.5 text-xs text-emerald-300 font-medium">
                      <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      <span>{companySlides[activeCompanySlide].address}</span>
                    </div>
                    <p className="text-xs text-stone-300 line-clamp-2 leading-relaxed">
                      {companySlides[activeCompanySlide].description}
                    </p>
                  </div>
                </div>

                {/* Floating Navigation Arrows */}
                <button
                  onClick={prevCompanySlide}
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 hover:bg-black/85 text-white flex items-center justify-center backdrop-blur-md border border-white/20 transition-all cursor-pointer opacity-90 hover:scale-105"
                  aria-label="Xem ảnh trước"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={nextCompanySlide}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 hover:bg-black/85 text-white flex items-center justify-center backdrop-blur-md border border-white/20 transition-all cursor-pointer opacity-90 hover:scale-105"
                  aria-label="Xem ảnh tiếp theo"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>

                {/* Indicator Dots */}
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-20">
                  {companySlides.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveCompanySlide(idx)}
                      className={`h-1.5 rounded-full transition-all cursor-pointer ${
                        activeCompanySlide === idx
                          ? 'w-6 bg-amber-400'
                          : 'w-2 bg-white/50 hover:bg-white'
                      }`}
                      aria-label={`Chuyển đến ảnh ${idx + 1}`}
                    />
                  ))}
                </div>
              </div>

              {/* Thumbnail Strip for Direct Jumping */}
              <div className="grid grid-cols-4 gap-2 pt-1">
                {companySlides.map((slide, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveCompanySlide(idx)}
                    className={`rounded-lg overflow-hidden border transition-all text-left relative h-16 sm:h-20 cursor-pointer ${
                      activeCompanySlide === idx
                        ? 'border-[#0d3b30] ring-2 ring-emerald-500/50 shadow-sm'
                        : 'border-stone-200 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={slide.image}
                      alt={slide.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-1">
                      <span className="text-[9px] text-white font-medium truncate leading-tight">
                        {slide.badge.split('·')[0]}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* CỘT 2 (BÊN PHẢI): VĂN BẢN GIỚI THIỆU CÔNG TY (1 BÊN CHỮ) */}
            <div className="lg:col-span-6 space-y-5">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#0d3b30] bg-emerald-100/70 px-2.5 py-0.5 rounded">
                  Giới Thiệu Về Intec Vietnam Holdings
                </span>
                <span className="text-stone-400 text-xs">·</span>
                <span className="text-xs text-stone-500 font-semibold">Thành lập 2022</span>
              </div>

              <h2 className="font-serif-luxury text-2xl sm:text-3xl lg:text-4xl font-bold text-stone-900 leading-tight">
                Đơn Vị Tiên Phong Trong Gia Công Cơ Khí Chính Xác &amp; Phân Phối Đá Cao Cấp
              </h2>

              <div className="space-y-3.5 text-xs sm:text-sm text-stone-600 leading-relaxed">
                <p>
                  Được thành lập từ năm 2022, <strong>Công ty Cổ phần INTEC VIETNAM HOLDINGS (IVH)</strong> tự hào là đối tác chiến lược và <strong>nhà phân phối độc quyền</strong> thương hiệu đá thạch anh cao cấp số 1 thế giới <strong>Caesarstone Quartz</strong> tại thị trường Việt Nam.
                </p>
                <p>
                  Bên cạnh đó, Intec là điểm đến toàn diện về giải pháp bề mặt thượng hạng với các dòng <strong>đá nung kết Porcelain</strong> chịu nhiệt, <strong>Lioli</strong> tấm khổ lớn cực đại 3200x1600mm, <strong>Slate Lite</strong> đá phiến tự nhiên siêu mỏng công nghệ Đức và <strong>ván gỗ công nghiệp Egger</strong>.
                </p>
                <p>
                  Với hệ thống nhà máy hiện đại đặt tại Tây Ninh cùng đội ngũ kỹ sư, nghệ nhân được <strong>đào tạo bài bản theo quy chuẩn khắt khe của Nhật Bản</strong>, IVH đồng hành cùng các chủ đầu tư, kiến trúc sư trong hàng trăm dự án: <em>căn hộ cao cấp, biệt thự, văn phòng hạng A, cửa hàng bán lẻ, resort, khách sạn, nhà hàng và các khu bất động sản hạng sang</em>.
                </p>
              </div>

              {/* Trust Indicators */}
              <div className="pt-2 grid grid-cols-2 gap-3 text-xs font-semibold text-stone-800 border-t border-stone-200">
                <div className="flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>Độc quyền Caesarstone Quartz</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>Xưởng Tây Ninh chuẩn Nhật</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>Bảo hành chính hãng 10 – 25 năm</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>120+ mẫu slab thực tế tại showroom</span>
                </div>
              </div>

              {/* Action Links */}
              <div className="pt-3 flex flex-wrap items-center gap-4">
                <button
                  onClick={() => onNavigate('about')}
                  className="px-5 py-2.5 rounded-lg bg-[#0d3b30] hover:bg-[#07221c] text-white text-xs font-semibold transition-all shadow-sm cursor-pointer flex items-center gap-1.5"
                >
                  <span>Hồ Sơ Năng Lực Intec</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => onOpenQuoteModal('Tham quan Showroom 17A Đường 36')}
                  className="px-4 py-2.5 rounded-lg border border-stone-300 hover:bg-stone-100 text-stone-800 text-xs font-medium transition-colors cursor-pointer"
                >
                  Đặt Lịch Ghé Showroom
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. HÀNG GIA CÔNG BỐ CỤC LƯỚT XEM
             (Show các không gian sử dụng gia công từ mặt đá như bếp, bàn, đồ kệ trang trí...)
         ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-stone-200 pb-4">
          <div>
            <div className="text-xs uppercase font-bold text-[#0d3b30] tracking-widest mb-1 flex items-center gap-1.5">
              <Wrench className="w-3.5 h-3.5" />
              Năng Lực Hoàn Thiện Tinh Xảo
            </div>
            <h2 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-stone-900">
              Hàng Gia Công Từ Mặt Đá Tự Nhiên &amp; Nhân Tạo
            </h2>
            <p className="text-xs sm:text-sm text-stone-500 mt-1 max-w-2xl">
              Lướt xem các không gian và sản phẩm gia công cơ khí chính xác: Mặt bàn bếp mòi 45°, bàn ăn, đồ kệ trang trí, lavabo âm liền khối và quầy bar.
            </p>
          </div>

          {/* Navigation Scroll Buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => scrollContainer(fabScrollRef, 'left')}
              className="p-2 rounded-lg border border-stone-200 hover:bg-stone-100 text-stone-700 transition-colors cursor-pointer"
              aria-label="Lướt sang trái"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => scrollContainer(fabScrollRef, 'right')}
              className="p-2 rounded-lg border border-stone-200 hover:bg-stone-100 text-stone-700 transition-colors cursor-pointer"
              aria-label="Lướt sang phải"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Horizontal Scroll Carousel */}
        <div
          ref={fabScrollRef}
          className="flex gap-6 overflow-x-auto pb-4 scroll-smooth scrollbar-none snap-x snap-mandatory"
        >
          {FABRICATED_ITEMS.map((item) => (
            <div
              key={item.id}
              onClick={() => onNavigate('spaces', item.spaceSlug)}
              className="w-[300px] sm:w-[360px] shrink-0 bg-white rounded-xl border border-stone-200 hover:border-[#0d3b30] overflow-hidden shadow-xs hover:shadow-xl transition-all cursor-pointer flex flex-col justify-between snap-start group"
            >
              <div className="h-52 relative overflow-hidden bg-stone-100">
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 bg-[#07221c]/85 text-emerald-300 text-[10px] font-bold px-2.5 py-0.5 rounded backdrop-blur-xs">
                  {item.category}
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <h3 className="font-serif-luxury font-bold text-base text-stone-900 group-hover:text-[#0d3b30] transition-colors leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-stone-500 mt-1 line-clamp-2 leading-relaxed">
                    {item.tagline}
                  </p>

                  {/* Highlights */}
                  <ul className="mt-3 space-y-1.5 text-[11px] text-stone-600 border-t border-stone-100 pt-3">
                    {item.features.slice(0, 2).map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <Check className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                        <span className="line-clamp-1">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-xs font-semibold text-[#0d3b30]">
                  <span>Xem không gian ứng dụng</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          4. CAESARSTONE (Slide show từng dòng: Đá nung kết Porcelain, Lioli Project, Đá thạch anh Quartz)
         ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-stone-200 pb-4">
          <div>
            <div className="text-xs uppercase font-bold text-amber-700 tracking-widest mb-1 flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-amber-600" />
              Nhà Phân Phối Độc Quyền Tại Việt Nam
            </div>
            <h2 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-stone-900">
              Caesarstone® – Bộ Sưu Tập Đá Kiến Trúc Theo Từng Dòng
            </h2>
            <p className="text-xs sm:text-sm text-stone-500 mt-1 max-w-2xl">
              Chuyển lướt từng dòng vật liệu chiến lược của hệ sinh thái IVH: Đá nung kết Porcelain, Lioli Project khổ lớn và Đá thạch anh Quartz.
            </p>
          </div>

          {/* Line Slideshow Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs font-mono font-semibold text-stone-500 mr-1">
              Dòng 0{activeCaesarstoneLineIdx + 1} / 0{caesarstoneLines.length}
            </span>
            <button
              onClick={prevCaesarstoneLine}
              className="px-3 py-2 rounded-lg border border-stone-200 hover:bg-stone-100 text-stone-700 text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1"
              aria-label="Dòng sản phẩm trước"
            >
              <ChevronLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Dòng trước</span>
            </button>
            <button
              onClick={nextCaesarstoneLine}
              className="px-3 py-2 rounded-lg bg-[#0d3b30] hover:bg-[#07221c] text-white text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1 shadow-xs"
              aria-label="Dòng sản phẩm tiếp theo"
            >
              <span className="hidden sm:inline">Dòng tiếp</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 3-Line Selector Tabs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {caesarstoneLines.map((line, idx) => {
            const isActive = activeCaesarstoneLineIdx === idx;
            return (
              <button
                key={line.id}
                onClick={() => selectCaesarstoneLine(idx)}
                className={`text-left p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                  isActive
                    ? 'bg-[#07221c] text-white border-[#0d3b30] shadow-md'
                    : 'bg-stone-50 hover:bg-stone-100 text-stone-800 border-stone-200'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                    isActive ? 'bg-emerald-900/80 text-amber-300' : 'bg-stone-200 text-stone-600'
                  }`}>
                    Dòng 0{idx + 1}
                  </span>
                  <span className={`text-[11px] font-mono ${isActive ? 'text-emerald-300' : 'text-stone-500'}`}>
                    {line.products.length} mẫu slab
                  </span>
                </div>
                <div>
                  <div className={`font-serif-luxury text-base font-bold ${isActive ? 'text-white' : 'text-stone-900'}`}>
                    {line.title}
                  </div>
                  <div className={`text-[11px] mt-0.5 line-clamp-1 ${isActive ? 'text-stone-300' : 'text-stone-500'}`}>
                    {line.badge}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Line Spotlight & Product Carousel */}
        <div className="bg-stone-50/70 rounded-2xl border border-stone-200 p-4 sm:p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-200 pb-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-bold text-[#0d3b30] uppercase tracking-wider">
                  {activeCaesarstoneLine.title}
                </span>
                <span className="text-[10px] font-semibold bg-amber-100 text-amber-900 px-2 py-0.5 rounded">
                  {activeCaesarstoneLine.badge}
                </span>
              </div>
              <p className="text-xs text-stone-600 max-w-3xl leading-relaxed">
                {activeCaesarstoneLine.tagline}
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                onClick={() => onNavigate('products', activeCaesarstoneLine.materialParam)}
                className="text-xs font-semibold text-[#0d3b30] hover:underline cursor-pointer"
              >
                Xem tất cả ({activeCaesarstoneLine.products.length})
              </button>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => scrollContainer(caesarstoneScrollRef, 'left')}
                  className="p-2 rounded-lg border border-stone-200 bg-white hover:bg-stone-100 text-stone-700 transition-colors cursor-pointer"
                  aria-label="Lướt sản phẩm sang trái"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => scrollContainer(caesarstoneScrollRef, 'right')}
                  className="p-2 rounded-lg border border-stone-200 bg-white hover:bg-stone-100 text-stone-700 transition-colors cursor-pointer"
                  aria-label="Lướt sản phẩm sang phải"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Horizontal Slideshow of Active Caesarstone Line Products */}
          <div
            ref={caesarstoneScrollRef}
            className="flex gap-6 overflow-x-auto pb-2 scroll-smooth scrollbar-none snap-x snap-mandatory"
          >
            {activeCaesarstoneLine.products.map((product) => (
              <div
                key={product.id}
                onClick={() => onSelectProduct(product)}
                className="w-[280px] sm:w-[320px] shrink-0 bg-white rounded-xl border border-stone-200 hover:border-[#0d3b30] overflow-hidden shadow-xs hover:shadow-xl transition-all cursor-pointer flex flex-col justify-between snap-start group"
              >
                <div className="h-52 relative overflow-hidden bg-stone-100">
                  <img
                    src={product.imageSlab}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 group-hover:opacity-0 transition-all duration-300"
                  />
                  <img
                    src={product.imageDetail}
                    alt={`${product.name} ứng dụng thực tế`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover scale-105 opacity-0 group-hover:opacity-100 transition-all duration-300 absolute inset-0"
                  />
                  <div className="absolute top-2.5 left-2.5 flex items-center gap-1">
                    <span className="font-mono text-[10px] bg-stone-900/80 text-white px-2 py-0.5 rounded">
                      {product.code}
                    </span>
                    {product.isExclusive && (
                      <span className="text-[10px] bg-emerald-800 text-white font-bold px-1.5 py-0.5 rounded">
                        Chính hãng
                      </span>
                    )}
                  </div>
                  <div className="absolute bottom-2 right-2 bg-black/60 text-white text-[10px] px-2 py-0.5 rounded font-mono">
                    {product.thickness.join(' / ')}
                  </div>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider mb-0.5">
                      {activeCaesarstoneLine.title}
                    </div>
                    <h3 className="font-serif-luxury font-bold text-base text-stone-900 group-hover:text-[#0d3b30] transition-colors leading-snug">
                      {product.name}
                    </h3>
                    <p className="text-xs text-stone-500 mt-1 line-clamp-1">
                      {product.pattern} · {product.finish[0]}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between text-xs font-semibold text-[#0d3b30]">
                    <span>Xem thông số slab</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Line Slide Dots */}
          <div className="flex items-center justify-center gap-2 pt-1">
            {caesarstoneLines.map((line, idx) => (
              <button
                key={line.id}
                onClick={() => selectCaesarstoneLine(idx)}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  activeCaesarstoneLineIdx === idx
                    ? 'w-8 bg-[#0d3b30]'
                    : 'w-2.5 bg-stone-300 hover:bg-stone-400'
                }`}
                aria-label={`Chuyển đến dòng ${line.title}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          5. VÁN GỖ EGGER (Slide từng sản phẩm)
         ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-stone-200 pb-4">
          <div>
            <div className="text-xs uppercase font-bold text-amber-800 tracking-widest mb-1 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-amber-700" />
              Nhập Khẩu CHLB Đức / Áo · Tiêu Chuẩn Phát Thải An Toàn E1
            </div>
            <h2 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-stone-900">
              Ván Gỗ Egger – Bề Mặt Nội Thất Đồng Bộ Vân Tự Nhiên
            </h2>
            <p className="text-xs sm:text-sm text-stone-500 mt-1 max-w-2xl">
              Lướt xem từng sản phẩm ván gỗ công nghiệp Egger cao cấp với hiệu ứng vân sồi Feelwood, Deepskin chạm nổi chân thực và bề mặt PerfectSense chống bám vân tay.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onNavigate('products', 'Ván gỗ Egger')}
              className="text-xs font-semibold text-[#0d3b30] hover:underline cursor-pointer"
            >
              Xem tất cả ({eggerProducts.length})
            </button>
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => scrollContainer(eggerScrollRef, 'left')}
                className="p-2 rounded-lg border border-stone-200 hover:bg-stone-100 text-stone-700 transition-colors cursor-pointer"
                aria-label="Lướt ván gỗ Egger sang trái"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => scrollContainer(eggerScrollRef, 'right')}
                className="p-2 rounded-lg border border-stone-200 hover:bg-stone-100 text-stone-700 transition-colors cursor-pointer"
                aria-label="Lướt ván gỗ Egger sang phải"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Egger Product-by-Product Horizontal Carousel */}
        <div
          ref={eggerScrollRef}
          className="flex gap-6 overflow-x-auto pb-4 scroll-smooth scrollbar-none snap-x snap-mandatory"
        >
          {eggerProducts.map((product) => (
            <div
              key={product.id}
              onClick={() => onSelectProduct(product)}
              className="w-[280px] sm:w-[320px] shrink-0 bg-white rounded-xl border border-stone-200 hover:border-[#0d3b30] overflow-hidden shadow-xs hover:shadow-xl transition-all cursor-pointer flex flex-col justify-between snap-start group"
            >
              <div className="h-56 relative overflow-hidden bg-stone-100">
                <img
                  src={product.imageSlab}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 group-hover:opacity-0 transition-all duration-300"
                />
                <img
                  src={product.imageDetail}
                  alt={`${product.name} ứng dụng tủ bếp`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover scale-105 opacity-0 group-hover:opacity-100 transition-all duration-300 absolute inset-0"
                />
                <div className="absolute top-2.5 left-2.5 flex items-center gap-1">
                  <span className="font-mono text-[10px] bg-stone-900/85 text-white px-2 py-0.5 rounded">
                    {product.code}
                  </span>
                  <span className="text-[10px] bg-amber-500 text-stone-950 font-bold px-1.5 py-0.5 rounded">
                    CHLB Đức
                  </span>
                </div>
                <div className="absolute bottom-2 right-2 bg-black/60 text-white text-[10px] px-2 py-0.5 rounded font-mono">
                  {product.thickness.join(' / ')}
                </div>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-[10px] font-bold text-amber-800 uppercase tracking-wider mb-0.5">
                    {product.material} · Chuẩn E1
                  </div>
                  <h3 className="font-serif-luxury font-bold text-base text-stone-900 group-hover:text-[#0d3b30] transition-colors leading-snug">
                    {product.name}
                  </h3>
                  <p className="text-xs text-stone-500 mt-1 line-clamp-1">
                    {product.pattern} · {product.dimensions}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between text-xs font-semibold text-[#0d3b30]">
                  <span>Xem chi tiết mã ván</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          6. HETTICH (Slide các hạng mục sản phẩm kinh doanh)
         ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-stone-200 pb-4">
          <div>
            <div className="text-xs uppercase font-bold text-[#0d3b30] tracking-widest mb-1 flex items-center gap-1.5">
              <Cog className="w-3.5 h-3.5 text-[#0d3b30]" />
              Phụ Kiện Nội Thất Thông Minh CHLB Đức
            </div>
            <h2 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-stone-900">
              Hettich – Các Hạng Mục Phụ Kiện Chuyển Động Kinh Doanh
            </h2>
            <p className="text-xs sm:text-sm text-stone-500 mt-1 max-w-2xl">
              Giải pháp phần cứng nội thất cao cấp từ Đức đồng bộ hoàn hảo cùng mặt đá Caesarstone và ván gỗ Egger: bản lề giảm chấn, ngăn kéo thành mỏng, ray trượt âm và hệ cửa trượt.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onOpenQuoteModal('Catalog & Báo giá phụ kiện Hettich')}
              className="text-xs font-semibold text-[#0d3b30] hover:underline cursor-pointer"
            >
              Nhận catalog Hettich
            </button>
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => scrollContainer(hettichScrollRef, 'left')}
                className="p-2 rounded-lg border border-stone-200 hover:bg-stone-100 text-stone-700 transition-colors cursor-pointer"
                aria-label="Lướt hạng mục Hettich sang trái"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => scrollContainer(hettichScrollRef, 'right')}
                className="p-2 rounded-lg border border-stone-200 hover:bg-stone-100 text-stone-700 transition-colors cursor-pointer"
                aria-label="Lướt hạng mục Hettich sang phải"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Hettich Business Categories Horizontal Carousel */}
        <div
          ref={hettichScrollRef}
          className="flex gap-6 overflow-x-auto pb-4 scroll-smooth scrollbar-none snap-x snap-mandatory"
        >
          {HETTICH_CATEGORIES.map((item) => (
            <div
              key={item.id}
              onClick={() => onOpenQuoteModal(`Hettich - ${item.title}`)}
              className="w-[300px] sm:w-[350px] shrink-0 bg-white rounded-xl border border-stone-200 hover:border-[#0d3b30] overflow-hidden shadow-xs hover:shadow-xl transition-all cursor-pointer flex flex-col justify-between snap-start group"
            >
              <div className="h-48 relative overflow-hidden bg-stone-900">
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                <div className="absolute top-3 left-3 flex items-center gap-1.5">
                  <span className="bg-[#07221c]/90 text-amber-300 text-[10px] font-bold px-2.5 py-0.5 rounded backdrop-blur-xs border border-emerald-700/60">
                    {item.code}
                  </span>
                </div>
                <div className="absolute bottom-3 left-3 right-3 text-[11px] font-medium text-stone-200">
                  {item.series}
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <div className="text-[10px] font-bold text-[#0d3b30] uppercase tracking-wider mb-1">
                    {item.application}
                  </div>
                  <h3 className="font-serif-luxury font-bold text-base text-stone-900 group-hover:text-[#0d3b30] transition-colors leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-stone-500 mt-1.5 line-clamp-2 leading-relaxed">
                    {item.tagline}
                  </p>

                  <ul className="mt-3 space-y-1.5 text-[11px] text-stone-600 border-t border-stone-100 pt-3">
                    {item.highlights.slice(0, 2).map((hl, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <Check className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                        <span className="line-clamp-1">{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-xs font-semibold text-[#0d3b30]">
                  <span>Tư vấn &amp; báo giá hạng mục</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          7. VIDEO KỸ THUẬT GIA CÔNG HÀNG VỚI TRANG THIẾT BỊ HIỆN ĐẠI
         ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-stone-900 text-white rounded-2xl p-6 sm:p-10 lg:p-12 border border-stone-800 shadow-2xl space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-stone-800 pb-6">
            <div>
              <div className="text-xs uppercase font-bold text-amber-400 tracking-widest mb-1 flex items-center gap-1.5">
                <Factory className="w-4 h-4 text-emerald-400" />
                Nhà Máy Tây Ninh Chuẩn Nhật Bản
              </div>
              <h2 className="font-serif-luxury text-2xl sm:text-4xl font-bold text-white">
                Video Kỹ Thuật Gia Công &amp; Trang Thiết Bị Hiện Đại
              </h2>
              <p className="text-xs sm:text-sm text-stone-400 mt-1 max-w-2xl">
                Quy trình cắt mòi nước 45°, ép keo đồng chất giấu mí nối và khoét bồn rửa âm bàn trên máy CNC 5 trục với độ chính xác cơ khí tuyệt đối.
              </p>
            </div>

            <button
              onClick={() => onOpenQuoteModal('Gia công theo bản vẽ kỹ thuật')}
              className="px-5 py-2.5 bg-amber-400 hover:bg-amber-300 text-stone-950 font-bold text-xs rounded-xl transition-colors cursor-pointer shrink-0"
            >
              Gửi Bản Vẽ Báo Giá Gia Công
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Interactive Video Player */}
            <div className="lg:col-span-7 rounded-xl overflow-hidden border border-stone-800 relative bg-black aspect-video shadow-2xl flex items-center justify-center group">
              <img
                src="/src/assets/images/stone_factory_cnc_craft_1794475091629.jpg"
                alt="Video quy trình gia công xưởng đá chuẩn Nhật của IVH"
                className={`w-full h-full object-cover transition-opacity duration-300 ${
                  isPlayingFactoryVideo ? 'opacity-90' : 'opacity-60'
                }`}
              />

              {/* Video Play Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-between p-4 sm:p-6">
                <div className="flex items-center justify-between text-xs">
                  <span className="bg-emerald-950/80 text-emerald-300 px-2.5 py-1 rounded-full border border-emerald-700/60 font-medium">
                    Nhà máy IVH · Máy CNC 5 Trục Prism-55
                  </span>
                  <span className="text-stone-300 font-mono text-[11px]">04:28 · 4K UHD</span>
                </div>

                {/* Big Play Button in Center */}
                <div className="flex items-center justify-center">
                  <button
                    onClick={() => setIsPlayingFactoryVideo(!isPlayingFactoryVideo)}
                    className="w-16 h-16 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center shadow-2xl transition-transform hover:scale-110 cursor-pointer"
                    aria-label={isPlayingFactoryVideo ? 'Tạm dừng video' : 'Phát video kỹ thuật'}
                  >
                    {isPlayingFactoryVideo ? (
                      <Pause className="w-7 h-7 fill-white" />
                    ) : (
                      <Play className="w-7 h-7 fill-white ml-1" />
                    )}
                  </button>
                </div>

                {/* Bottom Bar Info */}
                <div className="flex items-center justify-between text-xs text-stone-300">
                  <span>Trực quan hóa đường cắt mòi 45° kín mí không vết nối</span>
                  <button
                    onClick={() => setIsFactoryVideoMuted(!isFactoryVideoMuted)}
                    className="p-1 hover:text-white"
                  >
                    {isFactoryVideoMuted ? <VolumeX className="w-4 h-4 text-stone-400" /> : <Volume2 className="w-4 h-4 text-amber-400" />}
                  </button>
                </div>
              </div>
            </div>

            {/* Modern Equipment Specifications */}
            <div className="lg:col-span-5 space-y-3.5">
              <div className="p-3.5 rounded-xl bg-stone-950 border border-stone-800 space-y-1">
                <div className="text-xs font-bold text-amber-400 flex items-center gap-1.5">
                  <Wrench className="w-3.5 h-3.5" />
                  1. Máy Cắt Cầu 5 Trục CNC Prism-55
                </div>
                <p className="text-[11px] text-stone-400 leading-relaxed">
                  Làm mát liên tục bằng nước áp lực chống nứt nhiệt vi mô. Cắt mòi nước 45° cho đảo bếp, chậu rửa âm và các góc lượn tròn 3D phức tạp với sai số dưới 0.1mm.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-stone-950 border border-stone-800 space-y-1">
                <div className="text-xs font-bold text-amber-400 flex items-center gap-1.5">
                  <Wrench className="w-3.5 h-3.5" />
                  2. Máy Mài Mép &amp; Đánh Bóng Tự Động
                </div>
                <p className="text-[11px] text-stone-400 leading-relaxed">
                  Đầu mài đa cấp hoàn thiện mép cạnh từ Eased, Mitered đến Bullnose, đảm bảo độ bóng đồng đều 100% với mặt slab ban đầu.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-stone-950 border border-stone-800 space-y-1">
                <div className="text-xs font-bold text-amber-400 flex items-center gap-1.5">
                  <Wrench className="w-3.5 h-3.5" />
                  3. Thiết Bị Đo Quét Laser 3D Hiện Trường
                </div>
                <p className="text-[11px] text-stone-400 leading-relaxed">
                  Quét số hóa độ nghiêng tường và kết cấu tại căn hộ trước khi cắt đá tại xưởng, loại bỏ hoàn toàn việc chỉnh sửa bụi bặm tại nhà khách hàng.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-stone-950 border border-stone-800 space-y-1">
                <div className="text-xs font-bold text-amber-400 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  4. Kỹ Sư Đào Tạo Trực Tiếp Tại Nhật Bản
                </div>
                <p className="text-[11px] text-stone-400 leading-relaxed">
                  Quy chuẩn kiểm tra độ phẳng thước nhôm và mối ghép keo đồng màu bởi chuyên gia có chứng chỉ tay nghề từ Nhật Bản.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          8. 3 BÀI TIN TỨC NỔI BẬT
             (Hình ảnh thi công dự án, các kinh nghiệm cần biết)
         ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-stone-200 pb-4">
          <div>
            <div className="text-xs uppercase font-bold text-[#0d3b30] tracking-widest mb-1">
              Thực Tế Công Trình &amp; Cẩm Nang Kỹ Thuật
            </div>
            <h2 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-stone-900">
              3 Bài Tin Tức Nổi Bật: Thi Công Dự Án &amp; Kinh Nghiệm Cần Biết
            </h2>
            <p className="text-xs sm:text-sm text-stone-500 mt-1 max-w-2xl">
              Ghi lại quy trình thi công thực tế tại công trình cao cấp và những kiến thức quan trọng khi chọn đá nhân tạo cho mặt bếp, phòng tắm và ốp vách.
            </p>
          </div>

          <button
            onClick={() => onNavigate('news')}
            className="text-xs sm:text-sm font-semibold text-[#0d3b30] hover:text-[#07221c] flex items-center gap-1 cursor-pointer shrink-0"
          >
            <span>Xem tất cả tin tức</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredNews.map((article) => (
            <div
              key={article.id}
              onClick={() => onNavigate('news', article.id)}
              className="group bg-white rounded-xl border border-stone-200 hover:border-[#0d3b30] overflow-hidden shadow-xs hover:shadow-xl transition-all cursor-pointer flex flex-col justify-between"
            >
              <div className="h-48 relative overflow-hidden bg-stone-100">
                <img
                  src={article.coverImage}
                  alt={article.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-md text-stone-200 text-[10px] font-semibold px-2.5 py-0.5 rounded">
                  {article.category}
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <div className="text-[11px] text-stone-400 mb-1 flex items-center gap-2">
                    <span>{article.date}</span>
                    <span>·</span>
                    <span>{article.readTime}</span>
                  </div>

                  <h3 className="font-serif-luxury font-bold text-base text-stone-900 group-hover:text-[#0d3b30] transition-colors leading-snug line-clamp-2">
                    {article.title}
                  </h3>

                  <p className="text-xs text-stone-500 mt-2 line-clamp-2 leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>

                <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-xs font-semibold text-[#0d3b30]">
                  <span>Đọc bài phân tích</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Booking Consultation Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-gradient-to-r from-[#07221c] to-[#0d3b30] p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-serif-luxury text-xl font-bold">
              Cần Tư Vấn Quy Cách Mòi Nước 45° Hoặc Nhận Báo Giá Dự Toán?
            </h3>
            <p className="text-xs text-stone-300 mt-1">
              Hotline hỗ trợ kỹ thuật: <strong>{COMPANY_INFO.phoneDisplay}</strong> · Showroom mở cửa từ 8:30 – 18:00
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => onOpenQuoteModal()}
              className="px-5 py-2.5 bg-amber-400 hover:bg-amber-300 text-stone-950 font-bold text-xs rounded-lg transition-colors cursor-pointer"
            >
              Nhận Báo Giá Ngay
            </button>
            <button
              onClick={onOpenSitemapModal}
              className="px-4 py-2.5 border border-white/30 hover:bg-white/10 text-white font-medium text-xs rounded-lg transition-colors cursor-pointer"
            >
              Sơ Đồ Trang &amp; 301
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
