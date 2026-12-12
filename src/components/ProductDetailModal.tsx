import React, { useState } from 'react';
import { ProductItem } from '../types';
import { PRODUCTS } from '../data/catalogData';
import { X, ZoomIn, ShieldCheck, Check, Sparkles, Layers, Ruler, Droplets, Info, ArrowRight } from 'lucide-react';

interface ProductDetailModalProps {
  product: ProductItem | null;
  onClose: () => void;
  onRequestQuote: (code: string) => void;
  onRequestSample: (code: string) => void;
  onSelectSimilarProduct: (product: ProductItem) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onRequestQuote,
  onRequestSample,
  onSelectSimilarProduct
}) => {
  const [activeImage, setActiveImage] = useState<'slab' | 'detail'>('slab');
  const [isZoomed, setIsZoomed] = useState(false);

  if (!product) return null;

  // Find similar products in the same material or tone
  const similarProducts = PRODUCTS.filter(
    (p) => p.id !== product.id && (p.material === product.material || p.tone === product.tone)
  ).slice(0, 3);

  const displayImage = activeImage === 'slab' ? product.imageSlab : product.imageDetail;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-stone-900/75 backdrop-blur-sm overflow-y-auto">
      <div 
        className="w-full max-w-4xl bg-white rounded-xl shadow-2xl border border-stone-200 overflow-hidden relative my-6 max-h-[92vh] flex flex-col"
        role="dialog"
        aria-modal="true"
        aria-label={`${product.code} ${product.name}`}
      >
        {/* Top bar with close button */}
        <div className="px-6 py-4 border-b border-stone-200 flex items-center justify-between bg-stone-50 shrink-0">
          <div className="flex items-center gap-2 text-xs">
            <span className="font-semibold text-[#0d3b30]">{product.material}</span>
            <span className="text-stone-300">/</span>
            <span className="text-stone-500 font-mono">{product.code}</span>
            {product.isExclusive && (
              <span className="text-[10px] bg-amber-100 text-amber-900 font-bold px-2 py-0.5 rounded">
                Độc quyền IVH
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-stone-400 hover:text-stone-800 hover:bg-stone-200 rounded-md transition-colors"
            aria-label="Đóng chi tiết sản phẩm"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable content body */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-8 flex-1">
          {/* Header Title & Primary Action Buttons */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-stone-100 pb-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="font-mono text-xs text-stone-500 font-semibold">{product.code}</span>
                {product.isNew && (
                  <span className="text-[10px] bg-emerald-800 text-white font-bold px-2 py-0.5 rounded">
                    Mẫu Mới 2026
                  </span>
                )}
              </div>
              <h2 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-stone-900">
                {product.name}
              </h2>
              <div className="text-xs text-stone-500 mt-1 flex items-center gap-2">
                <span>Xuất xứ: <strong className="text-stone-700">{product.origin}</strong></span>
                <span>·</span>
                <span className="text-emerald-800 font-medium">{product.warranty}</span>
              </div>
            </div>

            {/* Action buttons side-by-side */}
            <div className="flex items-center gap-2.5 shrink-0">
              <button
                onClick={() => onRequestSample(product.code)}
                className="px-4 py-2.5 text-xs sm:text-sm font-semibold text-stone-800 bg-stone-100 hover:bg-stone-200 border border-stone-300 rounded-lg transition-colors cursor-pointer"
              >
                Đặt Lịch Xem Mẫu
              </button>
              <button
                onClick={() => onRequestQuote(product.code)}
                className="px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#0d3b30] hover:bg-[#07221c] rounded-lg shadow-sm transition-all cursor-pointer flex items-center gap-1.5"
              >
                <span>Nhận Báo Giá</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Gallery with Zoom feature */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 space-y-3">
              <div 
                className={`relative rounded-lg overflow-hidden border border-stone-200 bg-stone-100 ${
                  isZoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'
                }`}
                onClick={() => setIsZoomed(!isZoomed)}
              >
                <div className={`overflow-hidden transition-all duration-300 ${isZoomed ? 'scale-150' : 'scale-100'}`}>
                  <img
                    src={displayImage}
                    alt={`${product.name} preview`}
                    referrerPolicy="no-referrer"
                    className="w-full h-80 sm:h-96 object-cover transition-transform"
                  />
                </div>
                <div className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-md text-white text-[11px] px-2.5 py-1 rounded flex items-center gap-1 pointer-events-none">
                  <ZoomIn className="w-3 h-3" />
                  <span>{isZoomed ? 'Thu nhỏ' : 'Phóng to xem chi tiết vân'}</span>
                </div>
              </div>

              {/* Gallery switch thumbnails */}
              <div className="flex items-center gap-3">
                <button
                  onClick={() => { setActiveImage('slab'); setIsZoomed(false); }}
                  className={`flex-1 p-2 rounded-lg border text-left flex items-center gap-2.5 transition-all cursor-pointer ${
                    activeImage === 'slab' ? 'border-[#0d3b30] bg-emerald-50/40 shadow-sm' : 'border-stone-200 hover:bg-stone-50'
                  }`}
                >
                  <img
                    src={product.imageSlab}
                    alt="Slab toàn cảnh"
                    className="w-12 h-10 object-cover rounded border border-stone-200"
                  />
                  <div>
                    <div className="text-xs font-semibold text-stone-900">Mẫu Slab Toàn Cảnh</div>
                    <div className="text-[10px] text-stone-500">Màu sắc & vân tổng thể</div>
                  </div>
                </button>

                <button
                  onClick={() => { setActiveImage('detail'); setIsZoomed(false); }}
                  className={`flex-1 p-2 rounded-lg border text-left flex items-center gap-2.5 transition-all cursor-pointer ${
                    activeImage === 'detail' ? 'border-[#0d3b30] bg-emerald-50/40 shadow-sm' : 'border-stone-200 hover:bg-stone-50'
                  }`}
                >
                  <img
                    src={product.imageDetail}
                    alt="Ảnh ứng dụng thực tế"
                    className="w-12 h-10 object-cover rounded border border-stone-200"
                  />
                  <div>
                    <div className="text-xs font-semibold text-stone-900">Ứng Dụng Thực Tế</div>
                    <div className="text-[10px] text-stone-500">Tại căn hộ & công trình</div>
                  </div>
                </button>
              </div>

              {/* Important Disclaimer as required */}
              <div className="p-3 bg-amber-50/80 border border-amber-200/80 rounded-lg text-xs text-amber-900 flex items-start gap-2">
                <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  <strong>Lưu ý quan trọng:</strong> Hình ảnh trên màn hình chỉ thể hiện một phần tấm slab thực tế và có thể sai lệch nhẹ theo nhiệt độ màu màn hình. IVH khuyến nghị Quý khách trải nghiệm trực tiếp mẫu thực tại Showroom IVH hoặc yêu cầu chuyên viên gửi mẫu tận nơi.
                </p>
              </div>
            </div>

            {/* Technical Specification Table */}
            <div className="lg:col-span-5 space-y-4">
              <div className="border border-stone-200 rounded-lg overflow-hidden bg-stone-50/50">
                <div className="px-4 py-2.5 bg-stone-100 border-b border-stone-200 text-xs font-bold uppercase tracking-wider text-stone-700">
                  Bảng Thông Số Kỹ Thuật
                </div>
                <table className="w-full text-xs">
                  <tbody className="divide-y divide-stone-200">
                    <tr>
                      <td className="px-4 py-2.5 text-stone-500 font-medium">Vật liệu</td>
                      <td className="px-4 py-2.5 font-semibold text-stone-900">{product.material}</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 text-stone-500 font-medium">Mã màu</td>
                      <td className="px-4 py-2.5 font-mono font-bold text-stone-900">{product.code}</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 text-stone-500 font-medium">Độ dày slab</td>
                      <td className="px-4 py-2.5 font-semibold text-stone-900">{product.thickness.join(' / ')}</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 text-stone-500 font-medium">Bề mặt hoàn thiện</td>
                      <td className="px-4 py-2.5 text-stone-800">{product.finish.join(', ')}</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 text-stone-500 font-medium">Kích thước chuẩn</td>
                      <td className="px-4 py-2.5 text-stone-800">{product.dimensions}</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 text-stone-500 font-medium">Ứng dụng tiêu chuẩn</td>
                      <td className="px-4 py-2.5 text-[#0d3b30] font-semibold">{product.applications.join(', ')}</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 text-stone-500 font-medium">Chế độ bảo hành</td>
                      <td className="px-4 py-2.5 text-emerald-800 font-semibold">{product.warranty}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Japanese Craft Standards callout */}
              <div className="p-3.5 bg-stone-900 text-stone-200 rounded-lg text-xs space-y-1.5">
                <div className="text-amber-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Tiêu Chuẩn Gia Công IVH
                </div>
                <p className="text-stone-300 leading-relaxed">
                  Cắt ghép mòi nước 45° kín khít, khoét chậu âm bo tròn triệt tiêu vi nứt, mài bóng thủ công bởi thợ được đào tạo tại Nhật Bản.
                </p>
              </div>
            </div>
          </div>

          {/* Description & Maintenance Instructions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-stone-200">
            <div>
              <h4 className="font-semibold text-sm text-stone-900 mb-2 flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-[#0d3b30]" />
                Mô Tả & Cảm Hứng Ứng Dụng
              </h4>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                {product.description}
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-sm text-stone-900 mb-2 flex items-center gap-1.5">
                <Droplets className="w-4 h-4 text-[#0d3b30]" />
                Hướng Dẫn Vệ Sinh & Bảo Dưỡng
              </h4>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed bg-stone-50 p-3 rounded-lg border border-stone-200">
                {product.maintenanceNote}
              </p>
            </div>
          </div>

          {/* Similar Colors */}
          {similarProducts.length > 0 && (
            <div className="pt-6 border-t border-stone-200">
              <h4 className="font-semibold text-sm text-stone-900 mb-3">
                Màu Tương Tự Cùng Bộ Sưu Tập
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {similarProducts.map((sim) => (
                  <button
                    key={sim.id}
                    onClick={() => onSelectSimilarProduct(sim)}
                    className="p-2.5 rounded-lg border border-stone-200 hover:border-[#0d3b30] bg-white hover:bg-stone-50 text-left transition-all flex items-center gap-3 cursor-pointer group"
                  >
                    <img
                      src={sim.imageSlab}
                      alt={sim.name}
                      className="w-12 h-12 object-cover rounded border border-stone-200 shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="font-mono text-[10px] text-stone-500">{sim.code}</div>
                      <div className="text-xs font-semibold text-stone-900 group-hover:text-[#0d3b30] truncate">
                        {sim.name}
                      </div>
                      <div className="text-[10px] text-stone-400">{sim.material}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
