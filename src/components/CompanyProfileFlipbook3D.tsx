import React, { useState, useEffect, useCallback, useRef } from 'react';
import { COMPANY_INFO } from '../data/catalogData';
import {
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  BookOpen,
  Award,
  Factory,
  ShieldCheck,
  MapPin,
  Phone,
  Mail,
  CheckCircle2,
  Maximize2,
  Minimize2,
  Sparkles,
} from 'lucide-react';

interface CompanyProfileFlipbook3DProps {
  onOpenQuoteModal: () => void;
}

interface LeafData {
  id: number;
  frontLabel: string;
  backLabel: string;
  renderFront: () => React.ReactNode;
  renderBack: () => React.ReactNode;
}

export const CompanyProfileFlipbook3D: React.FC<CompanyProfileFlipbook3DProps> = ({
  onOpenQuoteModal,
}) => {
  // Desktop double-spread state: 0 = front cover, 1..4 = interior spreads, 5 = back cover
  const [currentLeaf, setCurrentLeaf] = useState(0);
  const [turningLeaf, setTurningLeaf] = useState<number | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Mobile single-page state (0..9)
  const [mobilePageIdx, setMobilePageIdx] = useState(0);
  const [mobileFlipping, setMobileFlipping] = useState<'next' | 'prev' | null>(null);

  const turnTimerRef = useRef<number | null>(null);
  const totalLeaves = 5;

  const triggerLeafTurn = useCallback((leafIdx: number, nextLeafState: number) => {
    setTurningLeaf(leafIdx);
    setCurrentLeaf(nextLeafState);
    if (turnTimerRef.current) {
      window.clearTimeout(turnTimerRef.current);
    }
    turnTimerRef.current = window.setTimeout(() => {
      setTurningLeaf(null);
    }, 720);
  }, []);

  const handleNextSpread = useCallback(() => {
    if (currentLeaf < totalLeaves) {
      triggerLeafTurn(currentLeaf, currentLeaf + 1);
    }
  }, [currentLeaf, totalLeaves, triggerLeafTurn]);

  const handlePrevSpread = useCallback(() => {
    if (currentLeaf > 0) {
      triggerLeafTurn(currentLeaf - 1, currentLeaf - 1);
    }
  }, [currentLeaf, triggerLeafTurn]);

  const jumpToSpread = (targetLeaf: number) => {
    if (targetLeaf === currentLeaf) return;
    const pivot = targetLeaf > currentLeaf ? currentLeaf : targetLeaf;
    triggerLeafTurn(pivot, targetLeaf);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        handleNextSpread();
      } else if (e.key === 'ArrowLeft') {
        handlePrevSpread();
      } else if (e.key === 'Escape' && isFullscreen) {
        setIsFullscreen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNextSpread, handlePrevSpread, isFullscreen]);

  useEffect(() => {
    return () => {
      if (turnTimerRef.current) {
        window.clearTimeout(turnTimerRef.current);
      }
    };
  }, []);

  const leaves: LeafData[] = [
    // LEAF 0: Front Cover (Front) & Page 1 Giới thiệu (Back)
    {
      id: 0,
      frontLabel: 'Trang bìa',
      backLabel: 'Trang 01 · Giới thiệu',
      renderFront: () => (
        <div className="h-full w-full bg-gradient-to-br from-[#07221c] via-[#0d3b30] to-[#041410] text-white p-7 sm:p-9 flex flex-col justify-between relative overflow-hidden select-none">
          {/* Subtle luxury architectural background */}
          <img
            src="/assets/aistudio/image_46f63a56.png"
            alt="Tòa nhà IVH Caesarstone"
            className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-luminosity"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#041410] via-[#07221c]/75 to-transparent" />
          {/* Decorative gold framing */}
          <div className="absolute inset-4 border border-amber-400/30 rounded-lg pointer-events-none" />

          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded bg-amber-400 text-stone-950 font-serif-luxury font-bold text-lg flex items-center justify-center shadow-md">
                IVH
              </div>
              <div>
                <div className="text-[10px] tracking-[0.22em] text-amber-300 font-bold uppercase">
                  Company Profile
                </div>
                <div className="text-[11px] text-stone-300 font-medium">
                  Ấn Bản 2022 – 2026
                </div>
              </div>
            </div>
            <span className="text-[10px] font-mono uppercase tracking-widest bg-white/10 border border-white/20 px-2.5 py-1 rounded">
              3D Flipbook
            </span>
          </div>

          <div className="relative z-10 space-y-4 my-auto py-4">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-amber-300 uppercase tracking-widest">
              <Award className="w-3.5 h-3.5" />
              <span>Độc Quyền Caesarstone · Chuẩn Nhật</span>
            </div>
            <h3 className="font-serif-luxury text-3xl sm:text-4xl font-bold leading-tight text-white">
              HỒ SƠ NĂNG LỰC
              <span className="block text-amber-400 text-2xl sm:text-3xl mt-1">
                INTEC VIETNAM HOLDINGS
              </span>
            </h3>
            <p className="text-xs sm:text-sm text-stone-300 leading-relaxed max-w-sm">
              Đơn vị tiên phong gia công cơ khí chính xác chuẩn Nhật Bản &amp; phân phối các giải pháp đá nhân tạo, ván gỗ Egger và phụ kiện Hettich hàng đầu thế giới.
            </p>
          </div>

          <div className="relative z-10 pt-4 border-t border-white/15 flex items-center justify-between text-[11px] text-stone-300">
            <span>TP. Hồ Chí Minh · Tây Ninh · Toàn Quốc</span>
            <span className="text-amber-300 font-semibold flex items-center gap-1 animate-pulse">
              Nhấn để mở trang <ChevronRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>
      ),
      renderBack: () => (
        <div className="h-full w-full bg-[#fdfcf9] text-stone-800 p-6 sm:p-8 flex flex-col justify-between select-none">
          <div className="flex items-center justify-between border-b border-stone-200 pb-3">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#0d3b30]">
              01 · Tổng Quan Doanh Nghiệp
            </span>
            <span className="text-[10px] font-mono text-stone-400">Trang 01</span>
          </div>

          <div className="space-y-4 my-auto py-2">
            <div className="rounded-xl overflow-hidden border border-stone-200 h-44 relative shadow-sm">
              <img
                src="/assets/aistudio/image_46f63a56.png"
                alt="Trụ sở IVH Caesarstone Quận 7"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-3 text-white">
                <div className="text-[10px] text-amber-300 font-bold uppercase">Flagship Showroom</div>
                <div className="text-xs font-semibold">17A Đường số 36, P. Tân Hưng, Q.7, TP.HCM</div>
              </div>
            </div>

            <div>
              <h4 className="font-serif-luxury text-xl font-bold text-stone-900">
                Khởi Nguồn Từ Chuẩn Mực Tinh Xảo
              </h4>
              <p className="text-xs text-stone-600 mt-1.5 leading-relaxed">
                Thành lập năm <strong>2022</strong>, <strong>INTEC VIETNAM HOLDINGS (IVH)</strong> định vị là cầu nối mang chuẩn vật liệu toàn cầu kết hợp cùng kỷ luật gia công khắt khe của Nhật Bản vào kiến trúc thượng hạng Việt Nam.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-1">
              <div className="p-2.5 rounded-lg bg-stone-100 border border-stone-200 text-center">
                <div className="font-serif-luxury text-lg font-bold text-[#0d3b30]">2022</div>
                <div className="text-[10px] text-stone-500">Năm thành lập</div>
              </div>
              <div className="p-2.5 rounded-lg bg-stone-100 border border-stone-200 text-center">
                <div className="font-serif-luxury text-lg font-bold text-[#0d3b30]">120+</div>
                <div className="text-[10px] text-stone-500">Mẫu slab 1:1</div>
              </div>
              <div className="p-2.5 rounded-lg bg-stone-100 border border-stone-200 text-center">
                <div className="font-serif-luxury text-lg font-bold text-[#0d3b30]">25 Năm</div>
                <div className="text-[10px] text-stone-500">Bảo hành hãng</div>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-stone-200 flex items-center justify-between text-[10px] text-stone-400">
            <span>INTEC VIETNAM HOLDINGS</span>
            <span>Nhấn trang trái để lùi ←</span>
          </div>
        </div>
      ),
    },

    // LEAF 1: Page 2 Hệ sinh thái thương hiệu (Front) & Page 3 Nhà máy Tây Ninh (Back)
    {
      id: 1,
      frontLabel: 'Trang 02 · Thương hiệu',
      backLabel: 'Trang 03 · Nhà máy Nhật',
      renderFront: () => (
        <div className="h-full w-full bg-[#fdfcf9] text-stone-800 p-6 sm:p-8 flex flex-col justify-between select-none">
          <div className="flex items-center justify-between border-b border-stone-200 pb-3">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#0d3b30]">
              02 · Hệ Sinh Thái Vật Liệu Độc Quyền
            </span>
            <span className="text-[10px] font-mono text-stone-400">Trang 02</span>
          </div>

          <div className="space-y-3 my-auto py-2">
            <h4 className="font-serif-luxury text-xl font-bold text-stone-900">
              Giải Pháp Bề Mặt &amp; Phụ Kiện Đồng Bộ
            </h4>

            <div className="space-y-2">
              <div className="p-2.5 rounded-lg bg-emerald-50/70 border border-emerald-200 flex items-start gap-2.5">
                <Award className="w-4 h-4 text-[#0d3b30] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold text-stone-900">
                    Caesarstone® Quartz <span className="text-[10px] text-amber-700 font-bold">(Độc quyền VN)</span>
                  </div>
                  <p className="text-[11px] text-stone-600">93% cốt thạch anh, kháng ố tuyệt đối, chứng chỉ thực phẩm NSF 51.</p>
                </div>
              </div>

              <div className="p-2.5 rounded-lg bg-stone-50 border border-stone-200 flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold text-stone-900">Đá Nung Kết Porcelain &amp; Lioli Project</div>
                  <p className="text-[11px] text-stone-600">Chịu nhiệt 1000°C, tấm khổ lớn 3200×1600mm ghép vân Bookmatched Ý.</p>
                </div>
              </div>

              <div className="p-2.5 rounded-lg bg-stone-50 border border-stone-200 flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold text-stone-900">Slate Lite (Đức) &amp; Ván Gỗ Egger (Đức/Áo)</div>
                  <p className="text-[11px] text-stone-600">Đá phiến siêu mỏng 2mm uốn cong cùng ván gỗ E1 chuẩn Châu Âu.</p>
                </div>
              </div>

              <div className="p-2.5 rounded-lg bg-stone-50 border border-stone-200 flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold text-stone-900">Phụ Kiện Chuyển Động Hettich (CHLB Đức)</div>
                  <p className="text-[11px] text-stone-600">Bản lề Sensys, ngăn kéo AvanTech YOU 13mm, cửa trượt WingLine L.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-stone-200 flex items-center justify-between text-[10px] text-stone-400">
            <span>Phân phối chính hãng CO/CQ</span>
            <span className="text-[#0d3b30] font-semibold">Lật trang tiếp →</span>
          </div>
        </div>
      ),
      renderBack: () => (
        <div className="h-full w-full bg-[#fdfcf9] text-stone-800 p-6 sm:p-8 flex flex-col justify-between select-none">
          <div className="flex items-center justify-between border-b border-stone-200 pb-3">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#0d3b30]">
              03 · Nhà Máy Công Nghệ Cao Tây Ninh
            </span>
            <span className="text-[10px] font-mono text-stone-400">Trang 03</span>
          </div>

          <div className="space-y-3.5 my-auto py-2">
            <div className="rounded-xl overflow-hidden border border-stone-200 h-44 relative shadow-sm">
              <img
                src="/src/assets/images/stone_factory_cnc_craft_1794475091629.jpg"
                alt="Nhà máy gia công CNC chuẩn Nhật"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-2.5 left-2.5 bg-[#07221c]/90 text-amber-300 text-[10px] font-bold px-2.5 py-0.5 rounded">
                CNC 5-Axis Prism-55
              </div>
            </div>

            <div>
              <h4 className="font-serif-luxury text-xl font-bold text-stone-900">
                Năng Lực Sản Xuất Chuẩn Nhật Bản
              </h4>
              <p className="text-xs text-stone-600 mt-1.5 leading-relaxed">
                Đặt tại <strong>Lương Hòa, Bến Lức, Tây Ninh</strong>, nhà máy IVH vận hành khép kín với dây chuyền máy CNC 5 trục làm mát bằng nước áp lực cao, máy mài cạnh đa cấp và hệ thống quét Laser 3D hiện trường.
              </p>
            </div>

            <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-[11px] text-amber-950 space-y-1">
              <div className="font-bold flex items-center gap-1.5">
                <Factory className="w-3.5 h-3.5 text-amber-700" />
                Nhân Sự Tu Nghiệp Tại Nhật Bản
              </div>
              <p className="text-amber-900">
                Đội ngũ kỹ sư kết cấu và nghệ nhân ghép mòi trực tiếp đào tạo tay nghề tại các xưởng đá Nhật Bản, kiểm soát sai số cơ khí &lt; 0.1mm.
              </p>
            </div>
          </div>

          <div className="pt-3 border-t border-stone-200 flex items-center justify-between text-[10px] text-stone-400">
            <span>Công suất dự án quy mô lớn</span>
            <span>Lùi trang ←</span>
          </div>
        </div>
      ),
    },

    // LEAF 2: Page 4 Kỹ thuật gia công 45° (Front) & Page 5 Không gian ứng dụng (Back)
    {
      id: 2,
      frontLabel: 'Trang 04 · Kỹ thuật 45°',
      backLabel: 'Trang 05 · Không gian',
      renderFront: () => (
        <div className="h-full w-full bg-[#fdfcf9] text-stone-800 p-6 sm:p-8 flex flex-col justify-between select-none">
          <div className="flex items-center justify-between border-b border-stone-200 pb-3">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#0d3b30]">
              04 · Chuẩn Mực Kỹ Thuật Gia Công
            </span>
            <span className="text-[10px] font-mono text-stone-400">Trang 04</span>
          </div>

          <div className="space-y-3 my-auto py-2">
            <h4 className="font-serif-luxury text-xl font-bold text-stone-900">
              Quy Trình Kiểm Soát Chất Lượng 4 Bước
            </h4>

            <div className="space-y-2.5 text-xs">
              <div className="flex gap-3 items-start p-2.5 rounded-lg bg-white border border-stone-200 shadow-2xs">
                <span className="w-6 h-6 rounded-md bg-[#0d3b30] text-white font-bold text-[11px] flex items-center justify-center shrink-0">
                  01
                </span>
                <div>
                  <div className="font-bold text-stone-900">Khảo Sát Laser 3D Hiện Trường</div>
                  <p className="text-[11px] text-stone-500">Số hóa kích thước tủ &amp; độ nghiêng tường chính xác đến từng milimet trước khi cắt.</p>
                </div>
              </div>

              <div className="flex gap-3 items-start p-2.5 rounded-lg bg-white border border-stone-200 shadow-2xs">
                <span className="w-6 h-6 rounded-md bg-[#0d3b30] text-white font-bold text-[11px] flex items-center justify-center shrink-0">
                  02
                </span>
                <div>
                  <div className="font-bold text-stone-900">Cắt Mòi Nước 45° Không Lộ Chỉ Keo</div>
                  <p className="text-[11px] text-stone-500">Ép keo đồng màu chuyên dụng tạo cảm giác đảo bếp đúc nguyên khối liền lạc.</p>
                </div>
              </div>

              <div className="flex gap-3 items-start p-2.5 rounded-lg bg-white border border-stone-200 shadow-2xs">
                <span className="w-6 h-6 rounded-md bg-[#0d3b30] text-white font-bold text-[11px] flex items-center justify-center shrink-0">
                  03
                </span>
                <div>
                  <div className="font-bold text-stone-900">Khoét Chậu Âm Bo Góc R ≥ 10mm</div>
                  <p className="text-[11px] text-stone-500">Triệt tiêu ứng suất nhiệt quanh bếp từ và chậu rửa, ngăn ngừa vi nứt góc.</p>
                </div>
              </div>

              <div className="flex gap-3 items-start p-2.5 rounded-lg bg-white border border-stone-200 shadow-2xs">
                <span className="w-6 h-6 rounded-md bg-[#0d3b30] text-white font-bold text-[11px] flex items-center justify-center shrink-0">
                  04
                </span>
                <div>
                  <div className="font-bold text-stone-900">Nghiệm Thu Thước Nhôm &amp; Bảo Vệ</div>
                  <p className="text-[11px] text-stone-500">Kiểm tra độ phẳng, độ bóng mép cạnh và kích hoạt bảo hành điện tử chính hãng.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-stone-200 flex items-center justify-between text-[10px] text-stone-400">
            <span>Tiêu chuẩn Nhật Bản</span>
            <span className="text-[#0d3b30] font-semibold">Lật trang tiếp →</span>
          </div>
        </div>
      ),
      renderBack: () => (
        <div className="h-full w-full bg-[#fdfcf9] text-stone-800 p-6 sm:p-8 flex flex-col justify-between select-none">
          <div className="flex items-center justify-between border-b border-stone-200 pb-3">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#0d3b30]">
              05 · Không Gian Ứng Dụng Thực Tế
            </span>
            <span className="text-[10px] font-mono text-stone-400">Trang 05</span>
          </div>

          <div className="space-y-3 my-auto py-2">
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-lg overflow-hidden border border-stone-200 h-32 relative">
                <img
                  src="/src/assets/images/hero_luxury_stone_kitchen_1794475091639.jpg"
                  alt="Không gian bếp cao cấp"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 inset-x-0 bg-black/70 px-2 py-1 text-[10px] text-white font-semibold">
                  Đảo Bếp &amp; Mặt Bàn
                </div>
              </div>
              <div className="rounded-lg overflow-hidden border border-stone-200 h-32 relative">
                <img
                  src="/src/assets/images/project_penthouse_wall_1794475093100.jpg"
                  alt="Vách đá Bookmatched"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 inset-x-0 bg-black/70 px-2 py-1 text-[10px] text-white font-semibold">
                  Vách Bookmatched
                </div>
              </div>
            </div>

            <h4 className="font-serif-luxury text-lg font-bold text-stone-900">
              Đa Dạng Công Năng Kiến Trúc
            </h4>

            <div className="grid grid-cols-2 gap-2 text-[11px]">
              <div className="p-2.5 rounded-lg bg-stone-50 border border-stone-200">
                <div className="font-bold text-[#0d3b30]">Bếp &amp; Phòng Ăn</div>
                <p className="text-stone-500 mt-0.5">Đảo bếp mòi 45°, bàn ăn nguyên tấm chịu nhiệt.</p>
              </div>
              <div className="p-2.5 rounded-lg bg-stone-50 border border-stone-200">
                <div className="font-bold text-[#0d3b30]">Phòng Tắm &amp; Spa</div>
                <p className="text-stone-500 mt-0.5">Lavabo đúc liền khối dốc nước chống ẩm mốc.</p>
              </div>
              <div className="p-2.5 rounded-lg bg-stone-50 border border-stone-200">
                <div className="font-bold text-[#0d3b30]">Sảnh &amp; Ốp Vách</div>
                <p className="text-stone-500 mt-0.5">Tấm Lioli 3.2m không mối ngang cho tiền sảnh.</p>
              </div>
              <div className="p-2.5 rounded-lg bg-stone-50 border border-stone-200">
                <div className="font-bold text-[#0d3b30]">Ngoại Thất &amp; BBQ</div>
                <p className="text-stone-500 mt-0.5">Porcelain &amp; Slate Lite kháng UV, chịu thời tiết.</p>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-stone-200 flex items-center justify-between text-[10px] text-stone-400">
            <span>Đồng bộ đá – gỗ – phụ kiện</span>
            <span>Lùi trang ←</span>
          </div>
        </div>
      ),
    },

    // LEAF 3: Page 6 Dự án tiêu biểu (Front) & Page 7 Bảo hành & Chứng chỉ (Back)
    {
      id: 3,
      frontLabel: 'Trang 06 · Dự án',
      backLabel: 'Trang 07 · Bảo hành',
      renderFront: () => (
        <div className="h-full w-full bg-[#fdfcf9] text-stone-800 p-6 sm:p-8 flex flex-col justify-between select-none">
          <div className="flex items-center justify-between border-b border-stone-200 pb-3">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#0d3b30]">
              06 · Dự Án Tiêu Biểu &amp; Khách Hàng
            </span>
            <span className="text-[10px] font-mono text-stone-400">Trang 06</span>
          </div>

          <div className="space-y-3 my-auto py-2">
            <h4 className="font-serif-luxury text-xl font-bold text-stone-900">
              Dấu Ấn Tại Các Công Trình Hạng Sang
            </h4>
            <p className="text-xs text-stone-600 leading-relaxed">
              IVH đồng hành cùng các tổng thầu, kiến trúc sư hàng đầu trong hàng trăm dự án căn hộ, biệt thự, resort, khách sạn, văn phòng hạng A và nhà hàng cao cấp.
            </p>

            <div className="space-y-2 text-xs">
              <div className="p-3 rounded-lg bg-stone-100 border border-stone-200">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-stone-900">The Metropole Thủ Thiêm</span>
                  <span className="text-[10px] font-mono text-emerald-800 font-semibold">Penthouse</span>
                </div>
                <p className="text-[11px] text-stone-500 mt-0.5">
                  Cung cấp &amp; thi công 320m² Caesarstone 5114 &amp; vách Lioli Bookmatched.
                </p>
              </div>

              <div className="p-3 rounded-lg bg-stone-100 border border-stone-200">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-stone-900">Holm Residences Thảo Điền</span>
                  <span className="text-[10px] font-mono text-emerald-800 font-semibold">Biệt thự</span>
                </div>
                <p className="text-[11px] text-stone-500 mt-0.5">
                  Đảo bếp thạch anh mòi 45°, quầy BBQ ngoài trời Porcelain PC-801 chịu nhiệt.
                </p>
              </div>

              <div className="p-3 rounded-lg bg-stone-100 border border-stone-200">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-stone-900">Khách Sạn Le Méridien &amp; Resort 5★</span>
                  <span className="text-[10px] font-mono text-emerald-800 font-semibold">Hospitality</span>
                </div>
                <p className="text-[11px] text-stone-500 mt-0.5">
                  Quầy lễ tân, sảnh tiệc và lavabo đúc liền khối chuẩn kỹ thuật Nhật Bản.
                </p>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-stone-200 flex items-center justify-between text-[10px] text-stone-400">
            <span>B2B &amp; Biệt thự tư nhân</span>
            <span className="text-[#0d3b30] font-semibold">Lật trang tiếp →</span>
          </div>
        </div>
      ),
      renderBack: () => (
        <div className="h-full w-full bg-[#fdfcf9] text-stone-800 p-6 sm:p-8 flex flex-col justify-between select-none">
          <div className="flex items-center justify-between border-b border-stone-200 pb-3">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#0d3b30]">
              07 · Chính Sách Bảo Hành &amp; Chứng Nhận
            </span>
            <span className="text-[10px] font-mono text-stone-400">Trang 07</span>
          </div>

          <div className="space-y-3.5 my-auto py-2">
            <h4 className="font-serif-luxury text-xl font-bold text-stone-900">
              Cam Kết Bảo Hành Chính Hãng Toàn Diện
            </h4>

            <div className="grid grid-cols-1 gap-2.5">
              <div className="p-3 rounded-xl bg-emerald-950 text-white flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-amber-300">Caesarstone® Quartz</div>
                  <div className="text-[11px] text-stone-300">Bảo hành cấu trúc &amp; chống thấm ố</div>
                </div>
                <div className="font-serif-luxury text-2xl font-bold text-amber-400">25 Năm</div>
              </div>

              <div className="p-3 rounded-xl bg-stone-100 border border-stone-200 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-stone-900">Porcelain · Lioli · Ván gỗ Egger</div>
                  <div className="text-[11px] text-stone-500">Bảo hành bề mặt, kháng UV &amp; độ bền</div>
                </div>
                <div className="font-serif-luxury text-xl font-bold text-[#0d3b30]">15 Năm</div>
              </div>

              <div className="p-3 rounded-xl bg-stone-100 border border-stone-200 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-stone-900">Kỹ Thuật Gia Công Mòi 45°</div>
                  <div className="text-[11px] text-stone-500">Bảo trì mối ghép &amp; đánh bóng định kỳ</div>
                </div>
                <div className="font-serif-luxury text-xl font-bold text-[#0d3b30]">5 Năm</div>
              </div>
            </div>

            <div className="flex items-center gap-2 text-[11px] text-stone-600 bg-stone-50 p-2.5 rounded-lg border border-stone-200">
              <ShieldCheck className="w-4 h-4 text-[#0d3b30] shrink-0" />
              <span>Đạt chuẩn an toàn thực phẩm NSF 51, GREENGUARD Gold &amp; phát thải E1 Châu Âu.</span>
            </div>
          </div>

          <div className="pt-3 border-t border-stone-200 flex items-center justify-between text-[10px] text-stone-400">
            <span>Minh bạch CO/CQ</span>
            <span>Lùi trang ←</span>
          </div>
        </div>
      ),
    },

    // LEAF 4: Page 8 Liên hệ & Đại lý (Front) & Back Cover (Back)
    {
      id: 4,
      frontLabel: 'Trang 08 · Liên hệ',
      backLabel: 'Bìa sau',
      renderFront: () => (
        <div className="h-full w-full bg-[#fdfcf9] text-stone-800 p-6 sm:p-8 flex flex-col justify-between select-none">
          <div className="flex items-center justify-between border-b border-stone-200 pb-3">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#0d3b30]">
              08 · Hệ Thống Showroom &amp; Liên Hệ
            </span>
            <span className="text-[10px] font-mono text-stone-400">Trang 08</span>
          </div>

          <div className="space-y-3 my-auto py-2">
            <h4 className="font-serif-luxury text-xl font-bold text-stone-900">
              Kết Nối Cùng Đội Ngũ Kỹ Sư IVH
            </h4>

            <div className="space-y-2 text-[11px]">
              <div className="p-2.5 rounded-lg bg-stone-50 border border-stone-200 flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#0d3b30] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-stone-900 block">Trụ sở &amp; Flagship Showroom:</span>
                  <span className="text-stone-600">{COMPANY_INFO.officeAddress}</span>
                </div>
              </div>

              <div className="p-2.5 rounded-lg bg-stone-50 border border-stone-200 flex items-start gap-2">
                <Factory className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-stone-900 block">Nhà máy gia công chuẩn Nhật:</span>
                  <span className="text-stone-600">{COMPANY_INFO.factoryAddress}</span>
                </div>
              </div>

              <div className="p-2.5 rounded-lg bg-stone-50 border border-stone-200 flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#0d3b30] shrink-0" />
                <div>
                  <span className="font-bold text-stone-900">Hotline: </span>
                  <span className="font-bold text-[#0d3b30]">{COMPANY_INFO.phoneDisplay}</span>
                </div>
              </div>

              <div className="p-2.5 rounded-lg bg-stone-50 border border-stone-200 flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#0d3b30] shrink-0" />
                <span className="text-stone-700">{COMPANY_INFO.email}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onOpenQuoteModal();
              }}
              className="w-full py-2.5 px-4 rounded-lg bg-[#0d3b30] hover:bg-[#07221c] text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm transition-colors cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Nhận Báo Giá &amp; Đặt Lịch Xem Mẫu</span>
            </button>
          </div>

          <div className="pt-3 border-t border-stone-200 flex items-center justify-between text-[10px] text-stone-400">
            <span>Phục vụ toàn quốc</span>
            <span className="text-[#0d3b30] font-semibold">Đóng bìa sau →</span>
          </div>
        </div>
      ),
      renderBack: () => (
        <div className="h-full w-full bg-gradient-to-br from-[#041410] via-[#07221c] to-[#0d3b30] text-white p-7 sm:p-9 flex flex-col justify-between relative overflow-hidden select-none">
          <div className="absolute inset-4 border border-amber-400/25 rounded-lg pointer-events-none" />
          <div className="relative z-10 flex items-center justify-between">
            <span className="text-[10px] tracking-[0.22em] text-amber-300 uppercase font-bold">
              INTEC VIETNAM HOLDINGS
            </span>
            <span className="text-[10px] font-mono text-stone-400">IVH · EST. 2022</span>
          </div>

          <div className="relative z-10 text-center space-y-4 my-auto">
            <div className="w-14 h-14 mx-auto rounded-xl bg-amber-400 text-stone-950 font-serif-luxury font-bold text-2xl flex items-center justify-center shadow-lg">
              IVH
            </div>
            <h3 className="font-serif-luxury text-2xl font-bold text-white">
              Gia Công Chuẩn Nhật
              <span className="block text-amber-400 text-lg mt-1">Bền Vững Cùng Kiến Trúc</span>
            </h3>
            <p className="text-xs text-stone-300 max-w-xs mx-auto leading-relaxed">
              Cảm ơn Quý đối tác, kiến trúc sư và khách hàng đã tham khảo Hồ Sơ Năng Lực INTEC VIETNAM HOLDINGS.
            </p>
            <div className="pt-2 flex flex-col gap-2 max-w-[220px] mx-auto">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  jumpToSpread(0);
                }}
                className="py-2 px-4 rounded-lg bg-white/15 hover:bg-white/25 text-white text-xs font-semibold flex items-center justify-center gap-1.5 border border-white/20 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5 text-amber-300" />
                <span>Lật lại trang bìa</span>
              </button>
            </div>
          </div>

          <div className="relative z-10 pt-4 border-t border-white/15 text-center text-[10px] text-stone-400">
            © 2022 – 2026 INTEC VIETNAM HOLDINGS · {COMPANY_INFO.phoneDisplay}
          </div>
        </div>
      ),
    },
  ];

  // Flatten all 10 faces for mobile single-page 3D turn view
  const mobilePages = leaves.flatMap((leaf) => [
    { key: `${leaf.id}-front`, label: leaf.frontLabel, render: leaf.renderFront },
    { key: `${leaf.id}-back`, label: leaf.backLabel, render: leaf.renderBack },
  ]);

  const handleMobilePageChange = (dir: 'next' | 'prev') => {
    const target = dir === 'next' ? mobilePageIdx + 1 : mobilePageIdx - 1;
    if (target < 0 || target >= mobilePages.length) return;
    setMobileFlipping(dir);
    setTimeout(() => {
      setMobilePageIdx(target);
      setMobileFlipping(null);
    }, 180);
  };

  // Shift closed cover / closed back cover horizontally on desktop so the book sits centered
  const getBookShiftClass = () => {
    if (currentLeaf === 0) return 'md:-translate-x-1/4';
    if (currentLeaf === totalLeaves) return 'md:translate-x-1/4';
    return 'md:translate-x-0';
  };

  const chapterTabs = [
    { label: 'Bìa trước', leaf: 0 },
    { label: '01–02 · Tổng quan & Thương hiệu', leaf: 1 },
    { label: '03–04 · Nhà máy & Kỹ thuật', leaf: 2 },
    { label: '05–06 · Không gian & Dự án', leaf: 3 },
    { label: '07–08 · Bảo hành & Liên hệ', leaf: 4 },
    { label: 'Bìa sau', leaf: 5 },
  ];

  return (
    <section
      className={
        isFullscreen
          ? 'fixed inset-0 z-50 bg-stone-950/95 backdrop-blur-md p-4 sm:p-8 flex flex-col justify-between overflow-y-auto'
          : 'bg-gradient-to-b from-stone-900 via-[#07221c] to-stone-900 rounded-2xl border border-emerald-900/60 p-4 sm:p-8 shadow-2xl space-y-6'
      }
    >
      {/* Top Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-amber-400">
            <BookOpen className="w-4 h-4" />
            <span>Hồ Sơ Năng Lực Lật Trang 3D Tương Tác</span>
          </div>
          <h2 className="font-serif-luxury text-xl sm:text-2xl font-bold text-white">
            Company Profile 3D – INTEC VIETNAM HOLDINGS
          </h2>
          <p className="text-xs text-stone-300">
            Nhấn trực tiếp vào trang sách hoặc sử dụng phím mũi tên (← / →) để lật từng trang hồ sơ năng lực.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => jumpToSpread(0)}
            className="px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-stone-200 text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Về trang bìa</span>
          </button>

          <button
            type="button"
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-stone-200 text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            {isFullscreen ? (
              <>
                <Minimize2 className="w-3.5 h-3.5 text-amber-300" />
                <span>Thu gọn</span>
              </>
            ) : (
              <>
                <Maximize2 className="w-3.5 h-3.5 text-amber-300" />
                <span>Toàn màn hình</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenQuoteModal}
            className="px-4 py-2 rounded-lg bg-amber-400 hover:bg-amber-300 text-stone-950 text-xs font-bold transition-colors cursor-pointer"
          >
            Nhận Bản PDF &amp; Báo Giá
          </button>
        </div>
      </div>

      {/* Quick Chapter Jump Pills (Desktop & Tablet) */}
      <div className="hidden md:flex items-center justify-center gap-2 flex-wrap">
        {chapterTabs.map((tab) => {
          const isActive = currentLeaf === tab.leaf;
          return (
            <button
              key={tab.leaf}
              type="button"
              onClick={() => jumpToSpread(tab.leaf)}
              className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-all cursor-pointer border ${
                isActive
                  ? 'bg-amber-400 text-stone-950 border-amber-300 shadow-sm'
                  : 'bg-white/5 text-stone-300 border-white/10 hover:bg-white/15 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* DESKTOP & TABLET: True 3D Interactive Double-Spread Flipbook */}
      <div className="hidden md:flex flex-col items-center justify-center py-2 overflow-hidden">
        <div className="w-full max-w-[920px] perspective-book">
          <div
            className={`relative w-full h-[540px] lg:h-[580px] preserve-3d transition-transform duration-700 ease-in-out ${getBookShiftClass()}`}
          >
            {leaves.map((leaf, index) => {
              const isFlipped = index < currentLeaf;
              const isTurning = turningLeaf === index;
              const restingZIndex = isFlipped ? index + 1 : totalLeaves - index;
              const zIndex = isTurning ? totalLeaves + 15 : restingZIndex;

              return (
                <div
                  key={leaf.id}
                  style={{ zIndex }}
                  className={`absolute top-0 left-1/2 w-1/2 h-full origin-left preserve-3d book-leaf-transition transition-transform duration-700 ease-in-out ${
                    isFlipped ? 'book-leaf-flipped' : 'book-leaf-front'
                  }`}
                >
                  {/* Front Side (Visible on Right half before flipping) */}
                  <div
                    onClick={() => {
                      if (!isFlipped) handleNextSpread();
                    }}
                    className="absolute inset-0 backface-hidden book-leaf-front rounded-r-xl overflow-hidden shadow-[0_18px_38px_rgba(0,0,0,0.45)] border border-stone-300/80 cursor-pointer group"
                  >
                    {leaf.renderFront()}
                    {/* Realistic spine inner shadow on left edge */}
                    <div className="absolute inset-y-0 left-0 w-7 bg-gradient-to-r from-black/20 via-black/5 to-transparent pointer-events-none" />
                    {/* Subtle hover curl cue on bottom-right corner */}
                    <div className="absolute bottom-2 right-2 w-8 h-8 rounded-tl-xl bg-black/5 group-hover:bg-amber-400/20 transition-colors pointer-events-none" />
                  </div>

                  {/* Back Side (Visible on Left half after flipping) */}
                  <div
                    onClick={() => {
                      if (isFlipped) handlePrevSpread();
                    }}
                    className="absolute inset-0 backface-hidden book-leaf-back rounded-l-xl overflow-hidden shadow-[0_18px_38px_rgba(0,0,0,0.45)] border border-stone-300/80 cursor-pointer group"
                  >
                    {leaf.renderBack()}
                    {/* Realistic spine inner shadow on right edge */}
                    <div className="absolute inset-y-0 right-0 w-7 bg-gradient-to-l from-black/20 via-black/5 to-transparent pointer-events-none" />
                    {/* Subtle hover curl cue on bottom-left corner */}
                    <div className="absolute bottom-2 left-2 w-8 h-8 rounded-tr-xl bg-black/5 group-hover:bg-amber-400/20 transition-colors pointer-events-none" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Desktop Spread Navigation Bar */}
        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={handlePrevSpread}
            disabled={currentLeaf === 0}
            className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed text-white text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer border border-white/15"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Lật trang trước</span>
          </button>

          <span className="text-xs font-mono text-stone-300 px-3 py-1.5 rounded-lg bg-black/40 border border-white/10">
            {currentLeaf === 0
              ? 'Bìa trước'
              : currentLeaf === totalLeaves
              ? 'Bìa sau'
              : `Trang ${currentLeaf * 2 - 1} – ${currentLeaf * 2} / ${totalLeaves * 2 - 2}`}
          </span>

          <button
            type="button"
            onClick={handleNextSpread}
            disabled={currentLeaf === totalLeaves}
            className="px-4 py-2 rounded-lg bg-amber-400 hover:bg-amber-300 disabled:opacity-30 disabled:cursor-not-allowed text-stone-950 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer shadow-sm"
          >
            <span>Lật trang tiếp</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* MOBILE: Single-Page 3D Flip Deck */}
      <div className="md:hidden space-y-4">
        <div className="perspective-book">
          <div
            className={`rounded-xl overflow-hidden shadow-2xl border border-stone-300/60 min-h-[490px] transition-all duration-300 ease-out preserve-3d ${
              mobileFlipping === 'next'
                ? 'opacity-60 -rotate-y-12 scale-[0.98]'
                : mobileFlipping === 'prev'
                ? 'opacity-60 rotate-y-12 scale-[0.98]'
                : 'opacity-100 scale-100'
            }`}
          >
            {mobilePages[mobilePageIdx].render()}
          </div>
        </div>

        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => handleMobilePageChange('prev')}
            disabled={mobilePageIdx === 0}
            className="px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-30 text-white text-xs font-semibold flex items-center gap-1 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Trang trước</span>
          </button>

          <span className="text-[11px] font-mono text-stone-300">
            {mobilePages[mobilePageIdx].label} ({mobilePageIdx + 1}/{mobilePages.length})
          </span>

          <button
            type="button"
            onClick={() => handleMobilePageChange('next')}
            disabled={mobilePageIdx === mobilePages.length - 1}
            className="px-3.5 py-2 rounded-lg bg-amber-400 hover:bg-amber-300 disabled:opacity-30 text-stone-950 text-xs font-bold flex items-center gap-1 cursor-pointer"
          >
            <span>Trang tiếp</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
