import React from 'react';
import { COMPANY_INFO } from '../data/catalogData';
import { Phone, MessageSquare, Calculator } from 'lucide-react';

interface MobileQuickBarProps {
  onOpenQuoteModal: () => void;
}

export const MobileQuickBar: React.FC<MobileQuickBarProps> = ({ onOpenQuoteModal }) => {
  return (
    <aside 
      aria-label="Thanh liên hệ nhanh"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-stone-200 px-3 py-2 shadow-lg"
      style={{ maxHeight: '68px' }}
    >
      <div className="grid grid-cols-3 gap-2 max-w-md mx-auto h-full">
        {/* Call fixed line */}
        <a
          href={`tel:${COMPANY_INFO.phoneCall}`}
          className="flex flex-col items-center justify-center py-1.5 px-1 rounded-md text-stone-700 bg-stone-50 active:bg-stone-200 transition-colors text-center"
        >
          <Phone className="w-4 h-4 text-[#0d3b30] mb-0.5" />
          <span className="text-[11px] font-semibold tracking-tight leading-none text-stone-900">Gọi Hotline</span>
        </a>

        {/* Zalo official contact */}
        <a
          href="https://zalo.me"
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-1.5 px-1 rounded-md text-blue-700 bg-blue-50 active:bg-blue-100 transition-colors text-center"
        >
          <MessageSquare className="w-4 h-4 text-blue-600 mb-0.5" />
          <span className="text-[11px] font-semibold tracking-tight leading-none text-blue-900">Chat Zalo</span>
        </a>

        {/* Request quote modal */}
        <button
          onClick={onOpenQuoteModal}
          className="flex flex-col items-center justify-center py-1.5 px-1 rounded-md text-white bg-[#0d3b30] active:bg-[#07221c] transition-colors text-center cursor-pointer shadow-sm"
        >
          <Calculator className="w-4 h-4 text-amber-300 mb-0.5" />
          <span className="text-[11px] font-semibold tracking-tight leading-none">Xin Báo Giá</span>
        </button>
      </div>
    </aside>
  );
};
