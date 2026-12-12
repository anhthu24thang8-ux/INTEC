import React, { useState, useMemo, useEffect } from 'react';
import { Heart, SlidersHorizontal, RotateCcw } from 'lucide-react';
import {
  MaterialCategory,
  ProductItem,
  Tone,
  Finish,
  Thickness,
  SpaceApplication,
} from '../types';
import {
  ALL_CATALOG_PRODUCTS,
  FIVE_MATERIAL_LINES,
  NormalizedPatternGroup,
  getLineMetaForProduct,
  getNormalizedPatternGroup,
} from '../data/ivhData';

interface IvhProductsViewProps {
  initialMaterial?: string;
  onSelectProduct: (product: ProductItem) => void;
  onAddSample: (productId: string) => void;
  onToggleCompare: (productId: string) => void;
  onToggleFavourite: (productId: string) => void;
  favouriteIds: string[];
  compareIds: string[];
  sampleBagIds: string[];
}

export const IvhProductsView: React.FC<IvhProductsViewProps> = ({
  initialMaterial = 'all',
  onSelectProduct,
  onAddSample,
  onToggleCompare,
  onToggleFavourite,
  favouriteIds,
  compareIds,
  sampleBagIds,
}) => {
  const [selectedMaterial, setSelectedMaterial] = useState<'all' | MaterialCategory>(
    (initialMaterial as MaterialCategory) || 'all'
  );
  const [selectedTone, setSelectedTone] = useState<'all' | Tone>('all');
  const [selectedPattern, setSelectedPattern] = useState<'all' | NormalizedPatternGroup>('all');
  const [selectedFinish, setSelectedFinish] = useState<'all' | Finish>('all');
  const [selectedThickness, setSelectedThickness] = useState<'all' | Thickness>('all');
  const [selectedApp, setSelectedApp] = useState<'all' | SpaceApplication>('all');

  useEffect(() => {
    if (initialMaterial === 'all') {
      setSelectedMaterial('all');
    } else if (FIVE_MATERIAL_LINES.some((l) => l.category === initialMaterial)) {
      setSelectedMaterial(initialMaterial as MaterialCategory);
    }
  }, [initialMaterial]);

  // Hide empty categories dynamically
  const availableMaterials = useMemo(() => {
    return FIVE_MATERIAL_LINES.filter((line) =>
      ALL_CATALOG_PRODUCTS.some((p) => p.material === line.category)
    );
  }, []);

  const availableTones = useMemo(() => {
    const tones: Tone[] = ['Trắng/Sáng', 'Xám/Ghi', 'Đen/Tối', 'Be/Vàng', 'Nâu/Gỗ'];
    return tones.filter((t) => ALL_CATALOG_PRODUCTS.some((p) => p.tone === t));
  }, []);

  const availablePatterns = useMemo(() => {
    const groups: NormalizedPatternGroup[] = ['Vân marble', 'Bê tông', 'Trơn', 'Vân gỗ', 'Kim loại'];
    return groups.filter((g) =>
      ALL_CATALOG_PRODUCTS.some((p) => getNormalizedPatternGroup(p) === g)
    );
  }, []);

  const availableFinishes = useMemo(() => {
    const finishes: Finish[] = ['Bóng (Polished)', 'Mờ (Honed)', 'Nhám (Suede/Natural)', 'Vân sần (Riven)'];
    return finishes.filter((f) => ALL_CATALOG_PRODUCTS.some((p) => p.finish.includes(f)));
  }, []);

  const availableThicknesses = useMemo(() => {
    const thicknesses: Thickness[] = ['2mm', '12mm', '15mm', '20mm', '30mm'];
    return thicknesses.filter((th) => ALL_CATALOG_PRODUCTS.some((p) => p.thickness.includes(th)));
  }, []);

  const availableApps = useMemo(() => {
    const apps: SpaceApplication[] = ['Mặt bàn bếp', 'Phòng tắm', 'Ốp vách', 'Sàn nhà', 'Ngoài trời', 'Bàn ăn'];
    return apps.filter((a) => ALL_CATALOG_PRODUCTS.some((p) => p.applications.includes(a)));
  }, []);

  const filteredProducts = useMemo(() => {
    return ALL_CATALOG_PRODUCTS.filter((p) => {
      if (selectedMaterial !== 'all' && p.material !== selectedMaterial) return false;
      if (selectedTone !== 'all' && p.tone !== selectedTone) return false;
      if (selectedPattern !== 'all' && getNormalizedPatternGroup(p) !== selectedPattern) return false;
      if (selectedFinish !== 'all' && !p.finish.includes(selectedFinish)) return false;
      if (selectedThickness !== 'all' && !p.thickness.includes(selectedThickness)) return false;
      if (selectedApp !== 'all' && !p.applications.includes(selectedApp)) return false;
      return true;
    });
  }, [
    selectedMaterial,
    selectedTone,
    selectedPattern,
    selectedFinish,
    selectedThickness,
    selectedApp,
  ]);

  const resetFilters = () => {
    setSelectedMaterial('all');
    setSelectedTone('all');
    setSelectedPattern('all');
    setSelectedFinish('all');
    setSelectedThickness('all');
    setSelectedApp('all');
  };

  return (
    <div className="bg-[#FAF8F5] min-h-[75vh] py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Heading */}
        <div className="border-b border-[#E5E0D8] pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-[#8A8580]">
              Bảng Màu Vật Liệu Kiến Trúc IVH
            </div>
            <h1 className="font-display-arch text-3xl sm:text-4xl font-light text-[#1E1E1E] mt-1.5">
              {selectedMaterial === 'all' ? 'Tất Cả Dòng Sản Phẩm' : selectedMaterial}
            </h1>
            <p className="text-xs sm:text-sm text-[#5E5954] mt-1.5 max-w-2xl">
              Lưu ý: Ảnh chỉ thể hiện một phần tấm đá (slab), quý khách nên xem tấm thật tại showroom Quận 7 hoặc yêu cầu bộ mẫu thực tế.
            </p>
          </div>
          <div className="text-xs font-medium text-[#1E1E1E] tabular-nums">
            Hiển thị {filteredProducts.length} / {ALL_CATALOG_PRODUCTS.length} mã màu
          </div>
        </div>

        {/* Multi-Filter Box (6 criteria, hiding empty options) */}
        <div className="bg-white border border-[#DED8CE] p-5 space-y-4">
          {/* Row 1: Vật liệu (5 lines) */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F0ECE4] pb-4">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSelectedMaterial('all')}
                className={`px-3.5 py-2 text-xs font-medium border cursor-pointer ${
                  selectedMaterial === 'all'
                    ? 'bg-[#1F4D3A] text-white border-[#1F4D3A]'
                    : 'bg-[#FAF8F5] text-[#4C4742] border-[#DED8CE] hover:border-[#1E1E1E]'
                }`}
              >
                Tất cả dòng
              </button>
              {availableMaterials.map((line) => {
                const active = selectedMaterial === line.category;
                return (
                  <button
                    key={line.key}
                    type="button"
                    onClick={() => setSelectedMaterial(line.category)}
                    className={`px-3.5 py-2 text-xs font-medium border flex items-center gap-2 cursor-pointer ${
                      active
                        ? 'bg-[#1E1E1E] text-white border-[#1E1E1E]'
                        : 'bg-[#FAF8F5] text-[#4C4742] border-[#DED8CE] hover:border-[#1E1E1E]'
                    }`}
                  >
                    <span className="w-2 h-2" style={{ backgroundColor: line.accentColor }} />
                    <span>{line.displayName}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={resetFilters}
              className="text-xs text-[#6B6661] hover:text-[#1F4D3A] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Đặt lại lọc</span>
            </button>
          </div>

          {/* Row 2: Tông màu, Họa tiết, Bề mặt, Độ dày, Ứng dụng */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            <div>
              <label className="block text-[11px] uppercase tracking-[0.14em] text-[#8A8580] mb-1">
                Tông màu
              </label>
              <select
                value={selectedTone}
                onChange={(e) => setSelectedTone(e.target.value as 'all' | Tone)}
                className="w-full px-3 py-2.5 border border-[#DED8CE] bg-[#FAF8F5] text-xs"
              >
                <option value="all">Tất cả tông màu</option>
                {availableTones.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-[0.14em] text-[#8A8580] mb-1">
                Họa tiết
              </label>
              <select
                value={selectedPattern}
                onChange={(e) => setSelectedPattern(e.target.value as 'all' | NormalizedPatternGroup)}
                className="w-full px-3 py-2.5 border border-[#DED8CE] bg-[#FAF8F5] text-xs"
              >
                <option value="all">Tất cả họa tiết</option>
                {availablePatterns.map((pt) => (
                  <option key={pt} value={pt}>
                    {pt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-[0.14em] text-[#8A8580] mb-1">
                Bề mặt
              </label>
              <select
                value={selectedFinish}
                onChange={(e) => setSelectedFinish(e.target.value as 'all' | Finish)}
                className="w-full px-3 py-2.5 border border-[#DED8CE] bg-[#FAF8F5] text-xs"
              >
                <option value="all">Tất cả bề mặt</option>
                {availableFinishes.map((fn) => (
                  <option key={fn} value={fn}>
                    {fn}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-[0.14em] text-[#8A8580] mb-1">
                Độ dày
              </label>
              <select
                value={selectedThickness}
                onChange={(e) => setSelectedThickness(e.target.value as 'all' | Thickness)}
                className="w-full px-3 py-2.5 border border-[#DED8CE] bg-[#FAF8F5] text-xs"
              >
                <option value="all">Tất cả độ dày</option>
                {availableThicknesses.map((th) => (
                  <option key={th} value={th}>
                    {th}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-[0.14em] text-[#8A8580] mb-1">
                Ứng dụng
              </label>
              <select
                value={selectedApp}
                onChange={(e) => setSelectedApp(e.target.value as 'all' | SpaceApplication)}
                className="w-full px-3 py-2.5 border border-[#DED8CE] bg-[#FAF8F5] text-xs"
              >
                <option value="all">Tất cả ứng dụng</option>
                {availableApps.map((app) => (
                  <option key={app} value={app}>
                    {app}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Grid Thẻ Thống Nhất */}
        {filteredProducts.length === 0 ? (
          <div className="bg-white border border-[#DED8CE] p-12 text-center space-y-3">
            <p className="text-sm text-[#5E5954]">
              Không tìm thấy mẫu vật liệu khớp đồng thời các tiêu chí đã chọn.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-5 py-2.5 bg-[#1F4D3A] text-white text-xs cursor-pointer"
            >
              Xem lại toàn bộ sản phẩm
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => {
              const lineMeta = getLineMetaForProduct(product);
              const isFav = favouriteIds.includes(product.id);
              const isComp = compareIds.includes(product.id);
              const isSample = sampleBagIds.includes(product.id);

              return (
                <article
                  key={product.id}
                  className="group bg-white border border-[#E5E0D8] hover:border-[#1E1E1E] transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div
                      onClick={() => onSelectProduct(product)}
                      className="relative aspect-[4/3] overflow-hidden bg-[#EAE5DD] cursor-pointer"
                    >
                      <img
                        src={product.imageSlab}
                        alt={`${product.code} ${product.name}`}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:opacity-0 transition-opacity duration-500"
                      />
                      <img
                        src={product.imageDetail}
                        alt={`${product.name} ứng dụng`}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                      />

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleFavourite(product.id);
                        }}
                        className="absolute top-3 right-3 w-8 h-8 bg-[#FAF8F5]/90 flex items-center justify-center cursor-pointer"
                        aria-label={`Yêu thích ${product.name}`}
                      >
                        <Heart className={`w-4 h-4 ${isFav ? 'fill-[#1F4D3A] text-[#1F4D3A]' : ''}`} />
                      </button>
                    </div>

                    <div className="p-5">
                      <div className="flex items-center gap-2 text-[11px] text-[#6B6661]">
                        <span className="w-2 h-2" style={{ backgroundColor: lineMeta.accentColor }} />
                        <span className="font-medium text-[#1E1E1E]">{lineMeta.displayName}</span>
                        {product.isNew && <span className="text-[#1F4D3A] font-medium">· Mới</span>}
                      </div>

                      <h2
                        onClick={() => onSelectProduct(product)}
                        className="font-display-arch text-base font-medium text-[#1E1E1E] mt-1.5 cursor-pointer hover:underline"
                      >
                        {product.code} {product.name}
                      </h2>

                      <div className="text-xs text-[#6B6661] mt-1">
                        {getNormalizedPatternGroup(product)} · {product.thickness.join('/')}
                      </div>
                    </div>
                  </div>

                  <div className="px-5 pb-5 pt-3 border-t border-[#F0ECE4] space-y-2">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="w-full py-2 border border-[#1E1E1E] text-xs font-medium hover:bg-[#1E1E1E] hover:text-white transition-colors cursor-pointer"
                    >
                      Xem chi tiết
                    </button>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => onAddSample(product.id)}
                        className={`py-2 text-[11px] border cursor-pointer ${
                          isSample
                            ? 'bg-[#1F4D3A] text-white border-[#1F4D3A]'
                            : 'bg-[#1F4D3A]/10 text-[#1F4D3A] border-[#1F4D3A]/30 hover:bg-[#1F4D3A] hover:text-white'
                        }`}
                      >
                        {isSample ? 'Đã chọn mẫu' : 'Yêu cầu mẫu'}
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleCompare(product.id)}
                        className={`py-2 text-[11px] border flex items-center justify-center gap-1 cursor-pointer ${
                          isComp
                            ? 'bg-[#EFECE6] border-[#1E1E1E] font-medium'
                            : 'bg-white border-[#DED8CE] hover:border-[#1E1E1E]'
                        }`}
                      >
                        <SlidersHorizontal className="w-3 h-3" />
                        <span>{isComp ? 'Đang so' : 'So sánh'}</span>
                      </button>
                    </div>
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
