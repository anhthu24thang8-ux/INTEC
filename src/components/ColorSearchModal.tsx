import React, { useState, useMemo } from 'react';
import { PRODUCTS } from '../data/catalogData';
import { ProductItem } from '../types';
import { Search, X, ArrowRight, Sparkles } from 'lucide-react';

interface ColorSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (product: ProductItem) => void;
}

export const ColorSearchModal: React.FC<ColorSearchModalProps> = ({
  isOpen,
  onClose,
  onSelectProduct
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = useMemo(() => {
    if (!searchTerm.trim()) {
      return PRODUCTS.slice(0, 6);
    }
    const q = searchTerm.toLowerCase().trim();
    return PRODUCTS.filter((p) => 
      p.code.toLowerCase().includes(q) ||
      p.name.toLowerCase().includes(q) ||
      p.material.toLowerCase().includes(q) ||
      p.tone.toLowerCase().includes(q) ||
      p.applications.some(a => a.toLowerCase().includes(q))
    );
  }, [searchTerm]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-stone-900/60 backdrop-blur-sm animate-in fade-in duration-150">
      <div 
        className="w-full max-w-2xl bg-white rounded-xl shadow-2xl border border-stone-200 overflow-hidden"
        role="dialog"
        aria-modal="true"
        aria-label="Tìm kiếm mã màu đá IVH"
      >
        {/* Search Input Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-stone-200 bg-stone-50">
          <Search className="w-5 h-5 text-stone-400 shrink-0 mr-3" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Gõ mã màu hoặc tên đá (ví dụ: 5140, Calacatta, Carrara, PC-801, Egger)..."
            className="w-full bg-transparent text-sm sm:text-base text-stone-900 placeholder:text-stone-400 focus:outline-none"
            autoFocus
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="p-1 text-stone-400 hover:text-stone-700 mr-2"
              aria-label="Xóa tìm kiếm"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="p-1.5 text-stone-500 hover:text-stone-800 hover:bg-stone-200 rounded-md transition-colors"
            aria-label="Đóng tìm kiếm"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Suggestion Pills */}
        <div className="px-4 py-2.5 bg-stone-100/60 border-b border-stone-200 flex items-center gap-2 overflow-x-auto text-xs text-stone-600">
          <span className="shrink-0 font-medium text-stone-500 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-amber-500" /> Gợi ý nhanh:
          </span>
          {['5140', '5114', '5820', 'PC-801', 'Lioli', 'Slate Lite', 'Bếp'].map((tag) => (
            <button
              key={tag}
              onClick={() => setSearchTerm(tag)}
              className="px-2 py-0.5 rounded bg-white hover:bg-stone-200 border border-stone-200 text-stone-700 whitespace-nowrap cursor-pointer transition-colors"
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Search Results List */}
        <div className="max-h-[60vh] overflow-y-auto p-4 divide-y divide-stone-100">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <button
                key={product.id}
                onClick={() => {
                  onSelectProduct(product);
                  onClose();
                }}
                className="w-full text-left py-3 px-2 flex items-center gap-4 hover:bg-stone-50 rounded-lg transition-colors cursor-pointer group"
              >
                {/* Thumbnail */}
                <div className="w-14 h-14 rounded-md overflow-hidden bg-stone-100 border border-stone-200 shrink-0 relative">
                  <img
                    src={product.imageSlab}
                    alt={`${product.code} ${product.name}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                  />
                  {product.isNew && (
                    <span className="absolute top-0.5 right-0.5 text-[9px] bg-emerald-800 text-white font-bold px-1 rounded">
                      Mới
                    </span>
                  )}
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 text-xs text-stone-500">
                    <span className="font-semibold text-[#0d3b30]">{product.material}</span>
                    <span>·</span>
                    <span>Tông {product.tone}</span>
                    <span>·</span>
                    <span>{product.thickness.join(', ')}</span>
                  </div>
                  <h4 className="text-sm font-semibold text-stone-900 group-hover:text-[#0d3b30] transition-colors truncate">
                    <span className="text-stone-500 font-mono mr-1.5">{product.code}</span>
                    {product.name}
                  </h4>
                  <p className="text-xs text-stone-500 truncate mt-0.5">
                    Ứng dụng: {product.applications.join(', ')}
                  </p>
                </div>

                {/* Jump Arrow */}
                <div className="p-2 text-stone-400 group-hover:text-[#0d3b30] transition-colors shrink-0">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </button>
            ))
          ) : (
            <div className="py-12 text-center text-stone-500 text-sm">
              <p>Không tìm thấy mã màu phù hợp với từ khóa "{searchTerm}".</p>
              <p className="text-xs text-stone-400 mt-1">
                Hãy thử tìm theo số (5140, 5114) hoặc loại đá (Caesarstone, Porcelain, Lioli).
              </p>
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="px-4 py-2.5 bg-stone-50 border-t border-stone-200 text-xs text-stone-500 flex justify-between items-center">
          <span>Tìm kiếm theo danh mục phân phối chính thức của IVH</span>
          <span className="text-stone-400 font-mono">ESC để đóng</span>
        </div>
      </div>
    </div>
  );
};
