export type LanguageCode = 'EN' | 'VI';

export type BrandLineId = 'quartz' | 'porcelain' | 'lioli';

export type SwatchPattern = 'Marble' | 'Concrete' | 'Solid' | 'Wood' | 'Metal';
export type SwatchTone = 'Warm White' | 'Cool Grey' | 'Charcoal' | 'Bronze & Earth';
export type SwatchRoom = 'Kitchen' | 'Bathroom' | 'Wall' | 'Floor' | 'Outdoor' | 'Commercial';

export interface BrandLineConfig {
  id: BrandLineId;
  shortLabel: string;
  name: string;
  accentColor: string;
  accentBgTint: string;
  tagline: Record<LanguageCode, string>;
  placeholderSummary: Record<LanguageCode, string>;
  heroHeadline: Record<LanguageCode, string>;
  heroSubline: Record<LanguageCode, string>;
  ctaLabel: Record<LanguageCode, string>;
  heroImage: string;
  cardImage: string;
  benefits: {
    iconKey: 'shield' | 'flame' | 'maximize' | 'droplets' | 'sun' | 'layers';
    title: Record<LanguageCode, string>;
    desc: Record<LanguageCode, string>;
  }[];
  bestFor: Record<LanguageCode, string[]>;
  comparison: {
    material: Record<LanguageCode, string>;
    slabSize: string;
    thickness: string;
    finishes: Record<LanguageCode, string>;
    indoorOutdoor: Record<LanguageCode, string>;
    heatResistance: Record<LanguageCode, string>;
    bestApplications: Record<LanguageCode, string>;
  };
  warrantySummary: Record<LanguageCode, string>;
  careSummary: Record<LanguageCode, string>;
}

export interface SurfaceSwatch {
  id: string;
  code: string;
  name: string;
  line: BrandLineId;
  isNew?: boolean;
  finish: string;
  pattern: SwatchPattern;
  tone: SwatchTone;
  applications: SwatchRoom[];
  slabSize: string;
  thickness: string;
  imageSwatch: string;
  imageRoom: string;
  description: Record<LanguageCode, string>;
}

export interface GalleryPhotoItem {
  id: string;
  title: Record<LanguageCode, string>;
  line: BrandLineId;
  room: Exclude<SwatchRoom, 'Outdoor'> | 'Outdoor';
  location: string;
  swatchCode: string;
  aspectClass: string;
  image: string;
}

export interface EditorialArticleItem {
  id: string;
  title: Record<LanguageCode, string>;
  line: BrandLineId | 'all';
  category: Record<LanguageCode, string>;
  readTime: string;
  excerpt: Record<LanguageCode, string>;
  image: string;
}

export const SHOWROOM_CONTACT = {
  brandName: 'CAESARSTONE',
  partnerName: 'INTEC VIETNAM HOLDINGS',
  hotline: '+84 (028) 7307.8988',
  hotlineHref: 'tel:+842873078988',
  email: 'info@intecvietnamholdings.com.vn',
  showroomAddress: '17A Đường số 36, P. Tân Hưng, Quận 7, TP. Hồ Chí Minh',
  factoryAddress: 'Lô 432, Tờ bản đồ 34, Ấp 9, Xã Lương Hòa, Huyện Bến Lức, Tây Ninh',
  hours: 'Mon – Sat · 08:30 – 18:00',
  maxSamplesPerOrder: 4,
};

export const BRAND_LINES: Record<BrandLineId, BrandLineConfig> = {
  quartz: {
    id: 'quartz',
    shortLabel: 'QUARTZ',
    name: 'Caesarstone Quartz',
    accentColor: '#B8A99A',
    accentBgTint: 'rgba(184, 169, 154, 0.14)',
    tagline: {
      EN: 'Engineered mineral surfaces crafted for enduring, everyday culinary architecture.',
      VI: 'Đá thạch anh kỹ thuật chế tác bền bỉ cho không gian bếp và nội thất mỗi ngày.',
    },
    placeholderSummary: {
      EN: '[Placeholder copy] Engineered with natural quartz minerals and proprietary resins for non-porous stain resistance, architectural clarity, and effortless maintenance in residential kitchens and baths.',
      VI: '[Nội dung giữ chỗ] Kết tinh từ khoáng thạch anh tự nhiên kết hợp công nghệ nén chân không chống thấm ố, dễ dàng bảo dưỡng cho mặt bàn bếp và phòng tắm cao cấp.',
    },
    heroHeadline: {
      EN: 'Quiet permanence for everyday living.',
      VI: 'Vẻ đẹp trường tồn cho nhịp sống tinh tế.',
    },
    heroSubline: {
      EN: 'Engineered quartz surfaces defined by luminous depth, tactile restraint, and non-porous resilience.',
      VI: 'Bề mặt thạch anh kỹ thuật với chiều sâu vân đá tinh xảo và khả năng kháng ố tuyệt đối.',
    },
    ctaLabel: {
      EN: 'Explore Quartz',
      VI: 'Khám phá Quartz',
    },
    heroImage: '/src/assets/images/caesarstone_quartz_kitchen_1796980688586.jpg',
    cardImage: '/src/assets/images/hero_luxury_stone_kitchen_1794475091639.jpg',
    benefits: [
      {
        iconKey: 'shield',
        title: { EN: 'Everyday Durability', VI: 'Độ bền sử dụng hằng ngày' },
        desc: { EN: 'Scratch, chip & impact resistant', VI: 'Chống trầy xước và va đập cao' },
      },
      {
        iconKey: 'droplets',
        title: { EN: 'Non-Porous Surface', VI: 'Bề mặt không xốp 100%' },
        desc: { EN: 'Zero sealing required, hygienic', VI: 'Không thấm ố, đạt chuẩn thực phẩm' },
      },
      {
        iconKey: 'layers',
        title: { EN: '45° Mitre Precision', VI: 'Gia công mòi 45° chuẩn xác' },
        desc: { EN: 'Monolithic waterfall islands', VI: 'Đảo bếp nguyên khối giấu mí' },
      },
    ],
    bestFor: {
      EN: ['Kitchen', 'Bathroom', 'Wall'],
      VI: ['Bếp', 'Phòng tắm', 'Ốp vách'],
    },
    comparison: {
      material: {
        EN: 'Engineered Quartz [Placeholder spec]',
        VI: 'Đá thạch anh nhân tạo [Thông số mẫu]',
      },
      slabSize: '3050 × 1440 mm · Jumbo 3340 × 1640 mm [Placeholder]',
      thickness: '15 mm · 20 mm · 30 mm [Placeholder]',
      finishes: {
        EN: 'Polished · Honed · Suede · Natural [Placeholder]',
        VI: 'Bóng · Mờ · Nhám mịn · Tự nhiên [Mẫu]',
      },
      indoorOutdoor: {
        EN: 'Indoor Architectural Applications [Placeholder]',
        VI: 'Chuyên dụng nội thất trong nhà [Mẫu]',
      },
      heatResistance: {
        EN: 'Moderate everyday heat (trivet advised) [Placeholder]',
        VI: 'Chịu nhiệt sinh hoạt (khuyên dùng lót nồi) [Mẫu]',
      },
      bestApplications: {
        EN: 'Kitchen Islands, Benchtops, Vanities, Splashbacks',
        VI: 'Đảo bếp, Mặt bàn bếp, Lavabo, Vách bếp',
      },
    },
    warrantySummary: {
      EN: '[Placeholder] Lifetime / 25-Year Residential Limited Warranty subject to official terms.',
      VI: '[Giữ chỗ] Bảo hành chính hãng lên tới 25 năm cho công trình dân dụng theo điều khoản hãng.',
    },
    careSummary: {
      EN: 'Clean daily with warm water, mild neutral soap, and a soft microfiber cloth. No sealing ever needed.',
      VI: 'Lau chùi hằng ngày bằng khăn microfiber ẩm và dung dịch tẩy rửa trung tính. Không cần phủ chống thấm định kỳ.',
    },
  },

  porcelain: {
    id: 'porcelain',
    shortLabel: 'PORCELAIN',
    name: 'Caesarstone Porcelain',
    accentColor: '#7D8A96',
    accentBgTint: 'rgba(125, 138, 150, 0.14)',
    tagline: {
      EN: 'High-heat, UV-stable sintered surfaces sculpted for seamless indoor and outdoor architecture.',
      VI: 'Bề mặt nung kết chịu nhiệt cao, kháng tia UV cho cả kiến trúc trong nhà và ngoài trời.',
    },
    placeholderSummary: {
      EN: '[Placeholder copy] Fired at extreme kiln temperatures for thermal shock immunity, UV colorfastness, and expressive surface tactility—spanning Sculpted, Luster, Leather, Wood, and Metal finishes.',
      VI: '[Nội dung giữ chỗ] Nung kết nhiệt áp cực đại cho khả năng chịu sốc nhiệt, bền màu tia UV cùng các hiệu ứng bề mặt Sculpted, Luster, Leather, Wood và Metal.',
    },
    heroHeadline: {
      EN: 'Born from fire. Built for indoor & outdoor.',
      VI: 'Tôi luyện từ nhiệt. Bền bỉ trong mọi không gian.',
    },
    heroSubline: {
      EN: 'Thermal-proof, UV-resistant porcelain engineered with sculpted, luster, leather, wood, and metallic depth.',
      VI: 'Chịu nhiệt trực tiếp, kháng tia UV với đa dạng hiệu ứng điêu khắc, ánh kim, da thuộc và vân gỗ.',
    },
    ctaLabel: {
      EN: 'Explore Porcelain',
      VI: 'Khám phá Porcelain',
    },
    heroImage: '/src/assets/images/caesarstone_porcelain_outdoor_1796980688978.jpg',
    cardImage: '/src/assets/images/porcelain_sculpted_swatch_1796980687837.jpg',
    benefits: [
      {
        iconKey: 'flame',
        title: { EN: 'Extreme Heat Immunity', VI: 'Chịu nhiệt trực tiếp' },
        desc: { EN: 'Direct hot cookware & fire-rated', VI: 'Đặt nồi nóng trực tiếp không sốc nhiệt' },
      },
      {
        iconKey: 'sun',
        title: { EN: 'UV & Weather Stable', VI: 'Kháng tia UV & thời tiết' },
        desc: { EN: 'Zero fading outdoors', VI: 'Không ngả màu ngoài trời' },
      },
      {
        iconKey: 'layers',
        title: { EN: 'Tactile Finishes', VI: 'Hiệu ứng bề mặt đa dạng' },
        desc: { EN: 'Sculpted, Luster, Leather, Wood, Metal', VI: 'Sculpted, Luster, Leather, Wood, Metal' },
      },
    ],
    bestFor: {
      EN: ['Kitchen', 'Outdoor', 'Wall', 'Bathroom'],
      VI: ['Bếp', 'Ngoài trời', 'Ốp vách', 'Phòng tắm'],
    },
    comparison: {
      material: {
        EN: 'Sintered Porcelain [Placeholder spec]',
        VI: 'Đá nung kết Porcelain [Thông số mẫu]',
      },
      slabSize: '3200 × 1600 mm [Placeholder]',
      thickness: '12 mm · 20 mm [Placeholder]',
      finishes: {
        EN: 'Sculpted · Luster · Leather · Wood · Metal [Placeholder]',
        VI: 'Sculpted · Luster · Leather · Wood · Metal [Mẫu]',
      },
      indoorOutdoor: {
        EN: 'Indoor & Full Outdoor Exposure [Placeholder]',
        VI: 'Trong nhà & Ngoài trời toàn phần [Mẫu]',
      },
      heatResistance: {
        EN: 'High thermal shock & direct flame resistance [Placeholder]',
        VI: 'Chịu nhiệt độ cao & sốc nhiệt trực tiếp [Mẫu]',
      },
      bestApplications: {
        EN: 'Indoor/Outdoor Kitchens, Fireplaces, Architectural Cladding',
        VI: 'Bếp trong nhà/ngoài trời, Lò sưởi, Ốp vách kiến trúc',
      },
    },
    warrantySummary: {
      EN: '[Placeholder] 15-Year Limited Warranty covering indoor & outdoor residential porcelain installations.',
      VI: '[Giữ chỗ] Bảo hành 15 năm cho bề mặt đá nung kết Porcelain trong nhà và ngoài trời.',
    },
    careSummary: {
      EN: 'Impervious to heat, frost, UV rays, and household acids. Clean effortlessly with water and pH-neutral detergent.',
      VI: 'Không thấm ố, kháng tia UV, chịu nhiệt và hóa chất gia dụng. Vệ sinh dễ dàng với nước sạch.',
    },
  },

  lioli: {
    id: 'lioli',
    shortLabel: 'LIOLI',
    name: 'Lioli',
    accentColor: '#8C6B4F',
    accentBgTint: 'rgba(140, 107, 79, 0.14)',
    tagline: {
      EN: 'Monumental large-format porcelain slabs conceived for architectural walls, floors, facades & bespoke furniture.',
      VI: 'Tấm đá nung kết khổ cực đại dành cho vách thông tầng, sàn nhà, mặt tiền và nội thất chế tác.',
    },
    placeholderSummary: {
      EN: '[Placeholder copy] Architectural-scale porcelain slabs engineered to span full room heights with uninterrupted veining, continuous bookmatching, and ultra-low joint density across commercial lobbies and private residences.',
      VI: '[Nội dung giữ chỗ] Tấm đá khổ cực đại trải dài trọn chiều cao thông tầng với đường vân đối xứng liên tục, tối giản mạch ghép cho sảnh thương mại và biệt thự.',
    },
    heroHeadline: {
      EN: 'Architectural scale without interruption.',
      VI: 'Tỷ lệ kiến trúc liền mạch không giới hạn.',
    },
    heroSubline: {
      EN: 'Monumental large-format porcelain slabs for feature walls, seamless flooring, facades, and sculpted furniture.',
      VI: 'Tấm khổ lớn cho vách tiêu điểm, sàn liền mạch, mặt dựng ngoại thất và đồ nội thất chế tác.',
    },
    ctaLabel: {
      EN: 'Explore Lioli',
      VI: 'Khám phá Lioli',
    },
    heroImage: '/src/assets/images/lioli_large_format_wall_1796980689297.jpg',
    cardImage: '/src/assets/images/commercial_facade_showroom_1796980690539.jpg',
    benefits: [
      {
        iconKey: 'maximize',
        title: { EN: 'Large-Format Slabs', VI: 'Kích thước khổ cực đại' },
        desc: { EN: 'Full-height uninterrupted surfaces', VI: 'Ốp trọn chiều cao trần không vết cắt' },
      },
      {
        iconKey: 'layers',
        title: { EN: 'Bookmatched Continuity', VI: 'Ghép vân đối xứng liên hoàn' },
        desc: { EN: 'Mirrored vein compositions A-B', VI: 'Vân đối xứng A-B liền mạch nghệ thuật' },
      },
      {
        iconKey: 'shield',
        title: { EN: 'Facade & Furniture Grade', VI: 'Chuẩn mặt dựng & nội thất' },
        desc: { EN: 'Lightweight high-flexural panels', VI: 'Độ bền uốn cao cho mặt tiền & bàn tủ' },
      },
    ],
    bestFor: {
      EN: ['Wall', 'Floor', 'Outdoor', 'Commercial'],
      VI: ['Ốp vách', 'Sàn nhà', 'Mặt tiền', 'Thương mại'],
    },
    comparison: {
      material: {
        EN: 'Large-Format Porcelain Slab [Placeholder spec]',
        VI: 'Porcelain khổ cực đại [Thông số mẫu]',
      },
      slabSize: '3200 × 1600 mm · 2400 × 1200 mm [Placeholder]',
      thickness: '6 mm · 9 mm · 12 mm · 15 mm [Placeholder]',
      finishes: {
        EN: 'Bookmatched Silk · High Gloss · Matte Architectural [Placeholder]',
        VI: 'Silk Bookmatched · Siêu bóng · Mờ kiến trúc [Mẫu]',
      },
      indoorOutdoor: {
        EN: 'Interior Walls/Floors & Exterior Facades [Placeholder]',
        VI: 'Vách/Sàn nội thất & Mặt dựng ngoại thất [Mẫu]',
      },
      heatResistance: {
        EN: 'Non-combustible & frost/thermal resistant [Placeholder]',
        VI: 'Không bắt lửa, kháng sương giá và nhiệt cao [Mẫu]',
      },
      bestApplications: {
        EN: 'Feature Walls, Lobbies, Flooring, Building Facades, Furniture',
        VI: 'Vách thông tầng, Tiền sảnh, Sàn, Mặt tiền, Đồ nội thất',
      },
    },
    warrantySummary: {
      EN: '[Placeholder] Commercial & Residential Surface Integrity Warranty available upon project specification.',
      VI: '[Giữ chỗ] Bảo hành kỹ thuật cho dự án thương mại và nhà ở theo hồ sơ nghiệm thu.',
    },
    careSummary: {
      EN: 'Minimal grout lines mean low maintenance across high-traffic lobbies, floors, and exterior cladding.',
      VI: 'Ít đường ron tối đa giúp dễ vệ sinh trên diện tích lớn như sàn sảnh, vách và mặt đứng.',
    },
  },
};

export const SURFACE_SWATCHES: SurfaceSwatch[] = [
  {
    id: 'qz-5140',
    code: '5140',
    name: 'Dreamy Carrara',
    line: 'quartz',
    isNew: true,
    finish: 'Honed',
    pattern: 'Marble',
    tone: 'Warm White',
    applications: ['Kitchen', 'Bathroom', 'Wall'],
    slabSize: '3340 × 1640 mm',
    thickness: '20 mm / 30 mm',
    imageSwatch: '/src/assets/images/product_quartz_calacatta_1794475092279.jpg',
    imageRoom: '/src/assets/images/caesarstone_quartz_kitchen_1796980688586.jpg',
    description: {
      EN: 'Silky white mineral canvas traced with delicate blue-grey feather veining for calm kitchens.',
      VI: 'Nền trắng ngọc ngà điểm xuyết những dải vân khói mềm mại thanh lịch.',
    },
  },
  {
    id: 'qz-5114',
    code: '5114',
    name: 'Calacatta Maximus',
    line: 'quartz',
    isNew: false,
    finish: 'Natural',
    pattern: 'Marble',
    tone: 'Warm White',
    applications: ['Kitchen', 'Wall', 'Commercial'],
    slabSize: '3340 × 1640 mm',
    thickness: '20 mm',
    imageSwatch: '/src/assets/images/porcelain_sculpted_swatch_1796980687837.jpg',
    imageRoom: '/src/assets/images/hero_luxury_stone_kitchen_1794475091639.jpg',
    description: {
      EN: 'Broad, sculptural grey veins accented with subtle copper-gold undertones across a pure white base.',
      VI: 'Đường vân bản rộng viền đồng tinh tế trên nền thạch anh trắng thuần khiết.',
    },
  },
  {
    id: 'qz-4011',
    code: '4011',
    name: 'Cloudburst Concrete',
    line: 'quartz',
    isNew: true,
    finish: 'Rough',
    pattern: 'Concrete',
    tone: 'Cool Grey',
    applications: ['Kitchen', 'Bathroom', 'Commercial'],
    slabSize: '3050 × 1440 mm',
    thickness: '20 mm',
    imageSwatch: '/src/assets/images/porcelain_sculpted_swatch_1796980687837.jpg',
    imageRoom: '/src/assets/images/caesarstone_quartz_kitchen_1796980688586.jpg',
    description: {
      EN: 'Soft white cloud-like tonal movement with a low-sheen tactile concrete finish.',
      VI: 'Sắc trắng sương mờ mang hơi thở bê tông kiến trúc đương đại.',
    },
  },
  {
    id: 'qz-5100',
    code: '5100',
    name: 'Vanilla Noir',
    line: 'quartz',
    isNew: false,
    finish: 'Polished',
    pattern: 'Marble',
    tone: 'Charcoal',
    applications: ['Kitchen', 'Bathroom', 'Wall'],
    slabSize: '3050 × 1440 mm',
    thickness: '20 mm',
    imageSwatch: '/src/assets/images/stone_factory_cnc_craft_1794475091629.jpg',
    imageRoom: '/src/assets/images/luxury_bathroom_vanity_1796980689034.jpg',
    description: {
      EN: 'Velvety ebony base traversed by crisp cream veining for sculptural islands and bar counters.',
      VI: 'Nền đen sâu thẳm đan xen sợi vân kem tương phản sắc nét.',
    },
  },
  {
    id: 'pc-508',
    code: '508',
    name: 'Isobellia Sculpted',
    line: 'porcelain',
    isNew: true,
    finish: 'Sculpted',
    pattern: 'Marble',
    tone: 'Warm White',
    applications: ['Kitchen', 'Outdoor', 'Wall', 'Bathroom'],
    slabSize: '3200 × 1600 mm',
    thickness: '12 mm',
    imageSwatch: '/src/assets/images/porcelain_sculpted_swatch_1796980687837.jpg',
    imageRoom: '/src/assets/images/luxury_bathroom_vanity_1796980689034.jpg',
    description: {
      EN: 'Sculpted relief texture with delicate warm limestone veining built for indoor-outdoor continuity.',
      VI: 'Bề mặt điêu khắc nổi nhẹ nhàng cho cả phòng tắm lẫn bếp ngoài trời.',
    },
  },
  {
    id: 'pc-412',
    code: '412',
    name: 'Archetta Leather',
    line: 'porcelain',
    isNew: true,
    finish: 'Leather',
    pattern: 'Concrete',
    tone: 'Cool Grey',
    applications: ['Kitchen', 'Outdoor', 'Floor'],
    slabSize: '3200 × 1600 mm',
    thickness: '12 mm / 20 mm',
    imageSwatch: '/src/assets/images/caesarstone_porcelain_outdoor_1796980688978.jpg',
    imageRoom: '/src/assets/images/caesarstone_porcelain_outdoor_1796980688978.jpg',
    description: {
      EN: 'Cool slate-blue mineral surface with a velvety leather finish engineered for thermal shock immunity.',
      VI: 'Sắc xám xanh lạnh bề mặt da thuộc mờ mịn, kháng tia UV toàn phần.',
    },
  },
  {
    id: 'pc-542',
    code: '542',
    name: 'Marenna Luster',
    line: 'porcelain',
    isNew: false,
    finish: 'Luster',
    pattern: 'Metal',
    tone: 'Charcoal',
    applications: ['Kitchen', 'Wall', 'Commercial'],
    slabSize: '3200 × 1600 mm',
    thickness: '12 mm',
    imageSwatch: '/src/assets/images/porcelain_sculpted_swatch_1796980687837.jpg',
    imageRoom: '/src/assets/images/caesarstone_porcelain_outdoor_1796980688978.jpg',
    description: {
      EN: 'Subtle metallic sheen over dark anodized iron tones, catching architectural daylight.',
      VI: 'Ánh kim tinh tế trên nền tối hiện đại, bắt sáng kiến trúc đầy chiều sâu.',
    },
  },
  {
    id: 'pc-320',
    code: '320',
    name: 'Timberland Teak',
    line: 'porcelain',
    isNew: false,
    finish: 'Wood',
    pattern: 'Wood',
    tone: 'Bronze & Earth',
    applications: ['Outdoor', 'Wall', 'Floor'],
    slabSize: '3200 × 1600 mm',
    thickness: '12 mm',
    imageSwatch: '/src/assets/images/lioli_large_format_wall_1796980689297.jpg',
    imageRoom: '/src/assets/images/caesarstone_porcelain_outdoor_1796980688978.jpg',
    description: {
      EN: 'Architectural wood-grain porcelain impervious to moisture, sunlight, and high ambient heat.',
      VI: 'Vân gỗ kiến trúc trên cốt đá nung kết chống ẩm và tia UV vĩnh viễn.',
    },
  },
  {
    id: 'li-801',
    code: 'L-801',
    name: 'Travertino Bronzo',
    line: 'lioli',
    isNew: true,
    finish: 'Silk Matte',
    pattern: 'Marble',
    tone: 'Bronze & Earth',
    applications: ['Wall', 'Floor', 'Outdoor', 'Commercial'],
    slabSize: '3200 × 1600 mm',
    thickness: '9 mm / 15 mm',
    imageSwatch: '/src/assets/images/lioli_large_format_wall_1796980689297.jpg',
    imageRoom: '/src/assets/images/lioli_large_format_wall_1796980689297.jpg',
    description: {
      EN: 'Monumental vein-cut travertine pattern in warm bronze tones for bookmatched lobby walls.',
      VI: 'Vân travertine tông đồng ấm áp dành cho vách thông tầng Bookmatched.',
    },
  },
  {
    id: 'li-910',
    code: 'L-910',
    name: 'Statuario Architectural',
    line: 'lioli',
    isNew: true,
    finish: 'High Gloss',
    pattern: 'Marble',
    tone: 'Warm White',
    applications: ['Wall', 'Floor', 'Bathroom', 'Commercial'],
    slabSize: '3200 × 1600 mm',
    thickness: '12 mm / 15 mm',
    imageSwatch: '/src/assets/images/luxury_bathroom_vanity_1796980689034.jpg',
    imageRoom: '/src/assets/images/commercial_facade_showroom_1796980690539.jpg',
    description: {
      EN: 'Ultra-large format Statuario slab reducing joint lines across floors and gallery walls.',
      VI: 'Tấm khổ cực đại giảm tối đa mạch ghép trên sàn và vách phòng tắm lớn.',
    },
  },
  {
    id: 'li-725',
    code: 'L-725',
    name: 'Pietra Umber Solid',
    line: 'lioli',
    isNew: false,
    finish: 'Matte',
    pattern: 'Solid',
    tone: 'Bronze & Earth',
    applications: ['Wall', 'Floor', 'Outdoor', 'Commercial'],
    slabSize: '2400 × 1200 mm',
    thickness: '6 mm / 9 mm',
    imageSwatch: '/src/assets/images/commercial_facade_showroom_1796980690539.jpg',
    imageRoom: '/src/assets/images/lioli_large_format_wall_1796980689297.jpg',
    description: {
      EN: 'Monolithic earthy umber porcelain crafted for building facades and bespoke furniture.',
      VI: 'Tông nâu đất nguyên khối chuyên dụng cho mặt dựng và nội thất tủ kệ.',
    },
  },
  {
    id: 'li-604',
    code: 'L-604',
    name: 'Corten Architectural',
    line: 'lioli',
    isNew: false,
    finish: 'Textured Matte',
    pattern: 'Metal',
    tone: 'Bronze & Earth',
    applications: ['Wall', 'Outdoor', 'Commercial'],
    slabSize: '3200 × 1600 mm',
    thickness: '9 mm / 12 mm',
    imageSwatch: '/src/assets/images/porcelain_sculpted_swatch_1796980687837.jpg',
    imageRoom: '/src/assets/images/commercial_facade_showroom_1796980690539.jpg',
    description: {
      EN: 'Weathered bronze-oxide metal texture engineered for architectural cladding and reception desks.',
      VI: 'Hiệu ứng đồng oxy hóa kiến trúc cho mặt tiền và quầy lễ tân.',
    },
  },
];

export const GALLERY_PROJECTS: GalleryPhotoItem[] = [
  {
    id: 'gal-1',
    title: {
      EN: 'Monolithic Waterfall Island Residence',
      VI: 'Đảo bếp nguyên khối biệt thự',
    },
    line: 'quartz',
    room: 'Kitchen',
    location: 'Thảo Điền, TP.HCM',
    swatchCode: '5140 Dreamy Carrara',
    aspectClass: 'aspect-[4/3]',
    image: '/src/assets/images/caesarstone_quartz_kitchen_1796980688586.jpg',
  },
  {
    id: 'gal-2',
    title: {
      EN: 'Double-Height Travertine Lobby',
      VI: 'Sảnh thông tầng vách đá Bookmatched',
    },
    line: 'lioli',
    room: 'Wall',
    location: 'Thủ Thiêm, TP.HCM',
    swatchCode: 'L-801 Travertino Bronzo',
    aspectClass: 'aspect-[3/4]',
    image: '/src/assets/images/lioli_large_format_wall_1796980689297.jpg',
  },
  {
    id: 'gal-3',
    title: {
      EN: 'Indoor-Outdoor Poolside Terrace Kitchen',
      VI: 'Bếp kết nối sân vườn hồ bơi',
    },
    line: 'porcelain',
    room: 'Kitchen',
    location: 'Cam Ranh Peninsula',
    swatchCode: '412 Archetta Leather',
    aspectClass: 'aspect-[16/10]',
    image: '/src/assets/images/caesarstone_porcelain_outdoor_1796980688978.jpg',
  },
  {
    id: 'gal-4',
    title: {
      EN: 'Minimalist Spa Integrated Vanity',
      VI: 'Phòng tắm tối giản chậu đúc liền',
    },
    line: 'porcelain',
    room: 'Bathroom',
    location: 'Phú Mỹ Hưng, Q.7',
    swatchCode: '508 Isobellia Sculpted',
    aspectClass: 'aspect-[4/5]',
    image: '/src/assets/images/luxury_bathroom_vanity_1796980689034.jpg',
  },
  {
    id: 'gal-5',
    title: {
      EN: 'Architectural Slab Gallery Showroom',
      VI: 'Showroom trưng bày slab khổ lớn',
    },
    line: 'lioli',
    room: 'Commercial',
    location: 'District 7, HCMC',
    swatchCode: 'L-910 Statuario Architectural',
    aspectClass: 'aspect-[4/3]',
    image: '/src/assets/images/commercial_facade_showroom_1796980690539.jpg',
  },
  {
    id: 'gal-6',
    title: {
      EN: 'Seamless Penthouse Floor & Hearth',
      VI: 'Sàn và vách lò sưởi căn hộ Penthouse',
    },
    line: 'lioli',
    room: 'Floor',
    location: 'Quận 1, TP.HCM',
    swatchCode: 'L-725 Pietra Umber',
    aspectClass: 'aspect-[4/3]',
    image: '/src/assets/images/project_penthouse_wall_1794475093100.jpg',
  },
];

export const SEARCH_ARTICLES: EditorialArticleItem[] = [
  {
    id: 'art-quartz-vs-porcelain',
    title: {
      EN: 'Selecting Between Caesarstone Quartz & Porcelain for Culinary Spaces',
      VI: 'Phân biệt chọn Caesarstone Quartz và Porcelain cho không gian bếp',
    },
    line: 'quartz',
    category: { EN: 'Specification Guide', VI: 'Cẩm nang chọn vật liệu' },
    readTime: '4 min read',
    excerpt: {
      EN: 'Comparing thermal resilience, indoor-outdoor versatility, and tactile edge profiles across both collections.',
      VI: 'So sánh khả năng chịu nhiệt, ứng dụng trong/ngoài trời và quy cách gia công cạnh.',
    },
    image: '/src/assets/images/caesarstone_quartz_kitchen_1796980688586.jpg',
  },
  {
    id: 'art-porcelain-finishes',
    title: {
      EN: 'Tactile Metallurgy & Sculpted Stone: Exploring Porcelain Finishes',
      VI: 'Khám phá 5 bề mặt Sculpted, Luster, Leather, Wood & Metal của Porcelain',
    },
    line: 'porcelain',
    category: { EN: 'Material Craft', VI: 'Nghệ thuật bề mặt' },
    readTime: '5 min read',
    excerpt: {
      EN: 'How kiln-fired surface reliefs transform outdoor kitchens and bathroom wet zones.',
      VI: 'Cách bề mặt nung kết tạo chiều sâu xúc giác cho bếp ngoài trời và phòng tắm.',
    },
    image: '/src/assets/images/porcelain_sculpted_swatch_1796980687837.jpg',
  },
  {
    id: 'art-lioli-large-format',
    title: {
      EN: 'Designing Monumental Commercial Lobbies with Lioli Large-Format Slabs',
      VI: 'Thiết kế sảnh thương mại thông tầng với tấm khổ cực đại Lioli',
    },
    line: 'lioli',
    category: { EN: 'Architecture', VI: 'Kiến trúc thương mại' },
    readTime: '6 min read',
    excerpt: {
      EN: 'Reducing joint lines and achieving continuous bookmatched stone veins at full ceiling height.',
      VI: 'Giảm tối đa mạch ghép và tạo bức tranh vân đối xứng toàn chiều cao trần.',
    },
    image: '/src/assets/images/lioli_large_format_wall_1796980689297.jpg',
  },
];
