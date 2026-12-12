import { MaterialCategory, ProductItem } from '../types';
import { PRODUCTS, COMPANY_INFO } from './catalogData';

export type MaterialLineKey = 'quartz' | 'porcelain' | 'lioli' | 'slate-lite' | 'egger';

export interface MaterialLineMeta {
  key: MaterialLineKey;
  category: MaterialCategory;
  shortName: string;
  displayName: string;
  partnerPlaceholder: string;
  accentColor: string;
  intro: string;
  overviewConfirmationNote: string;
  heroHeadline: string;
  heroImage: string;
  cardImage: string;
  benefits: { icon: 'shield' | 'flame' | 'maximize' | 'feather' | 'leaf'; title: string; detail: string }[];
  applications: string[];
  comparison: {
    material: string;
    slabSize: string;
    thickness: string;
    finish: string;
    indoorOutdoor: string;
    heatResistance: string;
    suitableApps: string;
    warranty: string;
  };
  careGuide: string[];
  catalogTitle: string;
}

export const IVH_SETTINGS = {
  companyName: COMPANY_INFO.name,
  shortLogo: 'IVH',
  subLogo: 'INTEC VIETNAM HOLDINGS',
  foundedYear: '2022',
  hotline: '+84 (028) 7307.8988',
  hotlineHref: 'tel:+842873078988',
  zaloHref: 'https://zalo.me/02873078988',
  email: 'info@intecvietnamholdings.com.vn',
  officeAddress: '17A Đường số 36, P. Tân Hưng, TP. Hồ Chí Minh',
  factoryAddress: 'Thửa đất 432, Tờ bản đồ 34, Ấp 9, xã Lương Hòa, Tây Ninh',
  defaultSampleLimit: 4,
  socialLinks: [
    { name: 'Facebook', url: '#facebook-can-xac-nhan', note: '[Cần xác nhận đường dẫn]' },
    { name: 'Zalo Official', url: 'https://zalo.me/02873078988', note: '[Cần xác nhận OA chính thức]' },
    { name: 'YouTube', url: '#youtube-can-xac-nhan', note: '[Cần xác nhận đường dẫn]' },
    { name: 'Instagram', url: '#instagram-can-xac-nhan', note: '[Cần xác nhận đường dẫn]' },
  ],
};

export const FIVE_MATERIAL_LINES: MaterialLineMeta[] = [
  {
    key: 'quartz',
    category: 'Caesarstone Quartz',
    shortName: 'Quartz',
    displayName: 'Quartz Caesarstone',
    partnerPlaceholder: 'CAESARSTONE [Chờ logo chính thức từ hãng]',
    accentColor: '#B8A99A',
    intro: 'Đá thạch anh nhân tạo cao cấp do IVH phân phối độc quyền tại Việt Nam, cân bằng vẻ đẹp vân đá và độ bền cho không gian bếp.',
    overviewConfirmationNote: 'Mô tả kỹ thuật chi tiết và quan hệ bộ sưu tập chi tiết [Cần xác nhận từ Intec].',
    heroHeadline: 'Quartz Caesarstone — Đá Thạch Anh Phân Phối Độc Quyền Bởi IVH',
    heroImage: '/src/assets/images/caesarstone_quartz_kitchen_1796980688586.jpg',
    cardImage: '/src/assets/images/hero_luxury_stone_kitchen_1794475091639.jpg',
    benefits: [
      { icon: 'shield', title: 'Bề mặt không xốp', detail: 'Hạn chế thấm ố nước sốt, cà phê' },
      { icon: 'leaf', title: 'Đồng nhất thẩm mỹ', detail: 'Vân đá thiết kế tinh xảo xuyên khối' },
      { icon: 'maximize', title: 'Gia công mòi 45°', detail: 'Cắt CNC tại Tây Ninh giấu mí nối' },
    ],
    applications: ['Bếp', 'Phòng tắm', 'Ốp vách'],
    comparison: {
      material: 'Đá thạch anh nhân tạo [Cần xác nhận tỷ lệ]',
      slabSize: '[Cần xác nhận kích thước theo từng mã]',
      thickness: '[Cần xác nhận: tham khảo 20mm / 30mm]',
      finish: '[Cần xác nhận: Polished / Honed / Suede]',
      indoorOutdoor: 'Chuyên dụng nội thất [Cần xác nhận mã Outdoor]',
      heatResistance: '[Cần xác nhận mức nhiệt & quy định lót nồi]',
      suitableApps: 'Bếp, Lavabo, Vách trang trí, Đảo bếp',
      warranty: '[Cần xác nhận chính sách bảo hành chính thức]',
    },
    careGuide: [
      'Lau sạch hằng ngày bằng khăn mềm ẩm và dung dịch tẩy rửa trung tính.',
      'Tránh đặt trực tiếp đáy nồi quá nóng lên bề mặt, nên sử dụng miếng lót cách nhiệt.',
      'Không sử dụng chất tẩy chứa axit mạnh, kiềm đậm đặc hoặc bàn chải kim loại cứng.',
    ],
    catalogTitle: 'Catalog Quartz Caesarstone [Cần xác nhận bản PDF chính thức]',
  },
  {
    key: 'porcelain',
    category: 'Đá nung kết Porcelain',
    shortName: 'Porcelain',
    displayName: 'Đá Nung Kết Porcelain',
    partnerPlaceholder: 'PORCELAIN [Chờ xác nhận thương hiệu & logo]',
    accentColor: '#7D8A96',
    intro: 'Bề mặt nung kết nhiệt độ cao, kháng tia UV và chịu nhiệt tốt cho cả bếp trong nhà lẫn khu vực ngoài trời.',
    overviewConfirmationNote: 'Thông số xuất xứ và thương hiệu nung kết cụ thể [Cần xác nhận từ Intec].',
    heroHeadline: 'Đá Nung Kết Porcelain — Chịu Nhiệt & Bền Bỉ Trong Nhà – Ngoài Trời',
    heroImage: '/src/assets/images/caesarstone_porcelain_outdoor_1796980688978.jpg',
    cardImage: '/src/assets/images/porcelain_sculpted_swatch_1796980687837.jpg',
    benefits: [
      { icon: 'flame', title: 'Chịu nhiệt trực tiếp', detail: 'Ổn định trước nguồn nhiệt cao trong bếp' },
      { icon: 'shield', title: 'Kháng tia UV', detail: 'Giữ màu bền lâu khi dùng ngoài trời' },
      { icon: 'maximize', title: 'Ứng dụng đa vùng', detail: 'Mặt bếp, mặt dựng, sàn & vách ẩm' },
    ],
    applications: ['Bếp', 'Ngoài trời', 'Ốp vách', 'Sàn'],
    comparison: {
      material: 'Đá nung kết Porcelain [Cần xác nhận]',
      slabSize: '[Cần xác nhận kích thước tấm thực tế]',
      thickness: '[Cần xác nhận: tham khảo 12mm / 15mm / 20mm]',
      finish: '[Cần xác nhận bề mặt bóng / mờ / sần]',
      indoorOutdoor: 'Trong nhà & Ngoài trời [Cần xác nhận]',
      heatResistance: '[Cần xác nhận ngưỡng chịu sốc nhiệt]',
      suitableApps: 'Bếp trong nhà, BBQ ngoài trời, Mặt tiền, Sàn',
      warranty: '[Cần xác nhận chính sách bảo hành]',
    },
    careGuide: [
      'Làm sạch bằng nước ấm hoặc dung dịch lau bề mặt gốm sứ trung tính.',
      'Có thể xử lý nhanh vết dầu mỡ nhà bếp bằng dung dịch tẩy rửa nhẹ không gây ăn mòn.',
      'Chú ý bảo vệ cạnh mép 12mm khỏi va đập cục bộ bằng vật sắc nặng.',
    ],
    catalogTitle: 'Catalog Đá Nung Kết Porcelain [Cần xác nhận bản PDF chính thức]',
  },
  {
    key: 'lioli',
    category: 'Lioli',
    shortName: 'Lioli',
    displayName: 'Lioli',
    partnerPlaceholder: 'LIOLI [Chờ logo chính thức từ hãng]',
    accentColor: '#8C6B4F',
    intro: 'Tấm đá nung kết khổ cực đại thiết kế cho sảnh thông tầng, vách bookmatched, sàn nhà và mặt tiền kiến trúc.',
    overviewConfirmationNote: 'Quan hệ thương hiệu giữa Lioli và các dòng Porcelain khác [Cần xác nhận từ Intec].',
    heroHeadline: 'Lioli — Tấm Khổ Cực Đại Cho Không Gian Kiến Trúc Liền Mạch',
    heroImage: '/src/assets/images/lioli_large_format_wall_1796980689297.jpg',
    cardImage: '/src/assets/images/commercial_facade_showroom_1796980690539.jpg',
    benefits: [
      { icon: 'maximize', title: 'Khổ tấm cực đại', detail: 'Giảm tối đa đường ron cắt ghép' },
      { icon: 'shield', title: 'Vân Bookmatched', detail: 'Ghép vân đối xứng liên tục cho vách lớn' },
      { icon: 'flame', title: 'Chuẩn thương mại', detail: 'Phù hợp khách sạn, resort, văn phòng' },
    ],
    applications: ['Ốp vách', 'Sàn', 'Ngoài trời', 'Bếp'],
    comparison: {
      material: 'Đá nung kết khổ lớn Lioli [Cần xác nhận]',
      slabSize: '[Cần xác nhận quy cách tấm nhập khẩu]',
      thickness: '[Cần xác nhận: tham khảo 6mm / 9mm / 12mm / 15mm]',
      finish: '[Cần xác nhận]',
      indoorOutdoor: '[Cần xác nhận phạm vi ngoài trời]',
      heatResistance: '[Cần xác nhận]',
      suitableApps: 'Vách thông tầng, Sảnh lớn, Sàn, Nội thất',
      warranty: '[Cần xác nhận chính sách bảo hành]',
    },
    careGuide: [
      'Vệ sinh diện tích lớn bằng cây lau sàn microfiber với nước sạch hoặc dung dịch trung tính.',
      'Không sử dụng sáp phủ bóng chứa dầu gây trơn trượt hoặc đục bề mặt.',
      'Kiểm tra định kỳ khe giãn nở khi lắp đặt tại khu vực mặt tiền hoặc sảnh lớn.',
    ],
    catalogTitle: 'Catalog Lioli [Cần xác nhận bản PDF chính thức]',
  },
  {
    key: 'slate-lite',
    category: 'Slate Lite',
    shortName: 'Slate Lite',
    displayName: 'Slate Lite',
    partnerPlaceholder: 'SLATE LITE [Chờ logo chính thức từ hãng]',
    accentColor: '#5E6266',
    intro: 'Tấm đá phiến tự nhiên bóc tách siêu mỏng nhẹ công nghệ Đức, uốn cong linh hoạt cho vách cong, cột tròn và mặt dựng.',
    overviewConfirmationNote: 'Thông số lớp phủ ngoài trời & giới hạn uốn cong từng mã [Cần xác nhận từ Intec].',
    heroHeadline: 'Slate Lite — Đá Phiến Tự Nhiên Siêu Mỏng Linh Hoạt',
    heroImage: '/src/assets/images/project_penthouse_wall_1794475093100.jpg',
    cardImage: '/src/assets/images/stone_factory_cnc_craft_1794475091629.jpg',
    benefits: [
      { icon: 'feather', title: 'Siêu mỏng & nhẹ', detail: 'Giảm tải trọng kết cấu khi ốp cao' },
      { icon: 'maximize', title: 'Uốn cong linh hoạt', detail: 'Ôm sát bề mặt trụ tròn và vách cong' },
      { icon: 'shield', title: 'Vân đá tự nhiên', detail: 'Mỗi tấm mang thớ đá tự nhiên độc bản' },
    ],
    applications: ['Ốp vách', 'Ngoài trời'],
    comparison: {
      material: 'Đá phiến tự nhiên gia cường [Cần xác nhận]',
      slabSize: '[Cần xác nhận quy cách chuẩn]',
      thickness: '[Cần xác nhận: tham khảo ~1.5 - 2mm]',
      finish: 'Vân đá phiến tự nhiên (Riven) [Cần xác nhận]',
      indoorOutdoor: 'Ốp vách nội & ngoại thất [Cần xác nhận]',
      heatResistance: '[Cần xác nhận tiêu chuẩn chống cháy]',
      suitableApps: 'Ốp vách, Cột cong, Cánh tủ nhẹ, Mặt tiền',
      warranty: '[Cần xác nhận chính sách bảo hành]',
    },
    careGuide: [
      'Bắt buộc phủ lớp bảo vệ chuyên dụng (Sealer) sau khi thi công tại khu vực ẩm hoặc ngoài trời.',
      'Lau bụi bằng khăn ẩm mềm hoặc chổi lông mịn, tránh dùng máy chà nhám hoặc bàn chải sắt.',
      'Không sử dụng cho mặt bàn cắt thái trực tiếp do bề mặt mang thớ đá phiến tự nhiên.',
    ],
    catalogTitle: 'Catalog Slate Lite [Cần xác nhận bản PDF chính thức]',
  },
  {
    key: 'egger',
    category: 'Ván gỗ Egger',
    shortName: 'Egger',
    displayName: 'Ván Gỗ Egger',
    partnerPlaceholder: 'EGGER [Chờ logo chính thức từ hãng]',
    accentColor: '#9A7B5B',
    intro: 'Ván gỗ công nghiệp cao cấp Châu Âu đồng bộ hoàn hảo giữa hệ tủ bếp, vách ốp và bề mặt đá trong không gian kiến trúc.',
    overviewConfirmationNote: 'Cốt ván, mã màu tồn kho Việt Nam & chuẩn phát thải [Cần xác nhận từ Intec].',
    heroHeadline: 'Ván Gỗ Egger — Sắc Gỗ Châu Âu Đồng Bộ Không Gian Nội Thất',
    heroImage: '/src/assets/images/luxury_bathroom_vanity_1796980689034.jpg',
    cardImage: '/src/assets/images/hero_luxury_stone_kitchen_1794475091639.jpg',
    benefits: [
      { icon: 'leaf', title: 'Bề mặt đồng bộ vân', detail: 'Chạm xúc giác chân thực vân gỗ & matte' },
      { icon: 'shield', title: 'Chống bám vân tay', detail: 'Dòng PerfectSense mịn cho cánh tủ lớn' },
      { icon: 'maximize', title: 'Phối ghép hài hòa', detail: 'Tôn sắc đá Caesarstone & Porcelain' },
    ],
    applications: ['Ốp vách', 'Sàn', 'Bếp'],
    comparison: {
      material: 'Ván gỗ công nghiệp Egger [Cần xác nhận cốt ván]',
      slabSize: '[Cần xác nhận kích thước tấm tiêu chuẩn]',
      thickness: '[Cần xác nhận: tham khảo 12mm / 15mm / 18mm]',
      finish: 'Feelwood · PerfectSense Matt · Omnipore [Cần xác nhận]',
      indoorOutdoor: 'Chuyên dụng nội thất trong nhà',
      heatResistance: '[Cần xác nhận tiêu chuẩn bề mặt bếp]',
      suitableApps: 'Hệ tủ bếp, Vách ốp gỗ, Tủ áo, Nội thất văn phòng',
      warranty: '[Cần xác nhận chính sách bảo hành]',
    },
    careGuide: [
      'Lau sạch bằng khăn microfiber vắt ráo nước; lau khô ngay nếu có nước đọng tại mép dán cạnh.',
      'Không dùng dung môi acetone, chất tẩy cồn mạnh hoặc sáp đánh bóng đồ gỗ truyền thống.',
      'Duy trì khe hở thông thoáng quanh thiết bị bếp tỏa nhiệt cao (lò nướng, máy rửa chén).',
    ],
    catalogTitle: 'Catalog Ván Gỗ Egger [Cần xác nhận bản PDF chính thức]',
  },
];

export const MATERIAL_BY_KEY: Record<MaterialLineKey, MaterialLineMeta> = FIVE_MATERIAL_LINES.reduce(
  (acc, item) => {
    acc[item.key] = item;
    return acc;
  },
  {} as Record<MaterialLineKey, MaterialLineMeta>
);

export const CATEGORY_TO_LINE_KEY: Record<MaterialCategory, MaterialLineKey> = {
  'Caesarstone Quartz': 'quartz',
  'Đá nung kết Porcelain': 'porcelain',
  Lioli: 'lioli',
  'Slate Lite': 'slate-lite',
  'Ván gỗ Egger': 'egger',
};

export function getLineMetaForProduct(product: ProductItem): MaterialLineMeta {
  return MATERIAL_BY_KEY[CATEGORY_TO_LINE_KEY[product.material]];
}

// Helper to map product pattern to clean Vietnamese filter group requested by brief:
// (vân marble, bê tông, trơn, vân gỗ, kim loại)
export type NormalizedPatternGroup = 'Vân marble' | 'Bê tông' | 'Trơn' | 'Vân gỗ' | 'Kim loại';

export function getNormalizedPatternGroup(product: ProductItem): NormalizedPatternGroup {
  const nameLower = product.name.toLowerCase();
  if (nameLower.includes('concrete')) return 'Bê tông';
  if (product.pattern === 'Gỗ mộc') return 'Vân gỗ';
  if (product.pattern === 'Đơn sắc') return 'Trơn';
  if (nameLower.includes('rusty') || nameLower.includes('gold')) return 'Kim loại';
  return 'Vân marble';
}

export const ALL_CATALOG_PRODUCTS: ProductItem[] = PRODUCTS;

export const PROCESSING_3_STEPS = [
  {
    step: '01',
    title: 'Đo Đạc Laser 3D & Shop Drawing',
    description:
      'Kỹ thuật viên IVH khảo sát công trình bằng thiết bị đo laser chính xác từng milimet và lập bản vẽ gia công chi tiết trước khi cắt tấm.',
    image: '/src/assets/images/commercial_facade_showroom_1796980690539.jpg',
  },
  {
    step: '02',
    title: 'Cắt CNC 5 Trục Tại Nhà Máy Tây Ninh',
    description:
      'Gia công mòi nước 45°, khoét chậu âm bàn và bo góc R chống nứt trên dây chuyền CNC 5 trục làm mát bằng nước khép kín.',
    image: '/src/assets/images/stone_factory_cnc_craft_1794475091629.jpg',
  },
  {
    step: '03',
    title: 'Hoàn Thiện Thủ Công Chuẩn Nhật Bản',
    description:
      'Đội ngũ thợ được đào tạo tại Việt Nam và Nhật Bản ép keo đồng chất giấu mí nối, đánh bóng cạnh và nghiệm thu bàn giao tận công trình.',
    image: '/src/assets/images/hero_luxury_stone_kitchen_1794475091639.jpg',
  },
];

export const XML_SITEMAP_SAMPLE = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://intecvietnamholdings.vn/</loc><priority>1.0</priority></url>
  <url><loc>https://intecvietnamholdings.vn/san-pham</loc><priority>0.9</priority></url>
  <url><loc>https://intecvietnamholdings.vn/san-pham/quartz-caesarstone</loc><priority>0.9</priority></url>
  <url><loc>https://intecvietnamholdings.vn/san-pham/da-nung-ket-porcelain</loc><priority>0.9</priority></url>
  <url><loc>https://intecvietnamholdings.vn/san-pham/lioli</loc><priority>0.8</priority></url>
  <url><loc>https://intecvietnamholdings.vn/san-pham/slate-lite</loc><priority>0.8</priority></url>
  <url><loc>https://intecvietnamholdings.vn/san-pham/van-go-egger</loc><priority>0.8</priority></url>
  <url><loc>https://intecvietnamholdings.vn/khong-gian/mat-ban-bep</loc><priority>0.8</priority></url>
  <url><loc>https://intecvietnamholdings.vn/khong-gian/phong-tam</loc><priority>0.8</priority></url>
  <url><loc>https://intecvietnamholdings.vn/khong-gian/op-vach</loc><priority>0.8</priority></url>
  <url><loc>https://intecvietnamholdings.vn/khong-gian/san-nha</loc><priority>0.8</priority></url>
  <url><loc>https://intecvietnamholdings.vn/khong-gian/ngoai-troi</loc><priority>0.8</priority></url>
  <url><loc>https://intecvietnamholdings.vn/du-an</loc><priority>0.8</priority></url>
  <url><loc>https://intecvietnamholdings.vn/tin-tuc</loc><priority>0.7</priority></url>
  <url><loc>https://intecvietnamholdings.vn/ho-tro</loc><priority>0.7</priority></url>
  <url><loc>https://intecvietnamholdings.vn/ve-intec</loc><priority>0.6</priority></url>
</urlset>`;
