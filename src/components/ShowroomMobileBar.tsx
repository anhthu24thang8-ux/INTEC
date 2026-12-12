import React from 'react';
import { ShoppingBag, Grid, SlidersHorizontal, MapPin } from 'lucide-react';
import { LanguageCode } from '../data/showroomData';
import { ShowroomRoute } from './ShowroomHeader';

interface ShowroomMobileBarProps {
  language: LanguageCode;
  sampleCount: number;
  compareCount: number;
  onOpenSampleCart: () => void;
  onNavigate: (route: ShowroomRoute, param?: string) => void;
  onOpenCompare: () => void;
  onOpenShowroom: () => void;
}

export const ShowroomMobileBar: React.FC<ShowroomMobileBarProps> = ({
  language,
  sampleCount,
  compareCount,
  onOpenSampleCart,
  onNavigate,
  onOpenCompare,
  onOpenShowroom,
}) => {
  return (
    <nav
      aria-label="Mobile quick actions"
      className="fixed bottom-0 left-0 right-0 z-30 lg:hidden bg-[#FAF8F5] border-t border-[#DED8CE] h-14 grid grid-cols-4 divide-x divide-[#EAE5DD]"
    >
      <button
        type="button"
        onClick={onOpenSampleCart}
        className="flex flex-col items-center justify-center gap-0.5 text-[10px] uppercase tracking-[0.1em] text-[#1E1E1E] cursor-pointer"
      >
        <ShoppingBag className="w-4 h-4 stroke-[1.5]" />
        <span>
          {language === 'EN' ? 'Samples' : 'Mẫu'} ({sampleCount})
        </span>
      </button>

      <button
        type="button"
        onClick={() => onNavigate('catalogue', 'all')}
        className="flex flex-col items-center justify-center gap-0.5 text-[10px] uppercase tracking-[0.1em] text-[#1E1E1E] cursor-pointer"
      >
        <Grid className="w-4 h-4 stroke-[1.5]" />
        <span>{language === 'EN' ? 'Catalogue' : 'Bảng màu'}</span>
      </button>

      <button
        type="button"
        onClick={onOpenCompare}
        className="flex flex-col items-center justify-center gap-0.5 text-[10px] uppercase tracking-[0.1em] text-[#1E1E1E] cursor-pointer"
      >
        <SlidersHorizontal className="w-4 h-4 stroke-[1.5]" />
        <span>
          {language === 'EN' ? 'Compare' : 'So sánh'} ({compareCount})
        </span>
      </button>

      <button
        type="button"
        onClick={onOpenShowroom}
        className="flex flex-col items-center justify-center gap-0.5 text-[10px] uppercase tracking-[0.1em] bg-[#1E1E1E] text-[#FAF8F5] cursor-pointer"
      >
        <MapPin className="w-4 h-4 stroke-[1.5]" />
        <span>{language === 'EN' ? 'Showroom' : 'Showroom'}</span>
      </button>
    </nav>
  );
};
