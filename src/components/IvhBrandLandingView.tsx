import React from 'react';
import {
  ArrowRight,
  FileDown,
  Heart,
  SlidersHorizontal,
  Shield,
  Flame,
  Maximize2,
  Feather,
  Leaf,
} from 'lucide-react';
import { ProductItem } from '../types';
import {
  ALL_CATALOG_PRODUCTS,
  MATERIAL_BY_KEY,
  MaterialLineKey,
} from '../data/ivhData';
import { PROJECTS_DATA } from '../data/catalogData';
import { AppViewRoute } from './IvhHeader';

interface IvhBrandLandingViewProps {
  lineKey: MaterialLineKey;
  onNavigate: (route: AppViewRoute, param?: string) => void;
  onSelectProduct: (product: ProductItem) => void;
  onAddSample: (id: string) => void;
  onToggleCompare: (id: string) => void;
  onToggleFavourite: (id: string) => void;
  onOpenQuote: (pref?: string) => void;
  favouriteIds: string[];
  compareIds: string[];
  sampleBagIds: string[];
}

export const IvhBrandLandingView: React.FC<IvhBrandLandingViewProps> = ({
  lineKey,
  onNavigate,
  onSelectProduct,
  onAddSample,
  onToggleCompare,
  onToggleFavourite,
  onOpenQuote,
  favouriteIds,
  compareIds,
  sampleBagIds,
}) => {
  const line = MATERIAL_BY_KEY[lineKey];
  const lineProducts = ALL_CATALOG_PRODUCTS.filter((p) => p.material === line.category);
  const lineProjects = PROJECTS_DATA.filter((prj) =>
    prj.materialsUsed.some((m) => m.material.toLowerCase().includes(line.shortName.toLowerCase()))
  );

  const renderIcon = (icon: string) => {
    const cls = 'w-5 h-5';
    switch (icon) {
      case 'flame':
        return <Flame className={cls} style={{ color: line.accentColor }} />;
      case 'maximize':
        return <Maximize2 className={cls} style={{ color: line.accentColor }} />;
      case 'feather':
        return <Feather className={cls} style={{ color: line.accentColor }} />;
      case 'leaf':
        return <Leaf className={cls} style={{ color: line.accentColor }} />;
      default:
        return <Shield className={cls} style={{ color: line.accentColor }} />;
    }
  };

  return (
    <div className="bg-[#FAF8F5] text-[#1E1E1E]">
      {/* Line Accent Hero */}
      <section className="relative min-h-[56vh] flex items-end bg-[#1E1E1E] overflow-hidden">
        <img
          src={line.heroImage}
          alt={line.displayName}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/20" />
        <div
          className="absolute bottom-0 left-0 right-0 h-1.5"
          style={{ backgroundColor: line.accentColor }}
        />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-14 text-[#FAF8F5] space-y-4">
          <div className="text-xs uppercase tracking-[0.2em] text-[#D7D0C5]">
            {line.partnerPlaceholder}
          </div>
          <h1 className="font-display-arch text-3xl sm:text-5xl font-light max-w-3xl leading-tight">
            {line.heroHeadline}
          </h1>
          <p className="text-sm sm:text-base text-[#EAE5DD] max-w-2xl">{line.intro}</p>

          <div className="pt-2 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('products', line.category)}
              className="px-6 py-3 bg-[#1F4D3A] text-white text-xs font-medium uppercase tracking-[0.16em] inline-flex items-center gap-2 cursor-pointer"
            >
              <span>Lọc bảng màu {line.shortName}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onOpenQuote(line.displayName)}
              className="px-6 py-3 border border-white/70 text-white text-xs font-medium uppercase tracking-[0.16em] cursor-pointer hover:bg-white/10"
            >
              Nhận báo giá dòng này
            </button>
          </div>
        </div>
      </section>

      {/* Advantages & [Cần xác nhận] Technical Details */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 border-b border-[#E5E0D8]">
        <div className="lg:col-span-7 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {line.benefits.map((b) => (
              <div key={b.title} className="bg-white border border-[#DED8CE] p-5 space-y-2">
                {renderIcon(b.icon)}
                <h2 className="font-display-arch text-sm font-medium">{b.title}</h2>
                <p className="text-xs text-[#5E5954] leading-relaxed">{b.detail}</p>
              </div>
            ))}
          </div>

          <div className="bg-white border border-[#DED8CE] p-6 space-y-3">
            <div className="text-xs uppercase tracking-[0.16em] text-[#8A8580]">
              Thông tin dòng sản phẩm &amp; Quan hệ thương hiệu
            </div>
            <p className="text-sm text-[#4B4742] leading-relaxed">
              {line.overviewConfirmationNote}
            </p>
            <div className="text-xs text-[#5E5954] pt-2 border-t border-[#F0ECE4]">
              <strong>Ứng dụng phù hợp:</strong> {line.comparison.suitableApps}
            </div>
          </div>
        </div>

        {/* Comparison Summary + Catalog Download */}
        <div className="lg:col-span-5 bg-white border border-[#DED8CE] p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-[#EEEAE3] pb-3">
            <span className="text-xs uppercase tracking-[0.16em] text-[#8A8580]">
              Thông số kỹ thuật [Cần xác nhận]
            </span>
            <span className="w-3 h-3" style={{ backgroundColor: line.accentColor }} />
          </div>

          <dl className="space-y-2.5 text-xs">
            <div className="flex justify-between gap-4 border-b border-[#F3EFE9] pb-2">
              <dt className="text-[#7A756F]">Chất liệu</dt>
              <dd className="text-right font-medium">{line.comparison.material}</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-[#F3EFE9] pb-2">
              <dt className="text-[#7A756F]">Kích thước tấm</dt>
              <dd className="text-right font-medium tabular-nums">{line.comparison.slabSize}</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-[#F3EFE9] pb-2">
              <dt className="text-[#7A756F]">Độ dày</dt>
              <dd className="text-right font-medium tabular-nums">{line.comparison.thickness}</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-[#F3EFE9] pb-2">
              <dt className="text-[#7A756F]">Trong nhà / Ngoài trời</dt>
              <dd className="text-right font-medium">{line.comparison.indoorOutdoor}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[#7A756F]">Bảo hành</dt>
              <dd className="text-right font-medium">{line.comparison.warranty}</dd>
            </div>
          </dl>

          <button
            type="button"
            onClick={() => onNavigate('support', 'catalog')}
            className="w-full py-3 border border-[#1E1E1E] text-xs font-medium uppercase tracking-[0.14em] flex items-center justify-center gap-2 hover:bg-[#1F4D3A] hover:text-white hover:border-[#1F4D3A] transition-colors cursor-pointer"
          >
            <FileDown className="w-4 h-4" />
            <span>{line.catalogTitle}</span>
          </button>
        </div>
      </section>

      {/* Bảng màu của dòng */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-8">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="font-display-arch text-2xl sm:text-3xl font-light">
              Bảng Màu {line.displayName} ({lineProducts.length} mẫu)
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('products', line.category)}
            className="text-xs text-[#1F4D3A] font-medium hover:underline cursor-pointer"
          >
            Lọc nâng cao theo độ dày &amp; họa tiết
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {lineProducts.map((product) => {
            const isFav = favouriteIds.includes(product.id);
            const isComp = compareIds.includes(product.id);
            const isSamp = sampleBagIds.includes(product.id);

            return (
              <article
                key={product.id}
                className="group bg-white border border-[#E5E0D8] hover:border-[#1E1E1E] flex flex-col justify-between"
              >
                <div>
                  <div
                    onClick={() => onSelectProduct(product)}
                    className="relative aspect-[4/3] overflow-hidden bg-[#EAE5DD] cursor-pointer"
                  >
                    <img
                      src={product.imageSlab}
                      alt={product.name}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:opacity-0 transition-opacity duration-500"
                    />
                    <img
                      src={product.imageDetail}
                      alt={product.name}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500"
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
                      <span className="w-2 h-2" style={{ backgroundColor: line.accentColor }} />
                      <span className="font-medium text-[#1E1E1E]">{line.displayName}</span>
                      {product.isNew && <span className="text-[#1F4D3A]">· Mới</span>}
                    </div>
                    <h3
                      onClick={() => onSelectProduct(product)}
                      className="font-display-arch text-base font-medium mt-1 cursor-pointer hover:underline"
                    >
                      {product.code} {product.name}
                    </h3>
                    <div className="text-xs text-[#6B6661] mt-1">{product.finish.join(' · ')}</div>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3 border-t border-[#F0ECE4] grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => onAddSample(product.id)}
                    className={`py-2 text-[11px] border cursor-pointer ${
                      isSamp ? 'bg-[#1F4D3A] text-white border-[#1F4D3A]' : 'bg-[#1E1E1E] text-white border-[#1E1E1E]'
                    }`}
                  >
                    {isSamp ? 'Đã thêm mẫu' : 'Yêu cầu mẫu'}
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleCompare(product.id)}
                    className={`py-2 text-[11px] border flex items-center justify-center gap-1 cursor-pointer ${
                      isComp ? 'bg-[#EFECE6] border-[#1E1E1E]' : 'bg-white border-[#DED8CE]'
                    }`}
                  >
                    <SlidersHorizontal className="w-3 h-3" />
                    <span>{isComp ? 'Đang so' : 'So sánh'}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Dự án đã dùng dòng vật liệu này */}
      {lineProjects.length > 0 && (
        <section className="bg-[#F2EEE7] border-t border-[#E5E0D8] py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <h2 className="font-display-arch text-2xl font-light">
              Công Trình Thực Tế Sử Dụng {line.displayName}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {lineProjects.map((prj) => (
                <div
                  key={prj.id}
                  onClick={() => onNavigate('projects')}
                  className="bg-white border border-[#DED8CE] overflow-hidden cursor-pointer group flex flex-col sm:flex-row"
                >
                  <div className="sm:w-48 h-44 sm:h-auto shrink-0 overflow-hidden">
                    <img
                      src={prj.imageCover}
                      alt={prj.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5 flex flex-col justify-between">
                    <div>
                      <div className="text-[11px] text-[#8A8580]">
                        {prj.category} · {prj.location} · {prj.year}
                      </div>
                      <h3 className="font-display-arch text-base font-medium mt-1 group-hover:text-[#1F4D3A]">
                        {prj.title}
                      </h3>
                      <p className="text-xs text-[#5E5954] mt-2 line-clamp-2">{prj.description}</p>
                    </div>
                    <span className="text-xs text-[#1F4D3A] font-medium mt-3 inline-flex items-center gap-1">
                      Xem công trình <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
