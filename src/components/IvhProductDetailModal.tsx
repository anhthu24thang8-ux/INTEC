import React, { useState, useEffect } from 'react';
import {
  X,
  ZoomIn,
  Maximize2,
  ShieldCheck,
  Droplets,
  Info,
  ShoppingBag,
  Calendar,
  ArrowRight,
  SlidersHorizontal,
} from 'lucide-react';
import { ProductItem } from '../types';
import {
  ALL_CATALOG_PRODUCTS,
  getLineMetaForProduct,
} from '../data/ivhData';

interface IvhProductDetailModalProps {
  product: ProductItem | null;
  onClose: () => void;
  onRequestQuote: (code: string) => void;
  onRequestShowroomBooking: (code: string) => void;
  onAddSample: (productId: string) => void;
  onToggleCompare: (productId: string) => void;
  onSelectSimilar: (product: ProductItem) => void;
  sampleBagIds: string[];
  compareIds: string[];
}

export const IvhProductDetailModal: React.FC<IvhProductDetailModalProps> = ({
  product,
  onClose,
  onRequestQuote,
  onRequestShowroomBooking,
  onAddSample,
  onToggleCompare,
  onSelectSimilar,
  sampleBagIds,
  compareIds,
}) => {
  const [activeImage, setActiveImage] = useState<'slab' | 'detail'>('slab');
  const [isZoomed, setIsZoomed] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  useEffect(() => {
    setActiveImage('slab');
    setIsZoomed(false);
    setIsLightboxOpen(false);
  }, [product?.id]);

  // Dynamic Schema.org Product JSON-LD when inspecting product
  useEffect(() => {
    if (!product) return;
    const scriptId = 'ivh-product-jsonld';
    let scriptEl = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = scriptId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }
    scriptEl.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: `${product.code} ${product.name}`,
      sku: product.code,
      category: product.material,
      brand: {
        '@type': 'Brand',
        name: product.material,
      },
      description: product.description,
    });
    return () => {
      document.getElementById(scriptId)?.remove();
    };
  }, [product]);

  if (!product) return null;

  const lineMeta = getLineMetaForProduct(product);
  const displayImage = activeImage === 'slab' ? product.imageSlab : product.imageDetail;
  const similarProducts = ALL_CATALOG_PRODUCTS.filter(
    (p) => p.id !== product.id && (p.material === product.material || p.tone === product.tone)
  ).slice(0, 3);
  const isInBag = sampleBagIds.includes(product.id);
  const isInCompare = compareIds.includes(product.id);

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-sm overflow-y-auto">
        <div
          className="w-full max-w-5xl bg-[#FAF8F5] border border-[#1E1E1E] shadow-2xl overflow-hidden relative my-6 max-h-[92vh] flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label={`${product.code} ${product.name}`}
        >
          {/* Top Bar */}
          <div className="px-6 py-4 bg-white border-b border-[#DED8CE] flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2.5 text-xs">
              <span className="w-2.5 h-2.5" style={{ backgroundColor: lineMeta.accentColor }} />
              <span className="font-medium text-[#1E1E1E]">{lineMeta.displayName}</span>
              <span className="text-[#C8C1B6]">/</span>
              <span className="text-[#6B6661] tabular-nums">{product.code}</span>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 text-[#5E5954] hover:text-[#1E1E1E] cursor-pointer"
              aria-label="Đóng chi tiết sản phẩm"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="overflow-y-auto p-6 sm:p-8 space-y-8 flex-1">
            {/* Title + 3 Actions Beside Title */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 border-b border-[#E5E0D8] pb-6">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#6B6661]">
                  <span className="tabular-nums font-medium">{product.code}</span>
                  {product.isNew && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#1F4D3A] font-medium">Mẫu mới</span>
                    </>
                  )}
                  <span aria-hidden="true">·</span>
                  <span>{product.origin}</span>
                </div>
                <h2 className="font-display-arch text-2xl sm:text-3xl font-light text-[#1E1E1E] mt-1">
                  {product.name}
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => onRequestQuote(`${product.code} ${product.name}`)}
                  className="px-5 py-2.5 bg-[#1F4D3A] text-white hover:bg-[#16382A] text-xs font-medium inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>Nhận báo giá</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <button
                  type="button"
                  onClick={() => onRequestShowroomBooking(`${product.code} ${product.name}`)}
                  className="px-4 py-2.5 border border-[#1E1E1E] text-[#1E1E1E] hover:bg-[#1E1E1E] hover:text-white text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Đặt lịch xem mẫu</span>
                </button>

                <button
                  type="button"
                  onClick={() => onAddSample(product.id)}
                  className={`px-4 py-2.5 border text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer ${
                    isInBag
                      ? 'bg-[#1F4D3A]/10 border-[#1F4D3A] text-[#1F4D3A]'
                      : 'bg-white border-[#DED8CE] hover:border-[#1E1E1E]'
                  }`}
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>{isInBag ? 'Đã trong giỏ mẫu' : 'Yêu cầu mẫu'}</span>
                </button>
              </div>
            </div>

            {/* Gallery (Zoomable + Lightbox) + Technical Table */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7 space-y-3">
                <div className="relative aspect-[4/3] overflow-hidden border border-[#DED8CE] bg-white">
                  <div
                    onClick={() => setIsZoomed((z) => !z)}
                    className={`w-full h-full transition-transform duration-300 ${
                      isZoomed ? 'scale-150 cursor-zoom-out' : 'scale-100 cursor-zoom-in'
                    }`}
                  >
                    <img
                      src={displayImage}
                      alt={`${product.code} ${product.name}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute bottom-3 right-3 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setIsZoomed((z) => !z)}
                      className="px-3 py-1.5 bg-black/70 text-white text-[11px] flex items-center gap-1.5 cursor-pointer"
                    >
                      <ZoomIn className="w-3.5 h-3.5" />
                      <span>{isZoomed ? 'Thu nhỏ' : 'Phóng to'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsLightboxOpen(true)}
                      className="px-3 py-1.5 bg-black/70 text-white text-[11px] flex items-center gap-1.5 cursor-pointer"
                      aria-label="Mở toàn màn hình"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span>Toàn ảnh</span>
                    </button>
                  </div>
                </div>

                {/* Image Toggle Thumbnails */}
                <div className="flex items-center justify-between gap-3">
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveImage('slab')}
                      className={`px-3 py-1.5 text-xs border cursor-pointer ${
                        activeImage === 'slab'
                          ? 'bg-[#1E1E1E] text-white border-[#1E1E1E]'
                          : 'bg-white border-[#DED8CE]'
                      }`}
                    >
                      Ảnh bề mặt Slab
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveImage('detail')}
                      className={`px-3 py-1.5 text-xs border cursor-pointer ${
                        activeImage === 'detail'
                          ? 'bg-[#1E1E1E] text-white border-[#1E1E1E]'
                          : 'bg-white border-[#DED8CE]'
                      }`}
                    >
                      Ảnh ứng dụng thực tế
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleCompare(product.id)}
                    className={`px-3 py-1.5 text-xs border inline-flex items-center gap-1.5 cursor-pointer ${
                      isInCompare ? 'bg-[#EFECE6] border-[#1E1E1E]' : 'bg-white border-[#DED8CE]'
                    }`}
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5" />
                    <span>{isInCompare ? 'Đang so sánh' : 'So sánh màu'}</span>
                  </button>
                </div>

                {/* Slab Disclaimer */}
                <div className="p-3.5 bg-[#EFECE6] border border-[#DED8CE] flex items-start gap-2.5 text-xs text-[#4C4742]">
                  <Info className="w-4 h-4 text-[#1F4D3A] shrink-0 mt-0.5" />
                  <span>
                    <strong>Lưu ý hiển thị:</strong> Ảnh chụp trên màn hình chỉ thể hiện một phần của tấm slab khổ lớn; quý khách nên đến Showroom IVH (17A Đường số 36, Q.7) để xem trọn vẹn tấm thật dưới ánh sáng thực tế.
                  </span>
                </div>
              </div>

              {/* Specs Table & Guidance */}
              <div className="lg:col-span-5 space-y-6">
                <div className="bg-white border border-[#DED8CE] p-5 space-y-3">
                  <div className="text-xs uppercase tracking-[0.16em] text-[#8A8580] border-b border-[#F0ECE4] pb-2.5">
                    Bảng Thông Số Kỹ Thuật
                  </div>
                  <dl className="space-y-2.5 text-xs">
                    <div className="flex justify-between gap-4 border-b border-[#F5F2EC] pb-2">
                      <dt className="text-[#7A756F]">Vật liệu</dt>
                      <dd className="text-right font-medium text-[#1E1E1E]">{product.material}</dd>
                    </div>
                    <div className="flex justify-between gap-4 border-b border-[#F5F2EC] pb-2">
                      <dt className="text-[#7A756F]">Độ dày</dt>
                      <dd className="text-right font-medium tabular-nums">{product.thickness.join(' · ')}</dd>
                    </div>
                    <div className="flex justify-between gap-4 border-b border-[#F5F2EC] pb-2">
                      <dt className="text-[#7A756F]">Kích thước</dt>
                      <dd className="text-right font-medium tabular-nums">{product.dimensions}</dd>
                    </div>
                    <div className="flex justify-between gap-4 border-b border-[#F5F2EC] pb-2">
                      <dt className="text-[#7A756F]">Bề mặt</dt>
                      <dd className="text-right font-medium">{product.finish.join(' · ')}</dd>
                    </div>
                    <div className="flex justify-between gap-4 border-b border-[#F5F2EC] pb-2">
                      <dt className="text-[#7A756F]">Ứng dụng</dt>
                      <dd className="text-right font-medium">{product.applications.join(', ')}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#7A756F]">Bảo hành</dt>
                      <dd className="text-right font-medium text-[#1F4D3A]">{product.warranty}</dd>
                    </div>
                  </dl>
                </div>

                {/* Application Description */}
                <div className="space-y-2">
                  <h3 className="text-xs uppercase tracking-[0.14em] font-semibold text-[#1E1E1E] flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#1F4D3A]" />
                    <span>Mô tả ứng dụng</span>
                  </h3>
                  <p className="text-xs text-[#4C4742] leading-relaxed">{product.description}</p>
                </div>

                {/* Maintenance Guide */}
                <div className="bg-white border border-[#DED8CE] p-4 space-y-2">
                  <h3 className="text-xs uppercase tracking-[0.14em] font-semibold text-[#1E1E1E] flex items-center gap-2">
                    <Droplets className="w-4 h-4 text-[#7D8A96]" />
                    <span>Hướng dẫn bảo dưỡng</span>
                  </h3>
                  <p className="text-xs text-[#5E5954] leading-relaxed">{product.maintenanceNote}</p>
                </div>
              </div>
            </div>

            {/* Màu tương tự */}
            {similarProducts.length > 0 && (
              <div className="pt-6 border-t border-[#E5E0D8] space-y-4">
                <h3 className="font-display-arch text-lg font-medium">Màu Tương Tự</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {similarProducts.map((sim) => {
                    const simMeta = getLineMetaForProduct(sim);
                    return (
                      <button
                        key={sim.id}
                        type="button"
                        onClick={() => onSelectSimilar(sim)}
                        className="flex items-center gap-3 p-3 bg-white border border-[#DED8CE] hover:border-[#1E1E1E] text-left cursor-pointer"
                      >
                        <img
                          src={sim.imageSlab}
                          alt={sim.name}
                          referrerPolicy="no-referrer"
                          className="w-14 h-14 object-cover shrink-0"
                        />
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 text-[10px] text-[#8A8580]">
                            <span className="w-2 h-2" style={{ backgroundColor: simMeta.accentColor }} />
                            <span>{simMeta.displayName}</span>
                          </div>
                          <div className="text-xs font-medium text-[#1E1E1E] truncate mt-0.5">
                            {sim.code} {sim.name}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Lightbox Full-Screen Preview */}
      {isLightboxOpen && (
        <div
          onClick={() => setIsLightboxOpen(false)}
          className="fixed inset-0 z-[60] bg-black/90 flex items-center justify-center p-4"
        >
          <button
            type="button"
            onClick={() => setIsLightboxOpen(false)}
            className="absolute top-5 right-5 text-white p-2 border border-white/30 cursor-pointer"
            aria-label="Đóng ảnh toàn màn hình"
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={displayImage}
            alt={product.name}
            referrerPolicy="no-referrer"
            className="max-w-full max-h-[88vh] object-contain"
          />
        </div>
      )}
    </>
  );
};
