import React from 'react';
import { Phone, MessageCircle, FileText, ShoppingBag } from 'lucide-react';
import { IVH_SETTINGS } from '../data/ivhData';

interface IvhMobileBarProps {
  sampleCount: number;
  onOpenQuote: () => void;
  onOpenSampleBag: () => void;
  onTrackCall: () => void;
  onTrackZalo: () => void;
}

export const IvhMobileBar: React.FC<IvhMobileBarProps> = ({
  sampleCount,
  onOpenQuote,
  onOpenSampleBag,
  onTrackCall,
  onTrackZalo,
}) => {
  return (
    <nav
      aria-label="Thanh liên hệ nhanh trên điện thoại"
      className="fixed bottom-0 left-0 right-0 z-30 lg:hidden bg-[#FAF8F5] border-t border-[#DED8CE] h-14 grid grid-cols-4 divide-x divide-[#E5E0D8] shadow-[0_-4px_16px_rgba(0,0,0,0.06)]"
    >
      <a
        href={IVH_SETTINGS.hotlineHref}
        onClick={onTrackCall}
        className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-[#1E1E1E]"
      >
        <Phone className="w-4 h-4 text-[#1F4D3A]" />
        <span>Gọi</span>
      </a>

      <a
        href={IVH_SETTINGS.zaloHref}
        target="_blank"
        rel="noreferrer"
        onClick={onTrackZalo}
        className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-[#1E1E1E]"
      >
        <MessageCircle className="w-4 h-4 text-[#1F4D3A]" />
        <span>Zalo</span>
      </a>

      <button
        type="button"
        onClick={onOpenQuote}
        className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium bg-[#1F4D3A] text-white cursor-pointer"
      >
        <FileText className="w-4 h-4" />
        <span>Báo giá</span>
      </button>

      <button
        type="button"
        onClick={onOpenSampleBag}
        className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-[#1E1E1E] cursor-pointer"
      >
        <ShoppingBag className="w-4 h-4 text-[#1F4D3A]" />
        <span>Giỏ mẫu ({sampleCount})</span>
      </button>
    </nav>
  );
};
