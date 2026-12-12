import React, { useState, useMemo } from 'react';
import { ProductItem, MaterialCategory, Tone, Pattern, Finish, Thickness, SpaceApplication } from '../types';
import { PRODUCTS } from '../data/catalogData';
import { Search, Filter, X, ArrowRight, RotateCcw, Info, Check, Eye } from 'lucide-react';

interface ProductsViewProps {
  initialMaterial?: string;
  onSelectProduct: (product: ProductItem) => void;
  onRequestQuote: (code: string) => void;
  onRequestSample: (code: string) => void;
}

export const ProductsView: React.FC<ProductsViewProps> = ({
  initialMaterial = 'all',
  onSelectProduct,
  onRequestQuote,
  onRequestSample
}) => {
  const [selectedMaterial, setSelectedMaterial] = useState<string>(initialMaterial);
  const [selectedTone, setSelectedTone] = useState<string>('all');
  const [selectedPattern, setSelectedPattern] = useState<string>('all');
  const [selectedFinish, setSelectedFinish] = useState<string>('all');
  const [selectedThickness, setSelectedThickness] = useState<string>('all');
  const [selectedApplication, setSelectedApplication] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showMobileFilter, setShowMobileFilter] = useState<boolean>(false);

  // Available options
  const materials: MaterialCategory[] = [
    'Caesarstone Quartz',
    'Đá nung kết Porcelain',
    'Lioli',
    'Slate Lite',
    'Ván gỗ Egger'
  ];

  const tones: Tone[] = ['Trắng/Sáng', 'Xám/Ghi', 'Đen/Tối', 'Be/Vàng', 'Nâu/Gỗ', 'Vân đá'];
  const patterns: Pattern[] = ['Vân mây Calacatta', 'Hạt thạch anh nhuyễn', 'Đơn sắc', 'Gỗ mộc', 'Đá phiến tự nhiên', 'Vân đá'];
  const finishes: Finish[] = ['Bóng (Polished)', 'Mờ (Honed)', 'Nhám (Suede/Natural)', 'Vân sần (Riven)'];
  const thicknesses: Thickness[] = ['2mm', '12mm', '15mm', '20mm', '30mm'];
  const applications: SpaceApplication[] = ['Mặt bàn bếp', 'Phòng tắm', 'Ốp vách', 'Sàn nhà', 'Ngoài trời'];

  // Filter products logic
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((item) => {
      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchSearch =
          item.code.toLowerCase().includes(q) ||
          item.name.toLowerCase().includes(q) ||
          item.material.toLowerCase().includes(q) ||
          item.tone.toLowerCase().includes(q);
        if (!matchSearch) return false;
      }

      // Material filter
      if (selectedMaterial !== 'all' && item.material !== selectedMaterial) {
        return false;
      }

      // Tone filter
      if (selectedTone !== 'all' && item.tone !== selectedTone) {
        return false;
      }

      // Pattern filter
      if (selectedPattern !== 'all' && item.pattern !== selectedPattern) {
        return false;
      }

      // Finish filter
      if (selectedFinish !== 'all' && !item.finish.includes(selectedFinish as Finish)) {
        return false;
      }

      // Thickness filter
      if (selectedThickness !== 'all' && !item.thickness.includes(selectedThickness as Thickness)) {
        return false;
      }

      // Application filter
      if (selectedApplication !== 'all' && !item.applications.includes(selectedApplication as SpaceApplication)) {
        return false;
      }

      return true;
    });
  }, [
    searchQuery,
    selectedMaterial,
    selectedTone,
    selectedPattern,
    selectedFinish,
    selectedThickness,
    selectedApplication
  ]);

  const resetFilters = () => {
    setSelectedMaterial('all');
    setSelectedTone('all');
    setSelectedPattern('all');
    setSelectedFinish('all');
    setSelectedThickness('all');
    setSelectedApplication('all');
    setSearchQuery('');
  };

  const activeFilterCount = [
    selectedMaterial !== 'all',
    selectedTone !== 'all',
    selectedPattern !== 'all',
    selectedFinish !== 'all',
    selectedThickness !== 'all',
    selectedApplication !== 'all',
    searchQuery.trim().length > 0
  ].filter(Boolean).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Page Title & Intro */}
      <div className="border-b border-stone-200 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="text-xs uppercase font-bold text-[#0d3b30] tracking-widest mb-1">
            Danh Mục Vật Liệu Bề Mặt Chính Thức
          </div>
          <h1 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-stone-900">
            Sản Phẩm Đá &amp; Ván Gỗ Cao Cấp
          </h1>
          <p className="text-xs sm:text-sm text-stone-600 mt-1 max-w-2xl leading-relaxed">
            Khám phá hơn 120 mẫu đá thạch anh Caesarstone, đá nung kết khổ lớn Porcelain, Lioli, Slate Lite Đức và ván gỗ Egger. Lọc theo mã màu, hoa văn và ứng dụng.
          </p>
        </div>

        {/* Quick Search Input */}
        <div className="flex items-center gap-2">
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Tìm mã màu: 5140, 5114..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm border border-stone-300 rounded-lg focus:outline-none focus:border-[#0d3b30] bg-white"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-2.5 text-stone-400 hover:text-stone-700"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Mobile Filter Toggle */}
          <button
            onClick={() => setShowMobileFilter(!showMobileFilter)}
            className="lg:hidden flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-stone-800 bg-stone-100 rounded-lg border border-stone-200"
          >
            <Filter className="w-4 h-4" />
            <span>Lọc ({activeFilterCount})</span>
          </button>
        </div>
      </div>

      {/* Main Filter Tabs: Material Category */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none border-b border-stone-100">
        <button
          onClick={() => setSelectedMaterial('all')}
          className={`px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
            selectedMaterial === 'all'
              ? 'bg-[#0d3b30] text-white shadow-xs'
              : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
          }`}
        >
          Tất cả vật liệu ({PRODUCTS.length})
        </button>

        {materials.map((mat) => {
          // Rule: Ẩn các danh mục đang trống
          const count = PRODUCTS.filter((p) => p.material === mat).length;
          if (count === 0) return null;

          return (
            <button
              key={mat}
              onClick={() => setSelectedMaterial(mat)}
              className={`px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer flex items-center gap-1.5 ${
                selectedMaterial === mat
                  ? 'bg-[#0d3b30] text-white shadow-xs'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
              }`}
            >
              <span>{mat}</span>
              <span className="opacity-70 text-[10px]">({count})</span>
            </button>
          );
        })}
      </div>

      {/* Layout Split: Left Filter Sidebar + Right Products Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Filter Sidebar (Desktop & Mobile Drawer) */}
        <aside
          className={`lg:col-span-3 bg-stone-50/80 p-5 rounded-xl border border-stone-200 space-y-6 ${
            showMobileFilter ? 'block' : 'hidden lg:block'
          }`}
        >
          <div className="flex items-center justify-between pb-3 border-b border-stone-200">
            <div className="font-bold text-xs uppercase tracking-wider text-stone-800 flex items-center gap-1.5">
              <Filter className="w-3.5 h-3.5 text-[#0d3b30]" />
              Bộ Lọc Đa Tiêu Chí
            </div>
            {activeFilterCount > 0 && (
              <button
                onClick={resetFilters}
                className="text-xs text-stone-500 hover:text-red-600 flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Đặt lại</span>
              </button>
            )}
          </div>

          {/* 1. Tông màu */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider">
              Tông Màu
            </label>
            <div className="flex flex-wrap gap-1.5">
              <button
                onClick={() => setSelectedTone('all')}
                className={`px-2.5 py-1 text-xs rounded-md cursor-pointer transition-colors ${
                  selectedTone === 'all'
                    ? 'bg-stone-900 text-white font-semibold'
                    : 'bg-white text-stone-600 hover:bg-stone-200 border border-stone-200'
                }`}
              >
                Tất cả
              </button>
              {tones.map((tone) => (
                <button
                  key={tone}
                  onClick={() => setSelectedTone(tone)}
                  className={`px-2.5 py-1 text-xs rounded-md cursor-pointer transition-colors ${
                    selectedTone === tone
                      ? 'bg-stone-900 text-white font-semibold'
                      : 'bg-white text-stone-600 hover:bg-stone-200 border border-stone-200'
                  }`}
                >
                  {tone}
                </button>
              ))}
            </div>
          </div>

          {/* 2. Họa tiết */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider">
              Họa Tiết &amp; Hoa Văn
            </label>
            <div className="flex flex-col space-y-1">
              <button
                onClick={() => setSelectedPattern('all')}
                className={`text-left px-2.5 py-1.5 rounded-md text-xs cursor-pointer ${
                  selectedPattern === 'all' ? 'bg-[#0d3b30] text-white font-semibold' : 'text-stone-700 hover:bg-stone-200/60'
                }`}
              >
                Tất cả hoa văn
              </button>
              {patterns.map((pat) => (
                <button
                  key={pat}
                  onClick={() => setSelectedPattern(pat)}
                  className={`text-left px-2.5 py-1.5 rounded-md text-xs cursor-pointer ${
                    selectedPattern === pat ? 'bg-[#0d3b30] text-white font-semibold' : 'text-stone-700 hover:bg-stone-200/60'
                  }`}
                >
                  {pat}
                </button>
              ))}
            </div>
          </div>

          {/* 3. Bề mặt hoàn thiện */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider">
              Bề Mặt Hoàn Thiện
            </label>
            <div className="flex flex-col space-y-1">
              <button
                onClick={() => setSelectedFinish('all')}
                className={`text-left px-2.5 py-1.5 rounded-md text-xs cursor-pointer ${
                  selectedFinish === 'all' ? 'bg-[#0d3b30] text-white font-semibold' : 'text-stone-700 hover:bg-stone-200/60'
                }`}
              >
                Tất cả bề mặt
              </button>
              {finishes.map((f) => (
                <button
                  key={f}
                  onClick={() => setSelectedFinish(f)}
                  className={`text-left px-2.5 py-1.5 rounded-md text-xs cursor-pointer ${
                    selectedFinish === f ? 'bg-[#0d3b30] text-white font-semibold' : 'text-stone-700 hover:bg-stone-200/60'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {/* 4. Độ dày */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider">
              Độ Dày Slab
            </label>
            <div className="grid grid-cols-3 gap-1.5">
              <button
                onClick={() => setSelectedThickness('all')}
                className={`py-1 text-xs rounded text-center cursor-pointer ${
                  selectedThickness === 'all' ? 'bg-stone-900 text-white font-bold' : 'bg-white border border-stone-200 text-stone-700 hover:bg-stone-100'
                }`}
              >
                Tất cả
              </button>
              {thicknesses.map((th) => (
                <button
                  key={th}
                  onClick={() => setSelectedThickness(th)}
                  className={`py-1 text-xs rounded text-center cursor-pointer ${
                    selectedThickness === th ? 'bg-stone-900 text-white font-bold' : 'bg-white border border-stone-200 text-stone-700 hover:bg-stone-100'
                  }`}
                >
                  {th}
                </button>
              ))}
            </div>
          </div>

          {/* 5. Ứng dụng không gian */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider">
              Ứng Dụng Không Gian
            </label>
            <div className="flex flex-col space-y-1">
              <button
                onClick={() => setSelectedApplication('all')}
                className={`text-left px-2.5 py-1.5 rounded-md text-xs cursor-pointer ${
                  selectedApplication === 'all' ? 'bg-[#0d3b30] text-white font-semibold' : 'text-stone-700 hover:bg-stone-200/60'
                }`}
              >
                Tất cả không gian
              </button>
              {applications.map((app) => (
                <button
                  key={app}
                  onClick={() => setSelectedApplication(app)}
                  className={`text-left px-2.5 py-1.5 rounded-md text-xs cursor-pointer ${
                    selectedApplication === app ? 'bg-[#0d3b30] text-white font-semibold' : 'text-stone-700 hover:bg-stone-200/60'
                  }`}
                >
                  {app}
                </button>
              ))}
            </div>
          </div>

          {/* Showroom Visit Callout */}
          <div className="p-3 bg-emerald-900 text-white rounded-lg text-xs space-y-2">
            <div className="font-semibold text-emerald-200">Trải Nghiệm Mẫu Thật</div>
            <p className="text-[11px] text-stone-300 leading-relaxed">
              Kính mời Quý khách ghé Showroom 17A Đường số 36, P. Tân Hưng, Q.7 để xem mẫu slab khổ lớn và nhận hộp mẫu miễn phí.
            </p>
            <button
              onClick={() => onRequestSample('')}
              className="w-full py-1.5 text-[11px] font-bold text-stone-900 bg-amber-400 hover:bg-amber-300 rounded transition-colors cursor-pointer"
            >
              Đặt Hẹn Xem Mẫu
            </button>
          </div>
        </aside>

        {/* Right Column: Unified Product Cards Grid */}
        <main className="lg:col-span-9 space-y-6">
          {/* Active summary bar */}
          <div className="flex items-center justify-between text-xs text-stone-500 bg-stone-50 px-4 py-2.5 rounded-lg border border-stone-200">
            <span>
              Hiển thị <strong className="text-stone-900">{filteredProducts.length}</strong> mẫu slab phù hợp
            </span>
            <span className="text-[11px] text-stone-400 hidden sm:inline">
              Rê chuột để xem ảnh ứng dụng thực tế
            </span>
          </div>

          {/* Products Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  onClick={() => onSelectProduct(product)}
                  className="group bg-white rounded-xl border border-stone-200 hover:border-[#0d3b30] overflow-hidden shadow-xs hover:shadow-xl transition-all cursor-pointer flex flex-col justify-between"
                >
                  {/* Image Container with Hover Flip */}
                  <div className="h-60 relative overflow-hidden bg-stone-100">
                    {/* Slab View */}
                    <img
                      src={product.imageSlab}
                      alt={`${product.code} ${product.name}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 group-hover:opacity-0 transition-all duration-300"
                    />
                    {/* Hover Detail View */}
                    <img
                      src={product.imageDetail}
                      alt={`${product.name} ứng dụng thực tế`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover scale-105 opacity-0 group-hover:opacity-100 transition-all duration-300 absolute inset-0"
                    />

                    {/* Badge Badges */}
                    <div className="absolute top-3 left-3 flex items-center gap-1.5">
                      {product.isNew && (
                        <span className="text-[10px] bg-emerald-800 text-white font-bold px-2 py-0.5 rounded shadow-xs">
                          Mới
                        </span>
                      )}
                      {product.isExclusive && (
                        <span className="text-[10px] bg-amber-500 text-stone-950 font-bold px-1.5 py-0.5 rounded shadow-xs">
                          Độc quyền
                        </span>
                      )}
                    </div>

                    <div className="absolute bottom-2.5 right-2.5 bg-black/60 backdrop-blur-md text-white text-[10px] px-2 py-0.5 rounded font-mono">
                      {product.thickness.join(' / ')}
                    </div>

                    <div className="absolute bottom-2.5 left-2.5 bg-white/90 backdrop-blur-md text-stone-800 text-[10px] px-2 py-0.5 rounded font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                      Bấm để phóng to
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="font-semibold text-[#0d3b30] uppercase tracking-wider text-[11px]">
                          {product.material}
                        </span>
                        <span className="font-mono text-stone-500 text-xs font-semibold">{product.code}</span>
                      </div>

                      <h3 className="font-serif-luxury text-lg font-bold text-stone-900 group-hover:text-[#0d3b30] transition-colors leading-snug">
                        {product.name}
                      </h3>

                      <div className="text-xs text-stone-500 mt-2 space-y-1">
                        <div>Tông màu: <strong className="text-stone-700">{product.tone}</strong> · Bề mặt: {product.finish[0]}</div>
                        <div className="truncate">Ứng dụng: {product.applications.join(', ')}</div>
                      </div>
                    </div>

                    {/* Card Actions */}
                    <div className="pt-3 border-t border-stone-100 flex items-center justify-between gap-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onRequestQuote(product.code);
                        }}
                        className="px-3 py-1.5 text-xs font-semibold text-white bg-[#0d3b30] hover:bg-[#07221c] rounded-md transition-colors cursor-pointer"
                      >
                        Báo Giá
                      </button>

                      <div className="flex items-center gap-1 text-xs font-semibold text-stone-700 group-hover:text-[#0d3b30] transition-colors">
                        <span>Xem chi tiết</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-stone-50 border border-stone-200 rounded-xl p-12 text-center space-y-3">
              <Info className="w-8 h-8 text-stone-400 mx-auto" />
              <h3 className="font-bold text-stone-800 text-base">Không tìm thấy mẫu đá phù hợp</h3>
              <p className="text-xs text-stone-500 max-w-md mx-auto">
                Hiện chưa có mẫu slab nào khớp với toàn bộ các tiêu chí lọc bạn đã chọn. Hãy thử xóa bớt bộ lọc hoặc gõ từ khóa khác.
              </p>
              <button
                onClick={resetFilters}
                className="mt-2 px-4 py-2 bg-stone-900 text-white rounded-lg text-xs font-semibold hover:bg-stone-800 transition-colors cursor-pointer"
              >
                Đặt Lại Toàn Bộ Bộ Lọc
              </button>
            </div>
          )}

          {/* Catalog PDF Download Reminder Box */}
          <div className="p-6 bg-gradient-to-r from-stone-900 to-emerald-950 text-white rounded-xl flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h4 className="font-serif-luxury text-lg font-bold">Tải Bảng Màu &amp; Catalog Kỹ Thuật PDF 2026</h4>
              <p className="text-xs text-stone-300 mt-0.5">
                Đầy đủ bảng test kháng ố axit, chứng nhận NSF 51, thư viện hình ảnh slab độ phân giải cao cho render 3D.
              </p>
            </div>
            <button
              onClick={() => onRequestSample('Catalog PDF')}
              className="px-5 py-2.5 bg-amber-400 hover:bg-amber-300 text-stone-950 font-bold text-xs rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Tải Catalog Ngay
            </button>
          </div>
        </main>
      </div>
    </div>
  );
};
