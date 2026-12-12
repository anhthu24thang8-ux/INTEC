import React, { useState, useMemo, useEffect } from 'react';
import { Heart, SlidersHorizontal, RotateCcw } from 'lucide-react';
import {
  BRAND_LINES,
  BrandLineId,
  LanguageCode,
  SURFACE_SWATCHES,
  SurfaceSwatch,
  SwatchPattern,
  SwatchRoom,
  SwatchTone,
} from '../data/showroomData';

interface ColourCatalogueViewProps {
  initialLine?: string;
  language: LanguageCode;
  onInspectSwatch: (swatch: SurfaceSwatch) => void;
  onToggleFavourite: (id: string) => void;
  onToggleCompare: (id: string) => void;
  onAddSample: (id: string) => void;
  favouriteIds: string[];
  compareIds: string[];
  sampleCartIds: string[];
}

export const ColourCatalogueView: React.FC<ColourCatalogueViewProps> = ({
  initialLine = 'all',
  language,
  onInspectSwatch,
  onToggleFavourite,
  onToggleCompare,
  onAddSample,
  favouriteIds,
  compareIds,
  sampleCartIds,
}) => {
  const [selectedLine, setSelectedLine] = useState<'all' | BrandLineId>(
    initialLine === 'quartz' || initialLine === 'porcelain' || initialLine === 'lioli'
      ? initialLine
      : 'all'
  );
  const [selectedPattern, setSelectedPattern] = useState<'all' | SwatchPattern>('all');
  const [selectedTone, setSelectedTone] = useState<'all' | SwatchTone>('all');
  const [selectedRoom, setSelectedRoom] = useState<'all' | SwatchRoom>('all');

  useEffect(() => {
    if (initialLine === 'quartz' || initialLine === 'porcelain' || initialLine === 'lioli' || initialLine === 'all') {
      setSelectedLine(initialLine);
    }
  }, [initialLine]);

  const filteredSwatches = useMemo(() => {
    return SURFACE_SWATCHES.filter((item) => {
      if (selectedLine !== 'all' && item.line !== selectedLine) return false;
      if (selectedPattern !== 'all' && item.pattern !== selectedPattern) return false;
      if (selectedTone !== 'all' && item.tone !== selectedTone) return false;
      if (selectedRoom !== 'all' && !item.applications.includes(selectedRoom)) return false;
      return true;
    });
  }, [selectedLine, selectedPattern, selectedTone, selectedRoom]);

  const resetFilters = () => {
    setSelectedLine('all');
    setSelectedPattern('all');
    setSelectedTone('all');
    setSelectedRoom('all');
  };

  return (
    <div className="bg-[#FAF8F5] min-h-[75vh] py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="border-b border-[#E5E0D8] pb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="text-[11px] uppercase tracking-[0.22em] text-[#8A8580]">
              {language === 'EN' ? 'Architectural Surface Library' : 'Thư Viện Bề Mặt'}
            </div>
            <h1 className="font-display-arch text-4xl font-light text-[#1E1E1E] mt-2">
              {language === 'EN' ? 'Colour Catalogue' : 'Bảng Màu Toàn Hệ Thống'}
            </h1>
            <p className="text-sm text-[#5E5954] mt-2 max-w-2xl">
              {language === 'EN'
                ? 'Explore Quartz, Porcelain, and Lioli slabs side-by-side. Every surface displays its originating collection line.'
                : 'Tra cứu song song các mã màu Quartz, Porcelain và Lioli. Mọi thẻ đều hiển thị rõ thương hiệu dòng sản phẩm.'}
            </p>
          </div>
          <div className="text-xs uppercase tracking-[0.18em] text-[#8A8580] tabular-nums">
            {filteredSwatches.length} {language === 'EN' ? 'Surfaces' : 'Mã màu'}
          </div>
        </div>

        {/* Multi-Dimensional Filter Bar */}
        <div className="bg-white border border-[#DED8CE] p-5 sm:p-6 space-y-5">
          {/* Brand Line Pills -> Architectural Square Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F0ECE4] pb-5">
            <div className="flex flex-wrap gap-2">
              {(['all', 'quartz', 'porcelain', 'lioli'] as const).map((lineKey) => {
                const active = selectedLine === lineKey;
                const brand = lineKey === 'all' ? null : BRAND_LINES[lineKey];
                return (
                  <button
                    key={lineKey}
                    type="button"
                    onClick={() => setSelectedLine(lineKey)}
                    className={`px-4 py-2.5 text-xs uppercase tracking-[0.18em] border transition-colors flex items-center gap-2 cursor-pointer ${
                      active
                        ? 'bg-[#1E1E1E] text-[#FAF8F5] border-[#1E1E1E]'
                        : 'bg-[#FAF8F5] text-[#4C4742] border-[#DED8CE] hover:border-[#1E1E1E]'
                    }`}
                  >
                    {brand && (
                      <span className="w-2 h-2" style={{ backgroundColor: brand.accentColor }} />
                    )}
                    <span>
                      {lineKey === 'all'
                        ? language === 'EN'
                          ? 'All Lines'
                          : 'Tất cả dòng'
                        : brand?.name}
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={resetFilters}
              className="text-xs uppercase tracking-[0.16em] text-[#6B6661] hover:text-[#1E1E1E] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{language === 'EN' ? 'Reset' : 'Đặt lại'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-[10px] uppercase tracking-[0.2em] text-[#8A8580] mb-1.5">
                {language === 'EN' ? 'Colour Tone' : 'Tông màu'}
              </label>
              <select
                value={selectedTone}
                onChange={(e) => setSelectedTone(e.target.value as 'all' | SwatchTone)}
                className="w-full px-3.5 py-2.5 border border-[#DED8CE] bg-[#FAF8F5] text-xs"
              >
                <option value="all">{language === 'EN' ? 'All Tones' : 'Tất cả tông màu'}</option>
                <option value="Warm White">Warm White</option>
                <option value="Cool Grey">Cool Grey</option>
                <option value="Charcoal">Charcoal</option>
                <option value="Bronze & Earth">Bronze & Earth</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-[0.2em] text-[#8A8580] mb-1.5">
                {language === 'EN' ? 'Pattern' : 'Họa tiết vân'}
              </label>
              <select
                value={selectedPattern}
                onChange={(e) => setSelectedPattern(e.target.value as 'all' | SwatchPattern)}
                className="w-full px-3.5 py-2.5 border border-[#DED8CE] bg-[#FAF8F5] text-xs"
              >
                <option value="all">{language === 'EN' ? 'All Patterns' : 'Tất cả họa tiết'}</option>
                <option value="Marble">Marble</option>
                <option value="Concrete">Concrete</option>
                <option value="Solid">Solid</option>
                <option value="Wood">Wood</option>
                <option value="Metal">Metal</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-[0.2em] text-[#8A8580] mb-1.5">
                {language === 'EN' ? 'Application' : 'Không gian ứng dụng'}
              </label>
              <select
                value={selectedRoom}
                onChange={(e) => setSelectedRoom(e.target.value as 'all' | SwatchRoom)}
                className="w-full px-3.5 py-2.5 border border-[#DED8CE] bg-[#FAF8F5] text-xs"
              >
                <option value="all">{language === 'EN' ? 'All Applications' : 'Mọi ứng dụng'}</option>
                <option value="Kitchen">Kitchen</option>
                <option value="Bathroom">Bathroom</option>
                <option value="Wall">Wall</option>
                <option value="Floor">Floor</option>
                <option value="Outdoor">Outdoor</option>
                <option value="Commercial">Commercial</option>
              </select>
            </div>
          </div>
        </div>

        {/* Swatch Grid */}
        {filteredSwatches.length === 0 ? (
          <div className="py-16 bg-white border border-[#DED8CE] text-center space-y-3">
            <p className="text-sm text-[#5E5954]">
              {language === 'EN'
                ? 'No surfaces match the selected filter criteria.'
                : 'Không có mã màu phù hợp với bộ lọc hiện tại.'}
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-6 py-2.5 bg-[#1E1E1E] text-[#FAF8F5] text-xs uppercase tracking-[0.18em] cursor-pointer"
            >
              {language === 'EN' ? 'Clear Filters' : 'Xóa bộ lọc'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredSwatches.map((swatch) => {
              const brand = BRAND_LINES[swatch.line];
              const isFav = favouriteIds.includes(swatch.id);
              const isComp = compareIds.includes(swatch.id);
              const isSamp = sampleCartIds.includes(swatch.id);

              return (
                <article
                  key={swatch.id}
                  className="group bg-white border border-[#E5E0D8] hover:border-[#1E1E1E] transition-colors flex flex-col justify-between"
                >
                  <div>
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
                        alt={swatch.name}
                        referrerPolicy="no-referrer"
                        className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                      />
                      <div className="absolute top-3 left-3 flex items-center gap-1.5">
                        <span
                          className="px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-white font-medium"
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
                      <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-[#8A8580]">
                        <span className="tabular-nums">{swatch.code}</span>
                        <span>{swatch.finish}</span>
                      </div>
                      <h2
                        onClick={() => onInspectSwatch(swatch)}
                        className="font-display-arch text-lg font-normal mt-1 cursor-pointer hover:underline"
                      >
                        {swatch.name}
                      </h2>
                      <div className="mt-2 text-[11px] text-[#7A756F] tabular-nums">
                        {swatch.slabSize} · {swatch.thickness}
                      </div>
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
                      {isSamp
                        ? language === 'EN'
                          ? 'In Bag'
                          : 'Đã chọn'
                        : language === 'EN'
                        ? 'Order Sample'
                        : 'Đặt mẫu'}
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleCompare(swatch.id)}
                      className={`py-2.5 text-[10px] uppercase tracking-[0.16em] border flex items-center justify-center gap-1 cursor-pointer ${
                        isComp ? 'bg-[#F3EFE9] border-[#1E1E1E] font-medium' : 'bg-white border-[#DED8CE]'
                      }`}
                    >
                      <SlidersHorizontal className="w-3 h-3" />
                      <span>{isComp ? (language === 'EN' ? 'Added' : 'Đang so') : language === 'EN' ? 'Compare' : 'So sánh'}</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
