import React, { useState, useEffect } from 'react';
import { SpaceDetail, ProductItem, PageRoute } from '../types';
import { SPACES_DATA, PRODUCTS, PROJECTS_DATA } from '../data/catalogData';
import { KitchenVisualizer } from '../components/KitchenVisualizer';
import { 
  CheckCircle2, AlertTriangle, ArrowRight, Sparkles, ShieldAlert, 
  HelpCircle, ChevronRight, Layers, FileText
} from 'lucide-react';

interface SpacesViewProps {
  initialSpaceSlug?: string;
  onNavigate: (page: PageRoute, subParam?: string) => void;
  onSelectProduct: (product: ProductItem) => void;
  onOpenQuoteModal: (pref?: string) => void;
}

export const SpacesView: React.FC<SpacesViewProps> = ({
  initialSpaceSlug = 'mat-ban-bep',
  onNavigate,
  onSelectProduct,
  onOpenQuoteModal
}) => {
  const [selectedSlug, setSelectedSlug] = useState<string>(initialSpaceSlug);

  useEffect(() => {
    if (initialSpaceSlug) {
      setSelectedSlug(initialSpaceSlug);
    }
  }, [initialSpaceSlug]);

  const currentSpace = SPACES_DATA.find((s) => s.slug === selectedSlug) || SPACES_DATA[0];

  // Matching products
  const matchingProducts = PRODUCTS.filter((p) =>
    currentSpace.suitableProductIds.includes(p.id)
  );

  // Related projects
  const relatedProjects = PROJECTS_DATA.filter((prj) =>
    currentSpace.relatedProjectIds.includes(prj.id)
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      {/* Space Navigation Sub-Menu Bar */}
      <div className="border-b border-stone-200 pb-4">
        <div className="text-xs uppercase font-bold text-[#0d3b30] tracking-widest mb-1.5">
          Giải Pháp Vật Liệu Theo Kiến Trúc
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h1 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-stone-900">
            Ứng Dụng Không Gian
          </h1>

          {/* Sub tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            {SPACES_DATA.map((space) => (
              <button
                key={space.id}
                onClick={() => setSelectedSlug(space.slug)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg whitespace-nowrap transition-colors cursor-pointer flex items-center gap-1.5 ${
                  currentSpace.slug === space.slug
                    ? 'bg-[#0d3b30] text-white shadow-xs'
                    : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                }`}
              >
                <span>{space.title}</span>
                {space.slug === 'mat-ban-bep' && (
                  <span className="text-[10px] bg-amber-400 text-stone-950 font-bold px-1 rounded">
                    Thử 3D
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Hero Showcase for the Selected Space */}
      <section className="relative rounded-2xl overflow-hidden border border-stone-200 shadow-xl min-h-[380px] sm:min-h-[460px] flex items-end">
        <img
          src={currentSpace.imageHero}
          alt={currentSpace.title}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover filter brightness-[0.75]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/40 to-transparent" />

        <div className="relative z-10 p-6 sm:p-10 text-white max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            Không Gian Ứng Dụng Tiêu Biểu
          </div>
          <h2 className="font-serif-luxury text-2xl sm:text-4xl font-bold leading-tight">
            {currentSpace.title}
          </h2>
          <p className="text-xs sm:text-base text-stone-200 leading-relaxed font-normal">
            {currentSpace.headline}
          </p>
          <div className="pt-2 flex flex-wrap gap-2 text-xs">
            <span className="text-stone-300">Vật liệu khuyên dùng:</span>
            {currentSpace.recommendedMaterials.map((mat, idx) => (
              <span key={idx} className="font-bold text-emerald-300 bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-700/50">
                {mat}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Special Feature: Interactive Kitchen Visualizer on 'mat-ban-bep' page! */}
      {currentSpace.slug === 'mat-ban-bep' && (
        <section className="scroll-mt-24">
          <KitchenVisualizer onOpenQuoteModal={onOpenQuoteModal} />
        </section>
      )}

      {/* Technical Reasons & Fabrication Notes */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Why this material matters (Technical reasons) */}
        <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-xl border border-stone-200 shadow-sm space-y-6">
          <div className="border-b border-stone-100 pb-4">
            <div className="text-xs uppercase font-bold text-[#0d3b30] tracking-wider mb-1">
              Phân Tích Kỹ Thuật
            </div>
            <h3 className="font-serif-luxury text-xl sm:text-2xl font-bold text-stone-900">
              Tại Sao Chọn Vật Liệu Này Cho {currentSpace.title}?
            </h3>
          </div>

          <div className="space-y-4">
            {currentSpace.reasons.map((reason, idx) => (
              <div key={idx} className="flex items-start gap-3.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-stone-900 text-sm">{reason.title}</h4>
                  <p className="text-xs sm:text-sm text-stone-600 mt-1 leading-relaxed">
                    {reason.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Pending items for Intec approval - as requested */}
          {currentSpace.pairsNeedConfirmation && currentSpace.pairsNeedConfirmation.length > 0 && (
            <div className="mt-6 pt-6 border-t border-amber-200 bg-amber-50/70 p-4 rounded-xl border space-y-2">
              <div className="flex items-center gap-2 text-amber-900 font-bold text-xs uppercase tracking-wider">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                Lưu Ý Phối Hợp Vật Liệu [Cần Xác Nhận Intec]:
              </div>
              <ul className="text-xs text-amber-950 space-y-1.5 list-disc pl-4">
                {currentSpace.pairsNeedConfirmation.map((pair, i) => (
                  <li key={i} className="leading-relaxed">
                    {pair}
                  </li>
                ))}
              </ul>
              <p className="text-[11px] text-amber-800 italic mt-1">
                * Kỹ sư IVH sẽ khảo sát bản vẽ chi tiết để đưa ra giải pháp thi công tối ưu an toàn nhất.
              </p>
            </div>
          )}
        </div>

        {/* Right: Fabrication and Maintenance Notes */}
        <div className="lg:col-span-5 bg-stone-50 p-6 sm:p-8 rounded-xl border border-stone-200 shadow-sm space-y-6">
          <div className="border-b border-stone-200 pb-4">
            <div className="text-xs uppercase font-bold text-stone-500 tracking-wider mb-1">
              Quy Trình Thi Công
            </div>
            <h3 className="font-serif-luxury text-xl sm:text-2xl font-bold text-stone-900">
              Lưu Ý Gia Công &amp; Bảo Dưỡng
            </h3>
          </div>

          <div className="space-y-3">
            {currentSpace.fabricationNotes.map((note, idx) => (
              <div key={idx} className="flex items-start gap-3 p-3 bg-white rounded-lg border border-stone-200 text-xs">
                <span className="font-mono font-bold text-[#0d3b30] shrink-0">0{idx + 1}.</span>
                <p className="text-stone-700 leading-relaxed">{note}</p>
              </div>
            ))}
          </div>

          {/* Japanese Craft Callout */}
          <div className="p-4 bg-[#07221c] text-white rounded-xl text-xs space-y-2">
            <div className="font-bold text-amber-300 flex items-center gap-1.5">
              <span>Nghiệm Thu Khắt Khe Chuẩn Nhật Bản</span>
            </div>
            <p className="text-stone-300 leading-relaxed">
              Mỗi mét dài mặt đá xuất xưởng tại xưởng Tây Ninh đều được kiểm tra độ bóng và góc ghép mòi nước 45° bằng thước đo chuyên dụng trước khi bàn giao.
            </p>
            <button
              onClick={() => onOpenQuoteModal(`Tư vấn cho không gian: ${currentSpace.title}`)}
              className="mt-2 w-full py-2 bg-emerald-700 hover:bg-emerald-600 text-white font-semibold rounded-lg text-xs transition-colors cursor-pointer text-center"
            >
              Nhận Tư Vấn Kỹ Thuật Không Gian Này
            </button>
          </div>
        </div>
      </section>

      {/* Matching Products Grid */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-stone-200 pb-4">
          <div>
            <div className="text-xs uppercase font-bold text-[#0d3b30] tracking-widest mb-1">
              Bộ Sưu Tập Slab Phù Hợp
            </div>
            <h3 className="font-serif-luxury text-2xl font-bold text-stone-900">
              Mẫu Đá Đề Xuất Cho {currentSpace.title}
            </h3>
          </div>
          <button
            onClick={() => onNavigate('products')}
            className="text-xs font-semibold text-[#0d3b30] hover:text-[#07221c] flex items-center gap-1 cursor-pointer"
          >
            <span>Xem toàn bộ danh mục sản phẩm</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {matchingProducts.map((product) => (
            <div
              key={product.id}
              onClick={() => onSelectProduct(product)}
              className="group bg-white rounded-xl border border-stone-200 hover:border-[#0d3b30] overflow-hidden shadow-xs hover:shadow-lg transition-all cursor-pointer flex flex-col justify-between"
            >
              <div className="h-52 relative overflow-hidden bg-stone-100">
                <img
                  src={product.imageSlab}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-2.5 left-2.5">
                  <span className="text-[10px] bg-stone-900/80 text-white font-mono px-2 py-0.5 rounded">
                    {product.code}
                  </span>
                </div>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-[10px] font-bold text-[#0d3b30] uppercase mb-1">
                    {product.material}
                  </div>
                  <h4 className="font-serif-luxury font-bold text-sm text-stone-900 group-hover:text-[#0d3b30] transition-colors">
                    {product.name}
                  </h4>
                  <div className="text-xs text-stone-500 mt-1">
                    Độ dày: {product.thickness.join(' / ')}
                  </div>
                </div>

                <div className="mt-3 pt-3 border-t border-stone-100 flex items-center justify-between text-xs font-semibold text-[#0d3b30]">
                  <span>Xem thông số slab</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Related Projects */}
      {relatedProjects.length > 0 && (
        <section className="space-y-6 pt-6 border-t border-stone-200">
          <div className="flex items-center justify-between">
            <h3 className="font-serif-luxury text-xl sm:text-2xl font-bold text-stone-900">
              Công Trình Thực Tế Đã Thi Công
            </h3>
            <button
              onClick={() => onNavigate('projects')}
              className="text-xs font-semibold text-[#0d3b30] flex items-center gap-1 cursor-pointer"
            >
              <span>Xem thư viện công trình</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {relatedProjects.map((prj) => (
              <div
                key={prj.id}
                onClick={() => onNavigate('projects')}
                className="group rounded-xl overflow-hidden border border-stone-200 bg-white shadow-sm hover:shadow-xl transition-all cursor-pointer"
              >
                <div className="h-56 relative overflow-hidden">
                  <img
                    src={prj.imageCover}
                    alt={prj.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-md text-stone-200 text-xs px-2.5 py-0.5 rounded">
                    {prj.category} · {prj.year}
                  </div>
                </div>
                <div className="p-5">
                  <h4 className="font-serif-luxury font-bold text-base text-stone-900 group-hover:text-[#0d3b30] transition-colors">
                    {prj.title}
                  </h4>
                  <p className="text-xs text-stone-500 mt-1">
                    {prj.location}
                  </p>
                  <p className="text-xs text-stone-600 mt-2 line-clamp-2">
                    {prj.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
