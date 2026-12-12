import React, { useState, useMemo } from 'react';
import { ProjectItem, ProductItem } from '../types';
import { PROJECTS_DATA, PRODUCTS } from '../data/catalogData';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { 
  Filter, Calendar, MapPin, Play, X, ArrowRight, Layers, 
  ExternalLink, Sparkles, CheckCircle2 
} from 'lucide-react';

interface ProjectsViewProps {
  onSelectProduct: (product: ProductItem) => void;
  onRequestQuote: (pref?: string) => void;
}

export const ProjectsView: React.FC<ProjectsViewProps> = ({
  onSelectProduct,
  onRequestQuote
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedMaterial, setSelectedMaterial] = useState<string>('all');
  const [selectedYear, setSelectedYear] = useState<string>('all');
  const [activeProjectModal, setActiveProjectModal] = useState<ProjectItem | null>(null);

  const categories = ['Căn hộ Penthouse', 'Biệt thự', 'Khách sạn/Resort'];
  const materialsFilter = ['Caesarstone Quartz', 'Đá nung kết Porcelain', 'Lioli', 'Slate Lite', 'Ván gỗ Egger'];
  const years = ['2024', '2023'];

  const filteredProjects = useMemo(() => {
    return PROJECTS_DATA.filter((item) => {
      if (selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false;
      }
      if (selectedMaterial !== 'all' && !item.materialsUsed.some(m => m.material.includes(selectedMaterial))) {
        return false;
      }
      if (selectedYear !== 'all' && item.year !== selectedYear) {
        return false;
      }
      return true;
    });
  }, [selectedCategory, selectedMaterial, selectedYear]);

  // Jump to product detail if user clicks a material used
  const handleMaterialClick = (code: string) => {
    const prod = PRODUCTS.find((p) => p.code === code);
    if (prod) {
      onSelectProduct(prod);
      setActiveProjectModal(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* Page Header */}
      <div className="border-b border-stone-200 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="text-xs uppercase font-bold text-[#0d3b30] tracking-widest mb-1">
            Hồ Sơ Năng Lực &amp; Thực Tế Hiện Trường
          </div>
          <h1 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-stone-900">
            Dự Án &amp; Công Trình Đã Thi Công
          </h1>
          <p className="text-xs sm:text-sm text-stone-600 mt-1 max-w-2xl leading-relaxed">
            Tổng hợp các công trình căn hộ Penthouse, biệt thự cao cấp, khách sạn 5 sao và resort được IVH đảm nhiệm trọn gói từ tư vấn mẫu slab, gia công mòi nước 45° đến hoàn thiện.
          </p>
        </div>

        <button
          onClick={() => onRequestQuote('Dự án công trình thực tế')}
          className="px-5 py-2.5 bg-[#0d3b30] hover:bg-[#07221c] text-white text-xs sm:text-sm font-semibold rounded-lg shadow-sm transition-all cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-2"
        >
          <span>Nhận Dự Toán Cho Dự Án</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Filter Tabs Bar */}
      <div className="bg-stone-50 p-4 rounded-xl border border-stone-200 flex flex-wrap items-center justify-between gap-4 text-xs">
        {/* Category tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          <span className="font-semibold text-stone-500 mr-1 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5 text-[#0d3b30]" /> Loại:
          </span>
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1.5 rounded-md font-semibold transition-colors cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-[#0d3b30] text-white'
                : 'bg-white text-stone-700 hover:bg-stone-200 border border-stone-200'
            }`}
          >
            Tất cả
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-md font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-[#0d3b30] text-white'
                  : 'bg-white text-stone-700 hover:bg-stone-200 border border-stone-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Secondary filters: Material & Year */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="text-stone-500">Vật liệu:</span>
            <select
              value={selectedMaterial}
              onChange={(e) => setSelectedMaterial(e.target.value)}
              className="px-2.5 py-1.5 bg-white border border-stone-200 rounded-md text-stone-800 focus:outline-none focus:border-[#0d3b30]"
            >
              <option value="all">Tất cả vật liệu</option>
              {materialsFilter.map((m) => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="text-stone-500">Năm:</span>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="px-2.5 py-1.5 bg-white border border-stone-200 rounded-md text-stone-800 focus:outline-none focus:border-[#0d3b30]"
            >
              <option value="all">Tất cả</option>
              {years.map((y) => (
                <option key={y} value={y}>{y}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Large Image Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            onClick={() => setActiveProjectModal(project)}
            className="group bg-white rounded-2xl overflow-hidden border border-stone-200 hover:border-[#0d3b30] shadow-sm hover:shadow-2xl transition-all duration-300 cursor-pointer flex flex-col justify-between"
          >
            {/* Image Cover */}
            <div className="h-72 sm:h-80 relative overflow-hidden bg-stone-100">
              <img
                src={project.imageCover}
                alt={project.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />

              {/* Badges */}
              <div className="absolute top-4 left-4 flex items-center gap-2">
                <span className="bg-black/70 backdrop-blur-md text-white text-xs font-semibold px-3 py-1 rounded-full border border-white/20">
                  {project.category}
                </span>
                {project.isRenovation && (
                  <span className="bg-amber-500 text-stone-950 text-xs font-bold px-2.5 py-1 rounded-full shadow-sm flex items-center gap-1">
                    <Sparkles className="w-3 h-3" /> Cải tạo Before/After
                  </span>
                )}
              </div>

              {project.videoUrl && (
                <div className="absolute bottom-4 right-4 bg-emerald-950/80 backdrop-blur-md text-emerald-300 text-xs font-medium px-3 py-1 rounded-full flex items-center gap-1.5 border border-emerald-700/50">
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Có video công trình</span>
                </div>
              )}

              <div className="absolute bottom-4 left-4 text-white text-xs flex items-center gap-3">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                  {project.location}
                </span>
                <span>·</span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-stone-300" />
                  Năm {project.year}
                </span>
              </div>
            </div>

            {/* Project Content */}
            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div>
                <h3 className="font-serif-luxury text-xl font-bold text-stone-900 group-hover:text-[#0d3b30] transition-colors leading-snug">
                  {project.title}
                </h3>
                <p className="text-xs sm:text-sm text-stone-600 mt-2 line-clamp-2 leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* Materials List */}
              <div className="pt-3 border-t border-stone-100 flex flex-wrap gap-2 text-xs">
                <span className="text-stone-400 font-medium">Mã màu:</span>
                {project.materialsUsed.map((m, idx) => (
                  <span
                    key={idx}
                    className="font-mono bg-stone-100 text-stone-800 px-2 py-0.5 rounded border border-stone-200"
                  >
                    {m.code} {m.name}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between text-xs font-semibold text-[#0d3b30]">
                <span>Xem chi tiết &amp; video</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Project Detail Modal */}
      {activeProjectModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-stone-950/80 backdrop-blur-md overflow-y-auto">
          <div
            className="w-full max-w-4xl bg-white rounded-2xl shadow-2xl border border-stone-200 overflow-hidden relative my-6 max-h-[92vh] flex flex-col"
            role="dialog"
            aria-modal="true"
            aria-label={activeProjectModal.title}
          >
            {/* Header */}
            <div className="px-6 py-4 border-b border-stone-200 flex items-center justify-between bg-stone-50 shrink-0">
              <div className="flex items-center gap-2 text-xs">
                <span className="font-semibold text-[#0d3b30]">{activeProjectModal.category}</span>
                <span className="text-stone-300">/</span>
                <span className="text-stone-500">{activeProjectModal.year}</span>
              </div>
              <button
                onClick={() => setActiveProjectModal(null)}
                className="p-1.5 text-stone-400 hover:text-stone-800 hover:bg-stone-200 rounded-md transition-colors"
                aria-label="Đóng"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="overflow-y-auto p-6 sm:p-8 space-y-8 flex-1">
              <div>
                <h2 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-stone-900">
                  {activeProjectModal.title}
                </h2>
                <div className="flex flex-wrap items-center gap-4 text-xs text-stone-500 mt-2">
                  <span className="flex items-center gap-1.5 text-stone-700 font-medium">
                    <MapPin className="w-4 h-4 text-[#0d3b30]" />
                    {activeProjectModal.location}
                  </span>
                  <span>·</span>
                  <span>Hoàn thành: <strong>Năm {activeProjectModal.year}</strong></span>
                </div>
              </div>

              {/* Before/After Comparison Slider (if renovation project) */}
              {activeProjectModal.isRenovation && activeProjectModal.beforeImage && activeProjectModal.afterImage && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold uppercase tracking-wider text-[#0d3b30] flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-amber-500" />
                      Thanh Kéo So Sánh Trước &amp; Sau Cải Tạo:
                    </span>
                    <span className="text-stone-400">Kéo thanh trượt qua trái/phải</span>
                  </div>
                  <BeforeAfterSlider
                    beforeImage={activeProjectModal.beforeImage}
                    afterImage={activeProjectModal.afterImage}
                    beforeLabel="Hiện trạng cũ"
                    afterLabel="Sau khi hoàn thiện IVH"
                  />
                </div>
              )}

              {/* Photo Gallery Grid */}
              <div className="space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-stone-500">
                  Hình Ảnh Hiện Trường Dự Án:
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {activeProjectModal.imageGallery.map((img, idx) => (
                    <div key={idx} className="rounded-xl overflow-hidden border border-stone-200 h-64 bg-stone-100">
                      <img
                        src={img}
                        alt={`Chi tiết công trình ${idx + 1}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Video Player Embed / Simulator */}
              {activeProjectModal.videoUrl && (
                <div className="p-5 bg-stone-900 text-white rounded-xl space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-wider">
                    <Play className="w-4 h-4" />
                    Video Ghi Hình Thực Tế Tại Công Trình
                  </div>
                  <div className="aspect-video bg-black rounded-lg overflow-hidden relative flex items-center justify-center">
                    <img
                      src={activeProjectModal.imageCover}
                      alt="Video thumbnail"
                      className="w-full h-full object-cover opacity-60"
                    />
                    <a
                      href={activeProjectModal.videoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="absolute w-16 h-16 rounded-full bg-emerald-600/90 text-white flex items-center justify-center hover:scale-110 transition-transform shadow-2xl cursor-pointer"
                    >
                      <Play className="w-7 h-7 fill-white ml-1" />
                    </a>
                  </div>
                </div>
              )}

              {/* Story Description & Scope of Work */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-stone-200">
                <div className="space-y-2">
                  <h4 className="font-bold text-sm text-stone-900">Mô Tả Câu Chuyện Công Trình</h4>
                  <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                    {activeProjectModal.description}
                  </p>
                </div>

                <div className="space-y-2">
                  <h4 className="font-bold text-sm text-stone-900">Phạm Vi Công Việc Của IVH</h4>
                  <p className="text-xs sm:text-sm text-stone-600 leading-relaxed bg-stone-50 p-3 rounded-lg border border-stone-200">
                    {activeProjectModal.scopeOfWork}
                  </p>
                </div>
              </div>

              {/* Materials and Colors Used (Clickable to jump to Product Detail) */}
              <div className="pt-4 border-t border-stone-200 space-y-3">
                <h4 className="font-bold text-sm text-stone-900">
                  Vật Liệu &amp; Mã Màu Đã Sử Dụng Cho Công Trình:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeProjectModal.materialsUsed.map((m, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleMaterialClick(m.code)}
                      className="p-3 rounded-xl border border-stone-200 hover:border-[#0d3b30] bg-white hover:bg-stone-50 text-left transition-all flex items-center justify-between cursor-pointer group"
                    >
                      <div>
                        <div className="text-[10px] font-semibold text-[#0d3b30] uppercase">{m.material}</div>
                        <div className="text-xs font-bold text-stone-900 group-hover:text-[#0d3b30]">
                          <span className="font-mono text-stone-500 mr-1.5">{m.code}</span>
                          {m.name}
                        </div>
                      </div>
                      <div className="text-xs font-semibold text-stone-400 group-hover:text-[#0d3b30] flex items-center gap-1">
                        <span>Xem mẫu đá</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Bottom Actions */}
            <div className="p-4 bg-stone-50 border-t border-stone-200 flex items-center justify-between shrink-0">
              <span className="text-xs text-stone-500">
                Tư vấn thi công bởi chuyên gia IVH
              </span>
              <button
                onClick={() => {
                  setActiveProjectModal(null);
                  onRequestQuote(`Tư vấn cho công trình tương tự: ${activeProjectModal.title}`);
                }}
                className="px-5 py-2 bg-[#0d3b30] hover:bg-[#07221c] text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer"
              >
                Nhận Báo Giá Dự Án Này
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
