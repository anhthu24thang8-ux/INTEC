export type MaterialCategory = 
  | 'Caesarstone Quartz'
  | 'Đá nung kết Porcelain'
  | 'Lioli'
  | 'Slate Lite'
  | 'Ván gỗ Egger';

export type Tone = 'Trắng/Sáng' | 'Xám/Ghi' | 'Đen/Tối' | 'Be/Vàng' | 'Nâu/Gỗ' | 'Vân đá';
export type Pattern = 'Vân mây Calacatta' | 'Hạt thạch anh nhuyễn' | 'Đơn sắc' | 'Gỗ mộc' | 'Đá phiến tự nhiên' | 'Vân đá';
export type Finish = 'Bóng (Polished)' | 'Mờ (Honed)' | 'Nhám (Suede/Natural)' | 'Vân sần (Riven)';
export type Thickness = '2mm' | '12mm' | '15mm' | '20mm' | '30mm';
export type SpaceApplication = 'Mặt bàn bếp' | 'Phòng tắm' | 'Ốp vách' | 'Sàn nhà' | 'Ngoài trời' | 'Bàn ăn';

export interface ProductItem {
  id: string;
  code: string;
  name: string;
  material: MaterialCategory;
  isNew?: boolean;
  isExclusive?: boolean;
  imageSlab: string;
  imageDetail: string;
  tone: Tone;
  pattern: Pattern;
  finish: Finish[];
  thickness: Thickness[];
  applications: SpaceApplication[];
  origin: string;
  warranty: string;
  dimensions: string;
  description: string;
  maintenanceNote: string;
  needsIntecApproval?: boolean;
}

export interface SpaceDetail {
  id: string;
  slug: string;
  title: string;
  headline: string;
  imageHero: string;
  reasons: { title: string; desc: string }[];
  fabricationNotes: string[];
  recommendedMaterials: MaterialCategory[];
  suitableProductIds: string[];
  relatedProjectIds: string[];
  pairsNeedConfirmation?: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Căn hộ Penthouse' | 'Biệt thự' | 'Khách sạn/Resort' | 'Văn phòng' | 'Nhà hàng';
  year: string;
  location: string;
  materialsUsed: { material: string; code: string; name: string }[];
  imageCover: string;
  imageGallery: string[];
  videoUrl?: string;
  isRenovation?: boolean;
  beforeImage?: string;
  afterImage?: string;
  description: string;
  scopeOfWork: string;
}

export interface ArticleItem {
  id: string;
  title: string;
  category: 'Tin ngành' | 'Khai trương showroom & sự kiện' | 'Kinh nghiệm thi công' | 'Xu hướng thiết kế';
  date: string;
  author: string;
  readTime: string;
  isFeatured?: boolean;
  coverImage: string;
  excerpt: string;
  tableOfContents: string[];
  contentSections: { heading: string; body: string }[];
}

export type PageRoute = 'home' | 'products' | 'spaces' | 'projects' | 'news' | 'support' | 'about';
