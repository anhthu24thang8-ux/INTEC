import React from 'react';
import {
  ArrowRight,
  ShieldCheck,
  FileDown,
  Heart,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import {
  BRAND_LINES,
  BrandLineId,
  LanguageCode,
  SURFACE_SWATCHES,
  SurfaceSwatch,
} from '../data/showroomData';
import { ShowroomRoute } from './ShowroomHeader';

interface BrandLineLandingViewProps {
  lineId: BrandLineId;
  language: LanguageCode;
  onNavigate: (route: ShowroomRoute, param?: string) => void;
  onInspectSwatch: (swatch: SurfaceSwatch) => void;
  onToggleFavourite: (id: string) => void;
  onToggleCompare: (id: string) => void;
  onAddSample: (id: string) => void;
  onOpenBrochures: (lineId: BrandLineId) => void;
  favouriteIds: string[];
  compareIds: string[];
  sampleCartIds: string[];
}

export const BrandLineLandingView: React.FC<BrandLineLandingViewProps> = ({
  lineId,
  language,
  onNavigate,
  onInspectSwatch,
  onToggleFavourite,
  onToggleCompare,
  onAddSample,
  onOpenBrochures,
  favouriteIds,
  compareIds,
  sampleCartIds,
}) => {
  const brand = BRAND_LINES[lineId];
  const lineSwatches = SURFACE_SWATCHES.filter((s) => s.line === lineId);
  const porcelainFinishes = ['Sculpted', 'Luster', 'Leather', 'Wood', 'Metal'];

  return (
    <div className="bg-[#FAF8F5] text-[#1E1E1E]">
      {/* Line Hero */}
      <section className="relative min-h-[60vh] flex items-end bg-[#1E1E1E] overflow-hidden">
        <img
          src={brand.heroImage}
          alt={brand.name}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/20" />
        <div
          className="absolute bottom-0 left-0 right-0 h-1.5"
          style={{ backgroundColor: brand.accentColor }}
        />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-16 text-[#FAF8F5]">
          <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] mb-3">
            <span className="w-2.5 h-2.5" style={{ backgroundColor: brand.accentColor }} />
            <span>{brand.shortLabel}</span>
          </div>
          <h1 className="font-display-arch text-4xl sm:text-5xl font-light">{brand.name}</h1>
          <p className="mt-3 text-base text-[#EAE5DD] max-w-2xl leading-relaxed">
            {brand.tagline[language]}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('catalogue', lineId)}
              className="px-7 py-3.5 text-xs uppercase tracking-[0.2em] bg-[#FAF8F5] text-[#1E1E1E] hover:bg-white cursor-pointer inline-flex items-center gap-2"
              style={{ borderBottom: `3px solid ${brand.accentColor}` }}
            >
              <span>
                {language === 'EN' ? `Browse ${brand.shortLabel} Colours` : `Xem bảng màu ${brand.shortLabel}`}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => onOpenBrochures(lineId)}
              className="px-6 py-3.5 text-xs uppercase tracking-[0.2em] border border-white/50 text-[#FAF8F5] hover:bg-white/10 cursor-pointer inline-flex items-center gap-2"
            >
              <FileDown className="w-4 h-4" />
              <span>{language === 'EN' ? 'Line Brochure (PDF)' : 'Tải Catalog PDF'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Editable Overview + Technical Parameters */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 border-b border-[#E5E0D8]">
        <div className="lg:col-span-7 space-y-5">
          <div className="text-[11px] uppercase tracking-[0.22em] text-[#8A8580]">
            {language === 'EN' ? 'Material Narrative' : 'Đặc tính dòng vật liệu'}
          </div>
          <h2 className="font-display-arch text-3xl font-light">
            {brand.heroHeadline[language]}
          </h2>
          <p className="text-sm sm:text-base text-[#5E5954] leading-relaxed">
            {brand.placeholderSummary[language]}
          </p>

          {lineId === 'porcelain' && (
            <div className="pt-4">
              <div className="text-[11px] uppercase tracking-[0.2em] text-[#7D8A96] mb-3 flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>
                  {language === 'EN'
                    ? 'Five Signature Porcelain Surface Effects'
                    : 'Năm hiệu ứng bề mặt đặc trưng'}
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                {porcelainFinishes.map((fin) => (
                  <div
                    key={fin}
                    className="p-3 border border-[#DED8CE] bg-white text-center text-xs font-medium text-[#1E1E1E]"
                  >
                    {fin}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-5 bg-white border border-[#DED8CE] p-7 space-y-4">
          <div className="flex items-center justify-between border-b border-[#EEEAE3] pb-3">
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#8A8580]">
              {language === 'EN' ? 'Specification Summary' : 'Thông số tóm tắt'}
            </span>
            <span className="w-3 h-3" style={{ backgroundColor: brand.accentColor }} />
          </div>

          <dl className="space-y-3 text-sm">
            <div className="flex justify-between gap-4 border-b border-[#F3EFE9] pb-2">
              <dt className="text-[#7A756F]">{language === 'EN' ? 'Slab Size' : 'Khổ tấm'}</dt>
              <dd className="text-right font-medium tabular-nums">{brand.comparison.slabSize}</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-[#F3EFE9] pb-2">
              <dt className="text-[#7A756F]">{language === 'EN' ? 'Thickness' : 'Độ dày'}</dt>
              <dd className="text-right font-medium tabular-nums">{brand.comparison.thickness}</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-[#F3EFE9] pb-2">
              <dt className="text-[#7A756F]">{language === 'EN' ? 'Exposure' : 'Môi trường'}</dt>
              <dd className="text-right font-medium">{brand.comparison.indoorOutdoor[language]}</dd>
            </div>
            <div>
              <dt className="text-[#7A756F] mb-1">{language === 'EN' ? 'Care & Warranty' : 'Bảo dưỡng & Bảo hành'}</dt>
              <dd className="text-xs text-[#5E5954] leading-relaxed">{brand.warrantySummary[language]}</dd>
            </div>
          </dl>

          <button
            type="button"
            onClick={() => onNavigate('support', 'care')}
            className="w-full py-3 border border-[#1E1E1E] text-xs uppercase tracking-[0.18em] hover:bg-[#1E1E1E] hover:text-[#FAF8F5] transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>{language === 'EN' ? 'Care & Warranty Guide' : 'Hướng dẫn bảo dưỡng & bảo hành'}</span>
          </button>
        </div>
      </section>

      {/* Curated Swatches for this Line */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <div className="text-[11px] uppercase tracking-[0.2em] text-[#8A8580]">
              {brand.shortLabel} Collection
            </div>
            <h2 className="font-display-arch text-3xl font-light mt-1">
              {language === 'EN' ? `Signature ${brand.name} Surfaces` : `Các mẫu ${brand.name} nổi bật`}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('catalogue', lineId)}
            className="text-xs uppercase tracking-[0.18em] underline underline-offset-4 cursor-pointer"
          >
            {language === 'EN' ? 'Filter in Catalogue' : 'Mở bộ lọc đầy đủ'}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {lineSwatches.map((swatch) => {
            const isFav = favouriteIds.includes(swatch.id);
            const isComp = compareIds.includes(swatch.id);
            const isSamp = sampleCartIds.includes(swatch.id);
            return (
              <div key={swatch.id} className="bg-white border border-[#E5E0D8] flex flex-col justify-between">
                <div>
                  <div
                    onClick={() => onInspectSwatch(swatch)}
                    className="relative aspect-[4/3] overflow-hidden cursor-pointer bg-[#EAE5DD]"
                  >
                    <img
                      src={swatch.imageSwatch}
                      alt={swatch.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    />
                    <span
                      className="absolute top-3 left-3 px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-white"
                      style={{ backgroundColor: brand.accentColor }}
                    >
                      {brand.shortLabel}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavourite(swatch.id);
                      }}
                      className="absolute top-3 right-3 w-8 h-8 bg-[#FAF8F5]/90 flex items-center justify-center cursor-pointer"
                      aria-label={`Favourite ${swatch.name}`}
                    >
                      <Heart className={`w-4 h-4 ${isFav ? 'fill-[#8C6B4F] text-[#8C6B4F]' : 'text-[#1E1E1E]'}`} />
                    </button>
                  </div>
                  <div className="p-5">
                    <div className="flex justify-between text-[11px] uppercase tracking-[0.16em] text-[#8A8580]">
                      <span className="tabular-nums">{swatch.code}</span>
                      <span>{swatch.finish}</span>
                    </div>
                    <h3
                      onClick={() => onInspectSwatch(swatch)}
                      className="font-display-arch text-lg mt-1 cursor-pointer hover:underline"
                    >
                      {swatch.name}
                    </h3>
                    <p className="text-xs text-[#6B6661] mt-1.5">{swatch.description[language]}</p>
                  </div>
                </div>
                <div className="px-5 pb-5 pt-3 border-t border-[#F0ECE4] grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => onAddSample(swatch.id)}
                    className={`py-2.5 text-[10px] uppercase tracking-[0.16em] border cursor-pointer ${
                      isSamp ? 'bg-[#8C6B4F] text-white border-[#8C6B4F]' : 'bg-[#1E1E1E] text-white border-[#1E1E1E]'
                    }`}
                  >
                    {isSamp ? (language === 'EN' ? 'Added' : 'Đã chọn') : language === 'EN' ? 'Sample' : 'Đặt mẫu'}
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleCompare(swatch.id)}
                    className={`py-2.5 text-[10px] uppercase tracking-[0.16em] border flex items-center justify-center gap-1 cursor-pointer ${
                      isComp ? 'bg-[#F3EFE9] border-[#1E1E1E] font-medium' : 'bg-white border-[#DED8CE]'
                    }`}
                  >
                    <SlidersHorizontal className="w-3 h-3" />
                    <span>{isComp ? (language === 'EN' ? 'Added' : 'Đã thêm') : language === 'EN' ? 'Compare' : 'So sánh'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
