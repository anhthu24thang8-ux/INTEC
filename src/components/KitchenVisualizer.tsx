import React, { useState } from 'react';
import { Sparkles, Check, ArrowRight, Eye, ShieldCheck, Ruler } from 'lucide-react';

interface KitchenVisualizerProps {
  onOpenQuoteModal: (stoneCode: string) => void;
}

interface StoneOption {
  code: string;
  name: string;
  material: string;
  islandColor: string;
  backsplashColor: string;
  veinStyle: 'marble-vein-gold' | 'marble-vein-grey' | 'concrete-grey' | 'black-noir' | 'calacatta-bold';
  thicknessRecommend: string;
  edgeRecommend: string;
  description: string;
}

export const KitchenVisualizer: React.FC<KitchenVisualizerProps> = ({ onOpenQuoteModal }) => {
  const [activeStyle, setActiveStyle] = useState<'modern' | 'neoclassical' | 'minimalist' | 'darkluxury'>('modern');

  const stones: StoneOption[] = [
    {
      code: '5140',
      name: 'Dreamy Carrara',
      material: 'Caesarstone Quartz',
      islandColor: '#f7f6f2',
      backsplashColor: '#f2f1ec',
      veinStyle: 'marble-vein-grey',
      thicknessRecommend: '20mm ghép mòi 40mm',
      edgeRecommend: 'Mòi nước 45° không lộ chỉ',
      description: 'Nền trắng sữa thanh lịch với vân xám mềm dịu, tạo cảm giác thoáng đãng và sáng sủa.'
    },
    {
      code: '5114',
      name: 'Calacatta Maximus',
      material: 'Caesarstone Quartz',
      islandColor: '#fdfdfb',
      backsplashColor: '#f8f8f5',
      veinStyle: 'calacatta-bold',
      thicknessRecommend: '20mm ghép mòi 50mm nguyên khối',
      edgeRecommend: 'Mòi nước 45° thác đổ Waterfall',
      description: 'Vân Calacatta đối xứng hoàng gia viền ánh đồng, điểm nhấn quyền uy cho không gian bếp lớn.'
    },
    {
      code: '5820',
      name: 'Daramu',
      material: 'Caesarstone Quartz',
      islandColor: '#9c9a96',
      backsplashColor: '#8a8884',
      veinStyle: 'concrete-grey',
      thicknessRecommend: '20mm mặt phẳng tinh gọn',
      edgeRecommend: 'Vát thẳng mài bóng cạnh Eased 2mm',
      description: 'Sắc xám bê tông trầm ấm mộc mạc, hoàn hảo khi kết hợp với gỗ sồi hoặc kim loại sẫm màu.'
    },
    {
      code: '5100',
      name: 'Vanilla Noir',
      material: 'Caesarstone Quartz',
      islandColor: '#1c1c1f',
      backsplashColor: '#161618',
      veinStyle: 'black-noir',
      thicknessRecommend: '20mm mài cạnh mòi sắc sảo',
      edgeRecommend: 'Cắt mòi 45° CNC chuẩn Nhật',
      description: 'Đen tuyền quyền quý điểm vân trắng ngà sâu lắng, tạo chiều sâu thị giác ấn tượng.'
    },
    {
      code: 'PC-801',
      name: 'Calacatta Gold Statuario',
      material: 'Đá nung kết Porcelain',
      islandColor: '#ffffff',
      backsplashColor: '#faf8f5',
      veinStyle: 'marble-vein-gold',
      thicknessRecommend: '12mm / 15mm tấm lớn',
      edgeRecommend: 'Ghép mòi 45° mép siêu mảnh 12mm',
      description: 'Tấm nung kết khổ lớn chịu sốc nhiệt tuyệt đối từ nồi chảo nóng 300°C trực tiếp trên mặt bàn.'
    }
  ];

  const [selectedStone, setSelectedStone] = useState<StoneOption>(stones[0]);

  const stylesMeta = {
    modern: {
      name: 'Hiện đại (Modern Luxe)',
      cabinetColor: '#2b231d',
      cabinetLabel: 'Gỗ sồi đen hun khói & Kính mờ',
      lightingTone: 'Ấm 3000K',
      accentColor: '#c5a059',
      bgWall: '#e8e6e1'
    },
    neoclassical: {
      name: 'Tân cổ điển (Neo-Classical)',
      cabinetColor: '#ded8cb',
      cabinetLabel: 'Sơn bệt kem chỉ phào chỉ nổi',
      lightingTone: 'Trung tính 4000K',
      accentColor: '#bfa15f',
      bgWall: '#f0ece3'
    },
    minimalist: {
      name: 'Tối giản (Minimalist Wabi-Sabi)',
      cabinetColor: '#bda98c',
      cabinetLabel: 'Gỗ tự nhiên mộc không tay nắm',
      lightingTone: 'Ấm 2700K',
      accentColor: '#635e58',
      bgWall: '#dedbd4'
    },
    darkluxury: {
      name: 'Sang trọng tối (Dark Elegance)',
      cabinetColor: '#141416',
      cabinetLabel: 'Sơn mờ Graphite chống bám vân tay',
      lightingTone: 'Ray nam châm 3000K',
      accentColor: '#e0a944',
      bgWall: '#242428'
    }
  };

  const curStyle = stylesMeta[activeStyle];

  return (
    <div className="bg-stone-900 text-stone-100 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-2xl border border-stone-800">
      {/* Visualizer Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 pb-6 border-b border-stone-800">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400 uppercase tracking-widest mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            Công Cụ Thử Màu Đá Bếp Tương Tác
          </div>
          <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-white">
            Phối Màu Mặt Bàn Bếp & Đảo Bếp IVH
          </h3>
          <p className="text-xs sm:text-sm text-stone-400 mt-1 max-w-xl">
            Lựa chọn phong cách kiến trúc và đổi mẫu đá thật trong danh mục phân phối độc quyền của IVH để trực quan hóa không gian bếp mơ ước.
          </p>
        </div>

        {/* Style Selector Tabs */}
        <div className="flex flex-wrap gap-1.5 bg-stone-950 p-1.5 rounded-xl border border-stone-800">
          {(Object.keys(stylesMeta) as Array<keyof typeof stylesMeta>).map((key) => (
            <button
              key={key}
              onClick={() => setActiveStyle(key)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                activeStyle === key
                  ? 'bg-[#0d3b30] text-emerald-100 shadow-sm'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              {stylesMeta[key].name}
            </button>
          ))}
        </div>
      </div>

      {/* Main Interactive Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Visual Simulated Stage */}
        <div className="lg:col-span-7 bg-stone-950 rounded-xl p-4 sm:p-6 border border-stone-800 relative overflow-hidden">
          {/* Architectural Simulated Kitchen Canvas */}
          <div 
            className="w-full aspect-[16/10] rounded-lg relative overflow-hidden shadow-inner flex flex-col justify-between p-6 transition-colors duration-500"
            style={{ backgroundColor: curStyle.bgWall }}
          >
            {/* Top Upper Cabinet / Backsplash Area */}
            <div className="w-full h-1/3 flex gap-4">
              {/* Upper Cabinet */}
              <div 
                className="w-2/3 h-full rounded shadow-md border-b-2 border-stone-800/40 p-3 flex items-end justify-between text-[11px] text-white/70 transition-colors duration-500"
                style={{ backgroundColor: curStyle.cabinetColor }}
              >
                <span>Hệ tủ bếp trên: {curStyle.cabinetLabel}</span>
                <span className="text-amber-300">LED {curStyle.lightingTone}</span>
              </div>

              {/* Backsplash in Selected Stone */}
              <div 
                className="w-1/3 h-full rounded border border-black/10 shadow-sm p-3 relative overflow-hidden transition-colors duration-300 flex flex-col justify-end"
                style={{ backgroundColor: selectedStone.backsplashColor }}
              >
                {/* Simulated vein texture overlay */}
                <div className="absolute inset-0 opacity-40 mix-blend-multiply bg-[radial-gradient(#000000_1px,transparent_1px)] [background-size:12px_12px]" />
                <div className="relative z-10 text-[10px] font-semibold text-stone-800 bg-white/80 backdrop-blur-sm px-2 py-0.5 rounded w-fit">
                  Ốp tường {selectedStone.code}
                </div>
              </div>
            </div>

            {/* Central Monolithic Kitchen Island & Countertop */}
            <div className="w-full h-1/2 flex flex-col justify-end">
              {/* Island Countertop Slab */}
              <div 
                className="w-full h-12 rounded-t-lg shadow-xl relative overflow-hidden border-t-2 border-x-2 border-white/40 flex items-center justify-between px-4 transition-colors duration-300"
                style={{ backgroundColor: selectedStone.islandColor }}
              >
                <div className="text-xs font-bold text-stone-900 flex items-center gap-2">
                  <span className="font-mono bg-stone-900 text-white text-[10px] px-1.5 py-0.5 rounded">
                    {selectedStone.code}
                  </span>
                  <span>{selectedStone.name}</span>
                </div>
                <div className="text-[10px] font-medium text-stone-700 bg-white/70 px-2 py-0.5 rounded shadow-xs hidden sm:block">
                  {selectedStone.edgeRecommend}
                </div>
              </div>

              {/* Island Base Cabinet & Waterfall Leg */}
              <div className="w-full h-24 flex">
                <div 
                  className="w-3/4 h-full rounded-bl-lg p-3 text-xs text-white/80 transition-colors duration-500 flex flex-col justify-end"
                  style={{ backgroundColor: curStyle.cabinetColor }}
                >
                  <span className="text-[10px] text-stone-300">Thùng đảo bếp IVH gia cường chuẩn</span>
                </div>
                {/* Waterfall Stone Leg on Right */}
                <div 
                  className="w-1/4 h-full rounded-br-lg border-r-2 border-b-2 border-black/20 shadow-md p-2 flex flex-col justify-end transition-colors duration-300"
                  style={{ backgroundColor: selectedStone.islandColor }}
                >
                  <span className="text-[9px] font-semibold text-stone-900 bg-white/80 px-1 py-0.5 rounded text-center">
                    Thác đổ 45°
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between text-xs text-stone-400">
            <span className="flex items-center gap-1.5">
              <Eye className="w-3.5 h-3.5 text-emerald-400" />
              Mô phỏng phối màu thực tế 2D tương tác
            </span>
            <span className="text-stone-500">Mẫu thật trưng bày tại Showroom Q.7</span>
          </div>
        </div>

        {/* Stone Selector & Technical Spec Sheet */}
        <div className="lg:col-span-5 space-y-4">
          <div className="text-xs uppercase font-bold tracking-wider text-stone-400">
            1. Chọn mẫu đá thử nghiệm:
          </div>

          <div className="space-y-2">
            {stones.map((stone) => {
              const isSelected = selectedStone.code === stone.code;
              return (
                <button
                  key={stone.code}
                  onClick={() => setSelectedStone(stone)}
                  className={`w-full text-left p-3 rounded-xl border transition-all flex items-center justify-between cursor-pointer ${
                    isSelected
                      ? 'border-[#0d3b30] bg-stone-800 shadow-md ring-1 ring-emerald-500/50'
                      : 'border-stone-800 bg-stone-950/70 hover:bg-stone-800/60'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {/* Color Swatch Circle */}
                    <div 
                      className="w-9 h-9 rounded-full border border-stone-600 shadow-inner shrink-0 relative overflow-hidden"
                      style={{ backgroundColor: stone.islandColor }}
                    >
                      {isSelected && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/30 text-white">
                          <Check className="w-4 h-4" />
                        </div>
                      )}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-mono text-xs font-bold text-amber-400">{stone.code}</span>
                        <span className="text-xs font-semibold text-white">{stone.name}</span>
                      </div>
                      <div className="text-[10px] text-stone-400">{stone.material}</div>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-[11px] text-emerald-400 font-medium">Chọn</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Technical Specs for Selected Stone */}
          <div className="p-4 rounded-xl bg-stone-950 border border-stone-800 text-xs space-y-2">
            <div className="text-stone-300 font-semibold flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              Đặc Tính Kỹ Thuật Đề Xuất Cho Bếp:
            </div>
            <p className="text-stone-400 leading-relaxed text-[11px]">
              {selectedStone.description}
            </p>
            <div className="pt-2 border-t border-stone-800 grid grid-cols-2 gap-2 text-[11px]">
              <div>
                <span className="text-stone-500">Độ dày chuẩn:</span>
                <div className="text-white font-medium">{selectedStone.thicknessRecommend}</div>
              </div>
              <div>
                <span className="text-stone-500">Chi tiết cạnh:</span>
                <div className="text-emerald-300 font-medium">{selectedStone.edgeRecommend}</div>
              </div>
            </div>
          </div>

          {/* Action CTA */}
          <button
            onClick={() => onOpenQuoteModal(`${selectedStone.code} (${selectedStone.name}) - Bếp ${curStyle.name}`)}
            className="w-full py-3 px-4 rounded-xl bg-[#0d3b30] hover:bg-[#07221c] text-white font-semibold text-xs sm:text-sm transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Nhận Báo Giá & Mẫu Thực Mã {selectedStone.code}</span>
            <ArrowRight className="w-4 h-4 text-amber-400" />
          </button>
        </div>
      </div>
    </div>
  );
};
