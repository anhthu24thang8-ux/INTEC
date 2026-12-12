import React, { useState } from 'react';

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
  aspectRatio?: string;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({
  beforeImage,
  afterImage,
  beforeLabel = 'Trước Cải Tạo',
  afterLabel = 'Sau Hoàn Thiện (IVH)',
  aspectRatio = 'aspect-[16/9]'
}) => {
  const [sliderPosition, setSliderPosition] = useState(50);

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPosition(Number(e.target.value));
  };

  return (
    <div className={`relative w-full ${aspectRatio} rounded-xl overflow-hidden select-none border border-stone-300 shadow-md`}>
      {/* After image (Base layer) */}
      <img
        src={afterImage}
        alt={afterLabel}
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute top-4 right-4 bg-emerald-950/80 backdrop-blur-md text-emerald-300 text-xs font-semibold px-3 py-1 rounded-full border border-emerald-800">
        {afterLabel}
      </div>

      {/* Before image (Clipped layer) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ width: `${sliderPosition}%` }}
      >
        <img
          src={beforeImage}
          alt={beforeLabel}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover max-w-none filter brightness-90"
          style={{ width: '100%', minWidth: '100%' }}
        />
        <div className="absolute top-4 left-4 bg-black/70 backdrop-blur-md text-stone-200 text-xs font-semibold px-3 py-1 rounded-full border border-stone-700">
          {beforeLabel}
        </div>
      </div>

      {/* Divider line */}
      <div
        className="absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_10px_rgba(0,0,0,0.5)] z-20 pointer-events-none"
        style={{ left: `${sliderPosition}%` }}
      >
        {/* Handle knob */}
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-white border-2 border-[#0d3b30] shadow-xl flex items-center justify-center text-[#0d3b30] text-xs font-bold">
          ⇄
        </div>
      </div>

      {/* Native range input overlay for keyboard & touch accessibility */}
      <input
        type="range"
        min="0"
        max="100"
        value={sliderPosition}
        onChange={handleSliderChange}
        aria-label="Kéo thanh trượt để so sánh trước và sau hoàn thiện"
        className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
      />
    </div>
  );
};
