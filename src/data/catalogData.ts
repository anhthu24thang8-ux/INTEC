import { ProductItem, SpaceDetail, ProjectItem, ArticleItem } from '../types';

export const COMPANY_INFO = {
  name: 'INTEC VIETNAM HOLDINGS (IVH)',
  legalName: 'CÔNG TY CỔ PHẦN INTEC VIETNAM HOLDINGS',
  foundedYear: '2022',
  tagline: 'Gia Công Chuẩn Nhật – Phân Phối Đá & Ván Gỗ Cao Cấp',
  phoneDisplay: '+84 (028) 7307.8988',
  phoneCall: '+842873078988',
  hotlineFabrication: '+84 908 123 456',
  email: 'info@intecvietnamholdings.com.vn',
  officeAddress: '17A Đường số 36, P. Tân Hưng, Quận 7, TP. Hồ Chí Minh',
  factoryAddress: 'Thửa đất 432, Tờ bản đồ 34, Ấp 9, xã Lương Hòa, Tây Ninh (Chuẩn công nghệ Nhật Bản)',
  showroomHours: 'Thứ 2 – Thứ 7: 08:30 – 18:00 (Chủ nhật đặt hẹn trước)',
  exclusiveBrands: ['Caesarstone Quartz (Độc quyền Việt Nam)', 'Đá nung kết Porcelain', 'Lioli', 'Slate Lite (CHLB Đức)', 'Ván gỗ Egger (CHLB Đức)'],
};

export const PRODUCTS: ProductItem[] = [
  {
    id: 'cs-5140',
    code: '5140',
    name: 'Dreamy Carrara',
    material: 'Caesarstone Quartz',
    isNew: true,
    isExclusive: true,
    imageSlab: '/src/assets/images/product_quartz_calacatta_1794475092279.jpg',
    imageDetail: '/src/assets/images/caesarstone_quartz_kitchen_1796980688586.jpg',
    tone: 'Trắng/Sáng',
    pattern: 'Vân mây Calacatta',
    finish: ['Bóng (Polished)', 'Mờ (Honed)'],
    thickness: ['20mm', '30mm'],
    applications: ['Mặt bàn bếp', 'Phòng tắm', 'Ốp vách'],
    origin: '[Cần xác nhận xuất xứ cụ thể theo lô]',
    warranty: '[Cần xác nhận thời hạn bảo hành chính thức]',
    dimensions: '[Cần xác nhận: tham khảo Standard 3050x1440mm / Jumbo 3340x1640mm]',
    description: 'Sở hữu nền trắng ngọc trai với các dải vân mây xám bạc mềm mại, Dreamy Carrara 5140 phù hợp cho mặt bàn bếp, đảo bếp và không gian nội thất đòi hỏi sự thanh lịch.',
    maintenanceNote: 'Vệ sinh hằng ngày bằng khăn ẩm mềm và dung dịch trung tính. Tránh hóa chất tẩy rửa có tính kiềm/axit mạnh.'
  },
  {
    id: 'cs-5114',
    code: '5114',
    name: 'Calacatta Maximus',
    material: 'Caesarstone Quartz',
    isNew: false,
    isExclusive: true,
    imageSlab: '/src/assets/images/porcelain_sculpted_swatch_1796980687837.jpg',
    imageDetail: '/src/assets/images/hero_luxury_stone_kitchen_1794475091639.jpg',
    tone: 'Trắng/Sáng',
    pattern: 'Vân mây Calacatta',
    finish: ['Bóng (Polished)', 'Nhám (Suede/Natural)'],
    thickness: ['20mm'],
    applications: ['Mặt bàn bếp', 'Ốp vách'],
    origin: 'Caesarstone',
    warranty: '[Cần xác nhận thời hạn bảo hành chính thức]',
    dimensions: '[Cần xác nhận: tham khảo Jumbo 3340x1640mm]',
    description: 'Đường vân xám đậm bản rộng điểm ánh đồng trên nền trắng sáng, tạo điểm nhấn kiến trúc cho đảo bếp và vách trang trí.',
    maintenanceNote: 'Bề mặt không xốp giúp hạn chế thấm ố thực phẩm trong sinh hoạt hằng ngày.'
  },
  {
    id: 'cs-5820',
    code: '5820',
    name: 'Daramu',
    material: 'Caesarstone Quartz',
    isNew: true,
    isExclusive: true,
    imageSlab: '/src/assets/images/porcelain_sculpted_swatch_1796980687837.jpg',
    imageDetail: '/src/assets/images/caesarstone_quartz_kitchen_1796980688586.jpg',
    tone: 'Xám/Ghi',
    pattern: 'Hạt thạch anh nhuyễn',
    finish: ['Nhám (Suede/Natural)', 'Mờ (Honed)'],
    thickness: ['20mm'],
    applications: ['Mặt bàn bếp', 'Phòng tắm', 'Sàn nhà'],
    origin: 'Caesarstone',
    warranty: '[Cần xác nhận thời hạn bảo hành chính thức]',
    dimensions: '[Cần xác nhận]',
    description: 'Sắc xám trung tính kết hợp hạt khoáng thạch anh tinh tế, phù hợp không gian tối giản và đương đại.',
    maintenanceNote: 'Bề mặt nhám mờ chỉ cần lau bằng khăn vi sợi microfiber ẩm nhẹ.'
  },
  {
    id: 'cs-5100',
    code: '5100',
    name: 'Vanilla Noir',
    material: 'Caesarstone Quartz',
    isNew: false,
    isExclusive: true,
    imageSlab: '/src/assets/images/stone_factory_cnc_craft_1794475091629.jpg',
    imageDetail: '/src/assets/images/luxury_bathroom_vanity_1796980689034.jpg',
    tone: 'Đen/Tối',
    pattern: 'Vân đá',
    finish: ['Bóng (Polished)'],
    thickness: ['20mm'],
    applications: ['Mặt bàn bếp', 'Phòng tắm', 'Ốp vách'],
    origin: 'Caesarstone',
    warranty: '[Cần xác nhận thời hạn bảo hành chính thức]',
    dimensions: '[Cần xác nhận]',
    description: 'Nền đen sâu điểm sợi vân kem thanh thoát cho đảo bếp, quầy bar và vách phòng khách.',
    maintenanceNote: 'Sử dụng thớt và miếng lót nồi khi thao tác nấu nướng hằng ngày.'
  },
  {
    id: 'cs-4011',
    code: '4011',
    name: 'Cloudburst Concrete',
    material: 'Caesarstone Quartz',
    isNew: true,
    isExclusive: true,
    imageSlab: '/src/assets/images/product_quartz_calacatta_1794475092279.jpg',
    imageDetail: '/src/assets/images/caesarstone_quartz_kitchen_1796980688586.jpg',
    tone: 'Trắng/Sáng',
    pattern: 'Vân mây Calacatta',
    finish: ['Nhám (Suede/Natural)', 'Mờ (Honed)'],
    thickness: ['20mm'],
    applications: ['Mặt bàn bếp', 'Phòng tắm', 'Ốp vách'],
    origin: 'Caesarstone',
    warranty: '[Cần xác nhận]',
    dimensions: '[Cần xác nhận]',
    description: 'Sắc trắng mây sương mờ mang hơi thở bê tông kiến trúc đương đại với bề mặt sần mịn xúc giác.',
    maintenanceNote: 'Lau chùi bằng khăn microfiber và nước ấm.'
  },
  {
    id: 'cs-5131',
    code: '5131',
    name: 'Calacatta Nuvo',
    material: 'Caesarstone Quartz',
    isNew: false,
    isExclusive: true,
    imageSlab: '/src/assets/images/product_quartz_calacatta_1794475092279.jpg',
    imageDetail: '/src/assets/images/project_penthouse_wall_1794475093100.jpg',
    tone: 'Trắng/Sáng',
    pattern: 'Vân mây Calacatta',
    finish: ['Bóng (Polished)'],
    thickness: ['20mm', '30mm'],
    applications: ['Mặt bàn bếp', 'Ốp vách', 'Phòng tắm'],
    origin: 'Caesarstone',
    warranty: '[Cần xác nhận]',
    dimensions: '[Cần xác nhận]',
    description: 'Mẫu vân xám bản lớn uốn lượn mềm mại trên nền trắng ngà sang trọng.',
    maintenanceNote: 'Làm sạch nhẹ nhàng với nước ấm và dung dịch pH trung tính.'
  },
  {
    id: 'pc-801',
    code: 'PC-801',
    name: 'Calacatta Gold Statuario',
    material: 'Đá nung kết Porcelain',
    isNew: true,
    isExclusive: false,
    imageSlab: '/src/assets/images/porcelain_sculpted_swatch_1796980687837.jpg',
    imageDetail: '/src/assets/images/caesarstone_porcelain_outdoor_1796980688978.jpg',
    tone: 'Trắng/Sáng',
    pattern: 'Vân mây Calacatta',
    finish: ['Bóng (Polished)', 'Mờ (Honed)'],
    thickness: ['12mm', '15mm'],
    applications: ['Mặt bàn bếp', 'Ốp vách', 'Ngoài trời', 'Sàn nhà'],
    origin: '[Cần xác nhận nguồn gốc lô hàng]',
    warranty: '[Cần xác nhận chính sách bảo hành Porcelain]',
    dimensions: '[Cần xác nhận: tham khảo khổ lớn 3200 x 1600 mm]',
    description: 'Đá nung kết chịu nhiệt và kháng tia UV, phù hợp cả không gian bếp trong nhà lẫn khu vực ngoài trời.',
    maintenanceNote: 'Chịu nhiệt tốt và ít bám bẩn, lau sạch dễ dàng bằng nước và dung dịch trung tính.'
  },
  {
    id: 'pc-904',
    code: 'PC-904',
    name: 'Nero Marquina Ultra',
    material: 'Đá nung kết Porcelain',
    isNew: false,
    isExclusive: false,
    imageSlab: '/src/assets/images/caesarstone_porcelain_outdoor_1796980688978.jpg',
    imageDetail: '/src/assets/images/project_penthouse_wall_1794475093100.jpg',
    tone: 'Đen/Tối',
    pattern: 'Vân đá',
    finish: ['Mờ (Honed)', 'Nhám (Suede/Natural)'],
    thickness: ['12mm'],
    applications: ['Ốp vách', 'Mặt bàn bếp', 'Ngoài trời'],
    origin: '[Cần xác nhận]',
    warranty: '[Cần xác nhận]',
    dimensions: '[Cần xác nhận]',
    description: 'Đường vân trắng nổi bật trên nền đen mờ kiến trúc, lý tưởng cho vách lò sưởi và mặt dựng ngoài trời.',
    maintenanceNote: 'Lau nhẹ bằng nước sạch hoặc dung dịch lau đá chuyên dụng pH trung tính.'
  },
  {
    id: 'pc-702',
    code: 'PC-702',
    name: 'Grigio Orobico Silk',
    material: 'Đá nung kết Porcelain',
    isNew: true,
    isExclusive: false,
    imageSlab: '/src/assets/images/porcelain_sculpted_swatch_1796980687837.jpg',
    imageDetail: '/src/assets/images/luxury_bathroom_vanity_1796980689034.jpg',
    tone: 'Xám/Ghi',
    pattern: 'Vân đá',
    finish: ['Mờ (Honed)', 'Nhám (Suede/Natural)'],
    thickness: ['12mm', '15mm'],
    applications: ['Mặt bàn bếp', 'Ốp vách', 'Sàn nhà'],
    origin: '[Cần xác nhận]',
    warranty: '[Cần xác nhận]',
    dimensions: '[Cần xác nhận]',
    description: 'Vân xoáy xám bạc kết hợp sắc tro ấm với bề mặt mượt mà êm dịu.',
    maintenanceNote: 'Chống bám bẩn và chịu được các chất tẩy rửa gia dụng thông thường.'
  },
  {
    id: 'pc-805',
    code: 'PC-805',
    name: 'Laurent Noir Gold',
    material: 'Đá nung kết Porcelain',
    isNew: true,
    isExclusive: false,
    imageSlab: '/src/assets/images/caesarstone_porcelain_outdoor_1796980688978.jpg',
    imageDetail: '/src/assets/images/commercial_facade_showroom_1796980690539.jpg',
    tone: 'Đen/Tối',
    pattern: 'Vân đá',
    finish: ['Mờ (Honed)', 'Bóng (Polished)'],
    thickness: ['12mm'],
    applications: ['Ốp vách', 'Mặt bàn bếp', 'Bàn ăn'],
    origin: '[Cần xác nhận]',
    warranty: '[Cần xác nhận]',
    dimensions: '[Cần xác nhận]',
    description: 'Nền đen sâu đan xen dải vân chỉ vàng, nổi bật cho bàn ăn và quầy đảo trung tâm.',
    maintenanceNote: 'Kháng nhiệt tốt trong sử dụng bếp hằng ngày.'
  },
  {
    id: 'll-321',
    code: 'LL-321',
    name: 'Arabescato Orobico Sintered',
    material: 'Lioli',
    isNew: true,
    isExclusive: true,
    imageSlab: '/src/assets/images/lioli_large_format_wall_1796980689297.jpg',
    imageDetail: '/src/assets/images/project_penthouse_wall_1794475093100.jpg',
    tone: 'Xám/Ghi',
    pattern: 'Vân đá',
    finish: ['Bóng (Polished)', 'Mờ (Honed)'],
    thickness: ['15mm'],
    applications: ['Ốp vách', 'Sàn nhà', 'Mặt bàn bếp'],
    origin: 'Lioli [Cần xác nhận quan hệ thương hiệu & thông số]',
    warranty: '[Cần xác nhận bảo hành Lioli]',
    dimensions: '[Cần xác nhận khổ lớn Lioli]',
    description: 'Tấm đá khổ lớn hỗ trợ ghép vân đối xứng Bookmatched cho sảnh đón và vách phòng khách.',
    maintenanceNote: 'Ít đường ron nối giúp dễ vệ sinh trên diện tích mảng tường và sàn lớn.'
  },
  {
    id: 'll-402',
    code: 'LL-402',
    name: 'Statuario Supreme Jumbo',
    material: 'Lioli',
    isNew: true,
    isExclusive: true,
    imageSlab: '/src/assets/images/luxury_bathroom_vanity_1796980689034.jpg',
    imageDetail: '/src/assets/images/commercial_facade_showroom_1796980690539.jpg',
    tone: 'Trắng/Sáng',
    pattern: 'Vân mây Calacatta',
    finish: ['Bóng (Polished)', 'Mờ (Honed)'],
    thickness: ['15mm'],
    applications: ['Ốp vách', 'Mặt bàn bếp', 'Sàn nhà'],
    origin: 'Lioli',
    warranty: '[Cần xác nhận]',
    dimensions: '[Cần xác nhận]',
    description: 'Mẫu đá khổ lớn tái hiện vân Statuario thanh thoát, giảm tối đa mạch ghép.',
    maintenanceNote: 'Lau sạch hằng ngày bằng khăn microfiber ẩm.'
  },
  {
    id: 'll-505',
    code: 'LL-505',
    name: 'Calacatta Lincoln Ultra',
    material: 'Lioli',
    isNew: false,
    isExclusive: true,
    imageSlab: '/src/assets/images/commercial_facade_showroom_1796980690539.jpg',
    imageDetail: '/src/assets/images/lioli_large_format_wall_1796980689297.jpg',
    tone: 'Trắng/Sáng',
    pattern: 'Vân mây Calacatta',
    finish: ['Mờ (Honed)', 'Bóng (Polished)'],
    thickness: ['12mm', '15mm'],
    applications: ['Ốp vách', 'Mặt bàn bếp', 'Bàn ăn'],
    origin: 'Lioli',
    warranty: '[Cần xác nhận]',
    dimensions: '[Cần xác nhận]',
    description: 'Vân mây khói tinh tế cho căn hộ penthouse, khách sạn và sảnh văn phòng.',
    maintenanceNote: 'Lau sạch dễ dàng bằng nước sạch và dung dịch trung tính.'
  },
  {
    id: 'll-608',
    code: 'LL-608',
    name: 'Travertino Bronzo',
    material: 'Lioli',
    isNew: true,
    isExclusive: true,
    imageSlab: '/src/assets/images/lioli_large_format_wall_1796980689297.jpg',
    imageDetail: '/src/assets/images/commercial_facade_showroom_1796980690539.jpg',
    tone: 'Be/Vàng',
    pattern: 'Vân đá',
    finish: ['Mờ (Honed)', 'Nhám (Suede/Natural)'],
    thickness: ['12mm', '15mm'],
    applications: ['Ốp vách', 'Sàn nhà', 'Ngoài trời'],
    origin: 'Lioli',
    warranty: '[Cần xác nhận]',
    dimensions: '[Cần xác nhận]',
    description: 'Vân đá travertine tông đồng ấm cho vách thông tầng, mặt dựng và nội thất thương mại.',
    maintenanceNote: 'Phù hợp khu vực lưu lượng qua lại cao, dễ bảo trì.'
  },
  {
    id: 'sl-101',
    code: 'SL-101',
    name: 'Silver Grey Natural Slate',
    material: 'Slate Lite',
    isNew: true,
    isExclusive: true,
    imageSlab: '/src/assets/images/stone_factory_cnc_craft_1794475091629.jpg',
    imageDetail: '/src/assets/images/project_penthouse_wall_1794475093100.jpg',
    tone: 'Xám/Ghi',
    pattern: 'Đá phiến tự nhiên',
    finish: ['Vân sần (Riven)'],
    thickness: ['2mm'],
    applications: ['Ốp vách', 'Ngoài trời'],
    origin: 'Slate Lite (Đức) [Cần xác nhận]',
    warranty: '[Cần xác nhận]',
    dimensions: '[Cần xác nhận: tấm đá phiến mỏng linh hoạt]',
    description: 'Bề mặt đá phiến tự nhiên siêu mỏng nhẹ, hỗ trợ ốp vách cong và mặt dựng ngoại thất.',
    maintenanceNote: 'Quét lớp phủ bảo vệ bề mặt đá tự nhiên theo khuyến nghị kỹ thuật.'
  },
  {
    id: 'sl-104',
    code: 'SL-104',
    name: 'Autumn Rusty Slate',
    material: 'Slate Lite',
    isNew: true,
    isExclusive: false,
    imageSlab: '/src/assets/images/lioli_large_format_wall_1796980689297.jpg',
    imageDetail: '/src/assets/images/commercial_facade_showroom_1796980690539.jpg',
    tone: 'Nâu/Gỗ',
    pattern: 'Đá phiến tự nhiên',
    finish: ['Vân sần (Riven)'],
    thickness: ['2mm'],
    applications: ['Ốp vách', 'Ngoài trời'],
    origin: 'Slate Lite',
    warranty: '[Cần xác nhận]',
    dimensions: '[Cần xác nhận]',
    description: 'Sắc nâu gỉ tự nhiên của đá phiến bóc tách lớp mỏng, tạo chiều sâu mộc mạc cho vách trang trí.',
    maintenanceNote: 'Vệ sinh nhẹ bằng chổi mềm hoặc khăn ẩm không hóa chất mạnh.'
  },
  {
    id: 'sl-108',
    code: 'SL-108',
    name: 'Black Line Translucent',
    material: 'Slate Lite',
    isNew: false,
    isExclusive: true,
    imageSlab: '/src/assets/images/stone_factory_cnc_craft_1794475091629.jpg',
    imageDetail: '/src/assets/images/luxury_bathroom_vanity_1796980689034.jpg',
    tone: 'Đen/Tối',
    pattern: 'Đá phiến tự nhiên',
    finish: ['Vân sần (Riven)'],
    thickness: ['2mm'],
    applications: ['Ốp vách'],
    origin: 'Slate Lite',
    warranty: '[Cần xác nhận]',
    dimensions: '[Cần xác nhận]',
    description: 'Dòng đá phiến xuyên sáng mỏng nhẹ thích hợp tích hợp đèn hắt quầy bar và sảnh đón.',
    maintenanceNote: 'Kiểm tra hệ đèn LED nền và vệ sinh bề mặt khô.'
  },
  {
    id: 'sl-112',
    code: 'SL-112',
    name: 'Sandstone Gold Flex',
    material: 'Slate Lite',
    isNew: true,
    isExclusive: false,
    imageSlab: '/src/assets/images/caesarstone_porcelain_outdoor_1796980688978.jpg',
    imageDetail: '/src/assets/images/lioli_large_format_wall_1796980689297.jpg',
    tone: 'Be/Vàng',
    pattern: 'Đá phiến tự nhiên',
    finish: ['Vân sần (Riven)'],
    thickness: ['2mm'],
    applications: ['Ốp vách', 'Ngoài trời'],
    origin: 'Slate Lite',
    warranty: '[Cần xác nhận]',
    dimensions: '[Cần xác nhận]',
    description: 'Tấm đá cát kết mỏng linh hoạt ôm sát trụ tròn, cột sảnh và bề mặt nội thất uốn lượn.',
    maintenanceNote: 'Phủ bảo vệ bề mặt định kỳ cho khu vực tiếp xúc mưa nắng ngoài trời.'
  },
  {
    id: 'eg-h3303',
    code: 'H3303',
    name: 'Hamilton Oak Natural',
    material: 'Ván gỗ Egger',
    isNew: false,
    isExclusive: true,
    imageSlab: '/src/assets/images/product_quartz_calacatta_1794475092279.jpg',
    imageDetail: '/src/assets/images/hero_luxury_stone_kitchen_1794475091639.jpg',
    tone: 'Nâu/Gỗ',
    pattern: 'Gỗ mộc',
    finish: ['Nhám (Suede/Natural)'],
    thickness: ['12mm', '15mm'],
    applications: ['Ốp vách', 'Sàn nhà'],
    origin: 'Egger Group CHLB Đức / Áo',
    warranty: 'Bảo hành 15 năm',
    dimensions: '2800 x 2070 mm',
    description: 'Ván gỗ công nghiệp cao cấp tiêu chuẩn phát thải an toàn E1 Châu Âu. Bề mặt ST10 Deepskin vân sồi tự nhiên mộc mạc, tạo nên sự kết hợp hài hòa tuyệt đối khi đặt cạnh mặt đá thạch anh Caesarstone.',
    maintenanceNote: 'Chống ẩm vượt trội nhưng tránh ngâm nước đọng kéo dài trên sàn quá 24h.'
  },
  {
    id: 'eg-h1180',
    code: 'H1180',
    name: 'Halifax Oak Natural',
    material: 'Ván gỗ Egger',
    isNew: true,
    isExclusive: true,
    imageSlab: '/src/assets/images/project_penthouse_wall_1794475093100.jpg',
    imageDetail: '/src/assets/images/hero_luxury_stone_kitchen_1794475091639.jpg',
    tone: 'Nâu/Gỗ',
    pattern: 'Gỗ mộc',
    finish: ['Nhám (Suede/Natural)'],
    thickness: ['12mm', '15mm'],
    applications: ['Mặt bàn bếp', 'Ốp vách', 'Bàn ăn'],
    origin: 'Egger Group CHLB Đức / Áo',
    warranty: 'Bảo hành 15 năm',
    dimensions: '2800 x 2070 mm',
    description: 'Mẫu vân gỗ sồi Halifax bán chạy nhất Châu Âu với hiệu ứng vết nứt gỗ tự nhiên và bề mặt ST37 Feelwood Rift đồng bộ vân chạm sâu chân thực như gỗ thịt.',
    maintenanceNote: 'Lau sạch hàng ngày bằng khăn ẩm mềm, tránh vật sắc nhọn rạch trực tiếp lên bề mặt.'
  },
  {
    id: 'eg-h3170',
    code: 'H3170',
    name: 'Kendal Oak Natural',
    material: 'Ván gỗ Egger',
    isNew: true,
    isExclusive: false,
    imageSlab: '/src/assets/images/hero_luxury_stone_kitchen_1794475091639.jpg',
    imageDetail: '/src/assets/images/project_penthouse_wall_1794475093100.jpg',
    tone: 'Be/Vàng',
    pattern: 'Gỗ mộc',
    finish: ['Nhám (Suede/Natural)', 'Mờ (Honed)'],
    thickness: ['15mm', '20mm'],
    applications: ['Ốp vách', 'Sàn nhà', 'Bàn ăn'],
    origin: 'Egger Group CHLB Đức / Áo',
    warranty: 'Bảo hành 15 năm',
    dimensions: '2800 x 2070 mm',
    description: 'Sắc gỗ sồi Kendal tông vàng mật ong ấm áp kết hợp bề mặt ST12 Omnipore Matt mượt mà, mang lại sự thanh lịch cho hệ tủ bếp và vách ốp căn hộ.',
    maintenanceNote: 'Kháng trầy xước và kháng tia UV giữ màu lâu dài.'
  },
  {
    id: 'eg-h1318',
    code: 'H1318',
    name: 'Wild Oak Natural',
    material: 'Ván gỗ Egger',
    isNew: false,
    isExclusive: false,
    imageSlab: '/src/assets/images/project_penthouse_wall_1794475093100.jpg',
    imageDetail: '/src/assets/images/hero_luxury_stone_kitchen_1794475091639.jpg',
    tone: 'Nâu/Gỗ',
    pattern: 'Gỗ mộc',
    finish: ['Nhám (Suede/Natural)'],
    thickness: ['12mm', '15mm'],
    applications: ['Ốp vách', 'Sàn nhà'],
    origin: 'Egger Group CHLB Đức / Áo',
    warranty: 'Bảo hành 15 năm',
    dimensions: '2800 x 2070 mm',
    description: 'Hệ vân gỗ sồi hoang dã cân bằng giữa nét phóng khoáng tự nhiên và tông nâu trung tính hiện đại, dễ dàng phối hợp cùng đá Caesarstone trắng vân mây.',
    maintenanceNote: 'Đạt chuẩn phát thải thấp E1 an toàn cho phòng ngủ trẻ em và không gian kín.'
  },
  {
    id: 'eg-u999',
    code: 'U999',
    name: 'PerfectSense Matt Black',
    material: 'Ván gỗ Egger',
    isNew: true,
    isExclusive: true,
    imageSlab: '/src/assets/images/stone_factory_cnc_craft_1794475091629.jpg',
    imageDetail: '/src/assets/images/hero_luxury_stone_kitchen_1794475091639.jpg',
    tone: 'Đen/Tối',
    pattern: 'Đơn sắc',
    finish: ['Mờ (Honed)'],
    thickness: ['15mm', '20mm'],
    applications: ['Ốp vách', 'Mặt bàn bếp'],
    origin: 'Egger Group CHLB Đức',
    warranty: 'Bảo hành 15 năm',
    dimensions: '2800 x 2070 mm',
    description: 'Ván phủ sơn UV PerfectSense Matt PM đen sâu siêu mịn chống bám dấu vân tay (anti-fingerprint), chuyên dùng cho hệ cánh tủ bếp không tay nắm phong cách tối giản.',
    maintenanceNote: 'Lau bằng khăn vi sợi microfiber khô hoặc ẩm nhẹ.'
  },
  {
    id: 'eg-w1100',
    code: 'W1100',
    name: 'Alpine White PerfectSense',
    material: 'Ván gỗ Egger',
    isNew: false,
    isExclusive: false,
    imageSlab: '/src/assets/images/product_quartz_calacatta_1794475092279.jpg',
    imageDetail: '/src/assets/images/hero_luxury_stone_kitchen_1794475091639.jpg',
    tone: 'Trắng/Sáng',
    pattern: 'Đơn sắc',
    finish: ['Bóng (Polished)', 'Mờ (Honed)'],
    thickness: ['15mm'],
    applications: ['Ốp vách', 'Phòng tắm'],
    origin: 'Egger Group CHLB Đức',
    warranty: 'Bảo hành 15 năm',
    dimensions: '2800 x 2070 mm',
    description: 'Sắc trắng Alpine tinh khiết bề mặt sơn phủ đa lớp PerfectSense phản chiếu ánh sáng trung thực, lý tưởng cho hệ tủ bếp cao cấp và phòng thay đồ.',
    maintenanceNote: 'Không sử dụng dung môi acetone hoặc chất tẩy rửa có hạt mài mòn.'
  }
];

export const SPACES_DATA: SpaceDetail[] = [
  {
    id: 'space-bep',
    slug: 'mat-ban-bep',
    title: 'Mặt Bàn Bếp & Đảo Bếp',
    headline: 'Không Gian Trọng Tâm Ngôi Nhà Với Chuẩn Gia Công Cạnh 45° Kín Khít',
    imageHero: '/src/assets/images/hero_luxury_stone_kitchen_1794475091639.jpg',
    reasons: [
      {
        title: 'Kháng ố và an toàn vệ sinh thực phẩm',
        desc: 'Caesarstone đạt chuẩn an toàn thực phẩm quốc tế NSF 51, không hấp thụ nước sốt, rượu vang, dầu mỡ hay nước cốt chanh.'
      },
      {
        title: 'Chống sốc nhiệt và chống trầy xước',
        desc: 'Đá nung kết Porcelain và Caesarstone có độ cứng Mohs 7, cho phép chuẩn bị món ăn tiện lợi và bền vững hàng chục năm.'
      },
      {
        title: 'Năng lực gia công chuẩn Nhật',
        desc: 'Thợ IVH được đào tạo tại Nhật Bản trực tiếp cắt mòi 45 độ nước ghép cạnh giấu mí, khoét chậu âm và bếp từ phẳng mặt tuyệt đối.'
      }
    ],
    fabricationNotes: [
      'Gia công cạnh ghép mòi 45° bằng keo màu chuyên dụng đồng chất, không lộ đường chỉ nối.',
      'Khoét lỗ chậu rửa âm bàn và bếp từ trên máy CNC 5 trục để triệt tiêu vi nứt góc R ≥ 10mm.',
      'Lót hệ khung gia cường thép hộp hoặc gỗ dán plywood chịu lực bên dưới đảo bếp nhô cánh.'
    ],
    recommendedMaterials: ['Caesarstone Quartz', 'Đá nung kết Porcelain'],
    suitableProductIds: ['cs-5140', 'cs-5114', 'cs-5820', 'cs-5100', 'pc-801'],
    relatedProjectIds: ['prj-the-metropole', 'prj-holm-residences'],
    pairsNeedConfirmation: [
      'Slate Lite cho mặt bàn bếp: [Cần xác nhận Intec - Do đá phiến tự nhiên bề mặt sần, chỉ nên dùng ốp vách tủ bếp trên]',
      'Ván gỗ Egger tiếp xúc trực tiếp khu chậu rửa: [Cần xác nhận Intec - Khuyến nghị dùng hệ đá chống nước quanh bồn]'
    ]
  },
  {
    id: 'space-tam',
    slug: 'phong-tam',
    title: 'Phòng Tắm & Lavabo',
    headline: 'Kháng Nước 100%, Sang Trọng Thư Thái Như Không Gian Spa Cao Cấp',
    imageHero: '/src/assets/images/project_penthouse_wall_1794475093100.jpg',
    reasons: [
      {
        title: 'Chống ẩm mốc và vi khuẩn',
        desc: 'Bề mặt đá không rỗng xốp ngăn chặn hoàn toàn nấm mốc trong môi trường độ ẩm cao.'
      },
      {
        title: 'Lavabo liền khối Lioli & Caesarstone',
        desc: 'IVH nhận gia công chậu lavabo âm đá liền khối dốc nước thẩm mỹ cao.'
      }
    ],
    fabricationNotes: [
      'Xử lý độ dốc thoát nước đáy lavabo tối thiểu 2% chống đọng nước.',
      'Sử dụng keo silicon chống mốc chuyên dụng phòng ẩm Neutro Silicone nhập khẩu.'
    ],
    recommendedMaterials: ['Caesarstone Quartz', 'Đá nung kết Porcelain', 'Lioli'],
    suitableProductIds: ['cs-5140', 'cs-5820', 'pc-801', 'll-321'],
    relatedProjectIds: ['prj-le-meridien', 'prj-the-metropole'],
    pairsNeedConfirmation: [
      'Slate Lite dán trong buồng tắm vòi sen đứng: [Cần xác nhận Intec - Cần quét chống thấm 2 lớp chuyên dụng]'
    ]
  },
  {
    id: 'space-vach',
    slug: 'op-vach',
    title: 'Ốp Vách & Tiêu Điểm Phòng Khách',
    headline: 'Bức Tranh Đá Khổ Lớn Liền Mạch Bookmatched Tôn Vinh Đẳng Cấp Gia Chủ',
    imageHero: '/src/assets/images/project_penthouse_wall_1794475093100.jpg',
    reasons: [
      {
        title: 'Tấm khổ lớn 3200x1600mm hạn chế đường ron',
        desc: 'Đá nung kết Lioli và Porcelain cho phép phủ trọn vẹn chiều cao trần chung cư và biệt thự không vết cắt ngang.'
      },
      {
        title: 'Slate Lite uốn cong linh hoạt',
        desc: 'Đá phiến siêu mỏng công nghệ Đức dày 2mm dễ dàng uốn cong theo vách cong 3D nghệ thuật.'
      }
    ],
    fabricationNotes: [
      'Sử dụng hệ khung xương nhôm/inox treo cơ học cho các tấm ốp trên cao.',
      'Đánh số thứ tự vân đối xứng Bookmatched A/B trước khi cẩu lắp đặt.'
    ],
    recommendedMaterials: ['Lioli', 'Slate Lite', 'Đá nung kết Porcelain', 'Caesarstone Quartz', 'Ván gỗ Egger'],
    suitableProductIds: ['ll-321', 'sl-101', 'pc-904', 'cs-5114', 'eg-h3303'],
    relatedProjectIds: ['prj-the-metropole', 'prj-holm-residences']
  },
  {
    id: 'space-san',
    slug: 'san-nha',
    title: 'Sàn Nhà & Cầu Thang',
    headline: 'Độ Cứng Mohs Vượt Trội, Chống Mài Mòn Cho Sảnh Đón Và Lối Đi Chính',
    imageHero: '/src/assets/images/hero_luxury_stone_kitchen_1794475091639.jpg',
    reasons: [
      {
        title: 'Độ chịu lực và chống trầy xước cao',
        desc: 'Đáp ứng mật độ đi lại cao của sảnh khách sạn, showroom và biệt thự cao cấp.'
      },
      {
        title: 'Chống trơn trượt với bề mặt Honed / Suede',
        desc: 'Hệ số ma sát an toàn cho gia đình có người lớn tuổi và trẻ nhỏ.'
      }
    ],
    fabricationNotes: [
      'Cắt rãnh chống trượt mũi bậc cầu thang bằng máy CNC với độ sâu và khoảng cách đồng đều 100%.',
      'Độ phẳng sàn sau thi công chênh lệch dưới 1mm trên thước nhôm 2m tiêu chuẩn Nhật Bản.'
    ],
    recommendedMaterials: ['Đá nung kết Porcelain', 'Lioli', 'Caesarstone Quartz', 'Ván gỗ Egger'],
    suitableProductIds: ['pc-801', 'll-321', 'cs-5820', 'eg-h3303'],
    relatedProjectIds: ['prj-holm-residences', 'prj-landmark-81']
  },
  {
    id: 'space-ngoai-troi',
    slug: 'ngoai-troi',
    title: 'Ngoài Trời & Mặt Tiền',
    headline: 'Kháng Tia UV 100%, Bền Vững Trước Khí Hậu Nắng Mưa Nhiệt Đới Việt Nam',
    imageHero: '/src/assets/images/project_penthouse_wall_1794475093100.jpg',
    reasons: [
      {
        title: 'Không bạc màu dưới ánh nắng mặt trời',
        desc: 'Đá nung kết Porcelain và Slate Lite không sử dụng nhựa hữu cơ nên bền màu vĩnh cửu ngoài trời.'
      },
      {
        title: 'Chịu sốc nhiệt và mưa axit',
        desc: 'Lý tưởng cho khu vực quầy BBQ sân thượng, mặt dựng biệt thự biển và hồ bơi ngoài trời.'
      }
    ],
    fabricationNotes: [
      'Bắt buộc sử dụng hệ bát treo inox 304/316 cơ học chuyên dụng ngoài trời.',
      'Để khe hở giãn nở nhiệt từ 4 - 6mm giữa các tấm và bơm keo silicone ngoài trời chịu thời tiết.'
    ],
    recommendedMaterials: ['Đá nung kết Porcelain', 'Slate Lite'],
    suitableProductIds: ['pc-801', 'pc-904', 'sl-101'],
    relatedProjectIds: ['prj-holm-residences'],
    pairsNeedConfirmation: [
      'Caesarstone Quartz đặt ngoài trời tiếp xúc nắng gắt: [Cần xác nhận Intec - Caesarstone có dòng Outdoor chuyên dụng riêng, cần kiểm tra mã có sẵn]'
    ]
  }
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'prj-the-metropole',
    title: 'Penthouse The Opera Residence – The Metropole Thủ Thiêm',
    category: 'Căn hộ Penthouse',
    year: '2024',
    location: 'TP. Thủ Đức, TP. Hồ Chí Minh',
    materialsUsed: [
      { material: 'Caesarstone Quartz', code: '5114', name: 'Calacatta Maximus' },
      { material: 'Đá nung kết Porcelain', code: 'PC-801', name: 'Calacatta Gold Statuario' }
    ],
    imageCover: '/src/assets/images/hero_luxury_stone_kitchen_1794475091639.jpg',
    imageGallery: [
      '/src/assets/images/hero_luxury_stone_kitchen_1794475091639.jpg',
      '/src/assets/images/project_penthouse_wall_1794475093100.jpg',
      '/src/assets/images/stone_factory_cnc_craft_1794475091629.jpg'
    ],
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    isRenovation: true,
    beforeImage: '/src/assets/images/project_penthouse_wall_1794475093100.jpg',
    afterImage: '/src/assets/images/hero_luxury_stone_kitchen_1794475091639.jpg',
    description: 'Dự án căn hộ penthouse 420m² view trọn sông Sài Gòn. IVH đảm nhiệm toàn bộ hạng mục gia công và lắp đặt đảo bếp nguyên khối dài 4.2m không mối nối lộ, kết hợp vách đá nung kết thông tầng cao 6.5m.',
    scopeOfWork: 'Khảo sát 3D Scanner, gia công mòi 45° bằng máy CNC tại nhà máy Tây Ninh, vận chuyển cẩu tháp lên tầng 32 và hoàn thiện.'
  },
  {
    id: 'prj-holm-residences',
    title: 'Biệt Thự Đơn Lập Holm Residences Thảo Điền',
    category: 'Biệt thự',
    year: '2023',
    location: 'Quận 2, TP. Hồ Chí Minh',
    materialsUsed: [
      { material: 'Caesarstone Quartz', code: '5140', name: 'Dreamy Carrara' },
      { material: 'Slate Lite', code: 'SL-101', name: 'Silver Grey Natural Slate' }
    ],
    imageCover: '/src/assets/images/project_penthouse_wall_1794475093100.jpg',
    imageGallery: [
      '/src/assets/images/project_penthouse_wall_1794475093100.jpg',
      '/src/assets/images/hero_luxury_stone_kitchen_1794475091639.jpg'
    ],
    isRenovation: false,
    description: 'Biệt thự ven sông sang trọng với phong cách kiến trúc nhiệt đới đương đại. Sử dụng Caesarstone 5140 cho toàn bộ 5 phòng tắm master và Slate Lite ốp vách cong tiêu điểm phòng giải trí.',
    scopeOfWork: 'Gia công mặt lavabo âm dốc liền khối và ốp vách đá phiến uốn cong bán kính R800mm.'
  },
  {
    id: 'prj-le-meridien',
    title: 'Tổng Thống Suite & Executive Lounge – Le Méridien Saigon',
    category: 'Khách sạn/Resort',
    year: '2024',
    location: 'Quận 1, TP. Hồ Chí Minh',
    materialsUsed: [
      { material: 'Lioli', code: 'LL-321', name: 'Arabescato Orobico Sintered' },
      { material: 'Ván gỗ Egger', code: 'H3303', name: 'Hamilton Oak Natural' }
    ],
    imageCover: '/src/assets/images/project_penthouse_wall_1794475093100.jpg',
    imageGallery: [
      '/src/assets/images/project_penthouse_wall_1794475093100.jpg',
      '/src/assets/images/stone_factory_cnc_craft_1794475091629.jpg'
    ],
    isRenovation: true,
    beforeImage: '/src/assets/images/project_penthouse_wall_1794475093100.jpg',
    afterImage: '/src/assets/images/hero_luxury_stone_kitchen_1794475091639.jpg',
    description: 'Cải tạo nâng cấp không gian phòng Tổng Thống tiêu chuẩn 5 sao quốc tế. Sự giao thoa giữa đá tấm lớn Lioli vân Ý và ván gỗ sồi mộc Egger tạo chiều sâu ấm áp và uy nghi.',
    scopeOfWork: 'Gia công quầy bar đón khách, vách đầu giường ốp đá kết hợp gỗ nan.'
  },
  {
    id: 'prj-landmark-81',
    title: 'Duplex Penthouse Landmark 81 Sky Villa',
    category: 'Căn hộ Penthouse',
    year: '2023',
    location: 'Quận Bình Thạnh, TP. Hồ Chí Minh',
    materialsUsed: [
      { material: 'Caesarstone Quartz', code: '5100', name: 'Vanilla Noir' },
      { material: 'Caesarstone Quartz', code: '5114', name: 'Calacatta Maximus' }
    ],
    imageCover: '/src/assets/images/hero_luxury_stone_kitchen_1794475091639.jpg',
    imageGallery: [
      '/src/assets/images/hero_luxury_stone_kitchen_1794475091639.jpg'
    ],
    isRenovation: false,
    description: 'Không gian sống trên mây với tông màu tương phản Dark Luxury. Đảo bếp đôi với mặt đá đen Vanilla Noir đối lập mặt đá trắng Calacatta Maximus tạo hiệu ứng thị giác đẳng cấp.',
    scopeOfWork: 'Gia công mặt bàn bếp chịu nhiệt, cạnh vát chỉ tinh xảo, thi công hoàn thiện trong 7 ngày.'
  }
];

export const ARTICLES_DATA: ArticleItem[] = [
  {
    id: 'news-1',
    title: 'Tại Sao Caesarstone Là Lựa Chọn Số 1 Cho Mặt Bếp Biệt Thự & Căn Hộ Hạng Sang?',
    category: 'Xu hướng thiết kế',
    date: '08/03/2026',
    author: 'Chuyên gia Kỹ thuật IVH',
    readTime: '5 phút đọc',
    isFeatured: true,
    coverImage: '/src/assets/images/hero_luxury_stone_kitchen_1794475091639.jpg',
    excerpt: 'Phân tích chi tiết về kết cấu 93% thạch anh tự nhiên, công nghệ nén chân không độc quyền và lý do các kiến trúc sư hàng đầu luôn chỉ định Caesarstone trong dự án cao cấp.',
    tableOfContents: [
      '1. Độ bền cơ học và chỉ số Mohs vượt trội',
      '2. Kháng ố vàng và chứng chỉ NSF an toàn thực phẩm',
      '3. Độ đồng nhất màu sắc và thẩm mỹ vân đá độc bản',
      '4. Tiêu chuẩn gia công mòi 45° của IVH tại Việt Nam'
    ],
    contentSections: [
      {
        heading: '1. Độ bền cơ học và chỉ số Mohs vượt trội',
        body: 'Thạch anh là một trong những khoáng vật cứng nhất trong tự nhiên, chỉ sau kim cương và corundum. Với hàm lượng thạch anh tự nhiên lên tới 90-93% kết hợp nhựa polymer hữu cơ cao cấp, đá Caesarstone sở hữu độ cứng chống trầy xước từ dao kéo kim loại trong sinh hoạt nấu nướng hàng ngày.'
      },
      {
        heading: '2. Kháng ố vàng và chứng chỉ NSF an toàn thực phẩm',
        body: 'Khác với đá granite hay cẩm thạch marble tự nhiên có các vi mao quản dễ hút nước tương, rượu vang đỏ và dầu mỡ gây ố vĩnh viễn, Caesarstone có bề mặt tuyệt đối không xốp (non-porous). Sản phẩm đạt chứng nhận quốc tế NSF 51 đảm bảo an toàn tuyệt đối khi tiếp xúc trực tiếp với thực phẩm.'
      },
      {
        heading: '3. Độ đồng nhất màu sắc và thẩm mỹ vân đá độc bản',
        body: 'Được nghiên cứu và sáng tạo bởi các nhà thiết kế hàng đầu thế giới, từng đường vân như Dreamy Carrara 5140 hay Calacatta Maximus 5114 mang độ sâu thẩm mỹ đa tầng, mô phỏng vẻ đẹp kỳ vĩ của thiên nhiên nhưng khắc phục hoàn toàn nhược điểm nứt ngầm của đá tự nhiên.'
      },
      {
        heading: '4. Tiêu chuẩn gia công mòi 45° của IVH tại Việt Nam',
        body: 'INTEC VIETNAM HOLDINGS tự hào là nhà phân phối độc quyền Caesarstone tại Việt Nam. Toàn bộ đội ngũ kỹ sư và thợ gia công đều được đào tạo theo quy chuẩn công nghệ cao từ Nhật Bản, cam kết ghép cạnh kín mí, bo vát sắc sảo và chế độ bảo hành 25 năm chính hãng.'
      }
    ]
  },
  {
    id: 'news-2',
    title: 'Khai Trương Showroom Mới IVH Tại Quận 7: Trải Nghiệm Không Gian Mẫu Vật Liệu Đẳng Cấp',
    category: 'Khai trương showroom & sự kiện',
    date: '22/02/2026',
    author: 'Ban Truyền Thông IVH',
    readTime: '4 phút đọc',
    isFeatured: false,
    coverImage: '/src/assets/images/project_penthouse_wall_1794475093100.jpg',
    excerpt: 'Showroom tọa lạc tại số 17A Đường số 36, P. Tân Hưng, TP.HCM quy tụ hơn 120 mẫu slab đá Caesarstone, đá nung kết khổ lớn và bộ mẫu ván gỗ Egger mới nhất.',
    tableOfContents: [
      '1. Không gian trưng bày slab đá thực tế 1:1',
      '2. Phòng thử vật liệu Material Library dành cho Kiến trúc sư',
      '3. Ưu đãi đặc quyền cho đối tác thiết kế và nhà thầu'
    ],
    contentSections: [
      {
        heading: '1. Không gian trưng bày slab đá thực tế 1:1',
        body: 'Hiểu được rằng hình ảnh catalogue không thể lột tả hết chiều sâu vân đá và cảm giác xúc giác khi chạm vào bề mặt, IVH đầu tư showroom với các module bếp và phòng tắm thực tế, cho phép khách hàng cảm nhận trực quan từng bề mặt Polished, Honed hay Suede.'
      },
      {
        heading: '2. Phòng thử vật liệu Material Library dành cho Kiến trúc sư',
        body: 'Khu vực chuyên biệt với hệ thống chiếu sáng chuẩn nhiệt độ màu CRI 95+, giúp các kiến trúc sư và nhà thiết kế nội thất dễ dàng phối hợp bảng màu đá, ván gỗ Egger và kim loại dưới góc nhìn chân thực nhất.'
      },
      {
        heading: '3. Ưu đãi đặc quyền cho đối tác thiết kế và nhà thầu',
        body: 'Nhân dịp mở rộng không gian trải nghiệm, IVH cung cấp bộ mẫu sample box cao cấp miễn phí tận văn phòng cho các công ty tư vấn thiết kế và chế độ chiết khấu dự án hấp dẫn.'
      }
    ]
  },
  {
    id: 'news-3',
    title: 'Quy Trình Gia Công Cạnh Mòi 45° Chuẩn Nhật Bản Tại Nhà Máy IVH',
    category: 'Kinh nghiệm thi công',
    date: '15/01/2026',
    author: 'Kỹ sư Trưởng Nhà máy IVH',
    readTime: '6 phút đọc',
    isFeatured: false,
    coverImage: '/src/assets/images/stone_factory_cnc_craft_1794475091629.jpg',
    excerpt: 'Khám phá quy trình 3 bước xử lý cạnh đá: từ đo đạc laser 3D đến cắt cầu CNC 5 trục và kỹ thuật ép keo đồng chất giấu mí ghép hoàn hảo.',
    tableOfContents: [
      '1. Khảo sát hiện trạng bằng công nghệ Laser 3D',
      '2. Lập trình cắt mòi nước 45 độ trên máy CNC 5 trục',
      '3. Ép cữ thủy lực và mài đánh bóng thủ công tinh xảo'
    ],
    contentSections: [
      {
        heading: '1. Khảo sát hiện trạng bằng công nghệ Laser 3D',
        body: 'Mọi bức tường thực tế đều có sai số độ nghiêng. IVH sử dụng thiết bị quét laser kỹ thuật số để dựng mô hình CAD 3D chính xác đến từng milimet trước khi tiến hành cắt slab đá giá trị cao.'
      },
      {
        heading: '2. Lập trình cắt mòi nước 45 độ trên máy CNC 5 trục',
        body: 'Máy cắt cầu công nghệ cao được làm mát liên tục bằng nước áp lực để ngăn chặn ứng suất nhiệt gây giòn mép đá. Đường cắt sắc gọn như dao mổ, cho góc ghép 45° khít tuyệt đối.'
      },
      {
        heading: '3. Ép cữ thủy lực và mài đánh bóng thủ công tinh xảo',
        body: 'Kỹ thuật viên sử dụng keo chuyên dụng pha trùng mã màu của tấm đá và dùng cữ ép định vị phẳng. Bước hoàn thiện đánh bóng bằng tay tỉ mỉ theo tiêu chuẩn thẩm mỹ khắt khe của Nhật Bản.'
      }
    ]
  }
];

export const FAQS = [
  {
    question: 'INTEC VIETNAM HOLDINGS có phải là nhà phân phối độc quyền Caesarstone tại Việt Nam không?',
    answer: 'Đúng vậy. IVH là nhà phân phối độc quyền chính thức của thương hiệu đá thạch anh cao cấp Caesarstone tại thị trường Việt Nam từ năm 2022. Tất cả sản phẩm đều có đầy đủ chứng nhận xuất xứ CO/CQ, mã truy xuất nguồn gốc điện tử và tem bảo hành 25 năm từ hãng.'
  },
  {
    question: 'Thời gian khảo sát, gia công và lắp đặt một bộ mặt bếp là bao lâu?',
    answer: 'Thông thường sau khi khảo sát bằng máy đo laser kỹ thuật số và chốt bản vẽ kỹ thuật Shop Drawing, thời gian gia công tại xưởng chuẩn Nhật của IVH từ 3 - 5 ngày làm việc. Quá trình lắp đặt hoàn thiện tại công trình chỉ mất từ 4 - 8 giờ trong ngày.'
  },
  {
    question: 'Đá thạch anh Caesarstone và đá nung kết Porcelain khác nhau thế nào?',
    answer: 'Caesarstone cấu tạo từ 90-93% thạch anh tự nhiên kết dính bằng nhựa polymer, mang lại cảm giác vân sâu mềm mại, độ dẻo dai chống sứt mẻ góc cạnh tốt hơn và màu sắc ấm áp; chuyên dụng cho nội thất (bếp, tắm, vách). Đá nung kết Porcelain làm từ khoáng sét tự nhiên nung ở nhiệt độ cực cao 1200°C, cho khả năng chịu nhiệt trực tiếp lên đến 1000°C và kháng tia UV tuyệt đối nên phù hợp cho cả mặt dựng ngoài trời và bàn nướng BBQ.'
  },
  {
    question: 'Làm thế nào để nhận bộ mẫu thực tế (Sample Box) tại văn phòng thiết kế?',
    answer: 'Quý đối tác kiến trúc sư, nhà thầu hoặc chủ đầu tư chỉ cần bấm vào nút "Đặt lịch xem mẫu" hoặc liên hệ Hotline +84 (028) 7307.8988. Chuyên viên IVH sẽ gửi tận nơi hộp mẫu đá và catalogue miễn phí trong vòng 24 giờ.'
  }
];

// Sitemap and WordPress 301 Redirect Table for Agency Review
export const SITEMAP_AND_REDIRECTS = {
  sitemap: [
    {
      url: '/',
      name: 'Trang chủ (Home)',
      wireframe: 'Hero Video Công Trình → 4 Lối Vào Nhanh → 5 Danh Mục Vật Liệu → Chọn Đá Theo Không Gian → Dự Án & Quy Trình 3 Bước Nhà Máy → Sản Phẩm Mới → Tin Tức → Footer',
      status: 'Live & Hoàn thiện'
    },
    {
      url: '/san-pham',
      name: 'Sản phẩm (Products Catalog)',
      wireframe: 'Lưới Thẻ Thống Nhất (Slab + Zoom) → Bộ Lọc Đa Tiêu Chí (Vật Liệu, Tông Màu, Họa Tiết, Bề Mặt, Độ Dày, Ứng Dụng) → Chi Tiết Sản Phẩm Modal (Gallery, Bảng Specs, Nút Báo Giá & Đặt Mẫu, Hướng Dẫn Bảo Dưỡng, Màu Tương Tự)',
      status: 'Live & Hoàn thiện'
    },
    {
      url: '/khong-gian',
      name: 'Không gian (Spaces Showcase & Kitchen Visualizer)',
      wireframe: 'Trang Từng Không Gian: Mặt Bàn Bếp (Có Trình Giả Lập Đổi Màu Đá 4 Phong Cách), Phòng Tắm, Ốp Vách, Sàn Nhà, Ngoài Trời → Thông Số Kỹ Thuật & Cảnh Báo [Cần xác nhận Intec] → Mẫu Phù Hợp',
      status: 'Live & Hoàn thiện'
    },
    {
      url: '/du-an',
      name: 'Dự án (Projects & Case Studies)',
      wireframe: 'Lưới Ảnh Lớn Công Trình Thực Tế → Bộ Lọc Loại Dự Án & Vật Liệu → Chi Tiết Công Trình (Video, Vật Liệu & Mã Màu Sử Dụng, Link Xem Mẫu) → Thanh Kéo So Sánh Trước & Sau (Before/After Slider)',
      status: 'Live & Hoàn thiện'
    },
    {
      url: '/tin-tuc',
      name: 'Tin tức & Tri thức vật liệu (News & Editorial)',
      wireframe: 'Bài Viết Nổi Bật → 4 Chuyên Mục → Chi Tiết Bài Viết (Mục Lục Tự Động TOC, Nội Dung Kỹ Thuật, Bài Liên Quan, Hộp Form Nhận Báo Giá Chân Bài)',
      status: 'Live & Hoàn thiện'
    },
    {
      url: '/ho-tro',
      name: 'Hỗ trợ & Báo giá (Support & Quote)',
      wireframe: 'Chính Sách Bảo Hành 25 Năm → Hướng Dẫn Bảo Dưỡng Đá → FAQ Accordion → Tải Catalog PDF → Form Báo Giá Đính Kèm File Bản Vẽ CAD/PDF → Thông Tin Văn Phòng & Nhà Máy Tây Ninh',
      status: 'Live & Hoàn thiện'
    },
    {
      url: '/ve-intec',
      name: 'Về Intec (About IVH & Factory)',
      wireframe: 'Lịch Sử Thành Lập 2022 → Năng Lực Nhà Phân Phối Độc Quyền Caesarstone → Năng Lực Gia Công Xưởng Chuẩn Nhật Bản → Tuyển Dụng & Đối Tác',
      status: 'Live & Hoàn thiện'
    }
  ],
  redirects301: [
    { oldUrl: '/product-category/caesarstone-quartz/', newUrl: '/san-pham?material=Caesarstone+Quartz', code: '301 Permanent' },
    { oldUrl: '/da-nung-ket-porcelain/', newUrl: '/san-pham?material=%C4%90%C3%A1+nung+k%E1%BA%BFt+Porcelain', code: '301 Permanent' },
    { oldUrl: '/khong-gian-bep/', newUrl: '/khong-gian?space=mat-ban-bep', code: '301 Permanent' },
    { oldUrl: '/cong-trinh-thuc-te/', newUrl: '/du-an', code: '301 Permanent' },
    { oldUrl: '/lien-he-bao-gia/', newUrl: '/ho-tro#bao-gia', code: '301 Permanent' },
    { oldUrl: '/chinh-sach-bao-hanh/', newUrl: '/ho-tro#bao-hanh', code: '301 Permanent' }
  ]
};

export interface FabricatedItem {
  id: string;
  title: string;
  category: string;
  tagline: string;
  image: string;
  features: string[];
  spaceSlug: string;
}

export const FABRICATED_ITEMS: FabricatedItem[] = [
  {
    id: 'fab-bep',
    title: 'Mặt Bàn Bếp & Đảo Bếp Khối Mòi 45°',
    category: 'Gia công Bếp',
    tagline: 'Gia công mòi nước 45° giấu mí, khoét chậu âm CNC phẳng mặt',
    image: '/src/assets/images/hero_luxury_stone_kitchen_1794475091639.jpg',
    features: [
      'Cắt mòi 45° bằng máy CNC 5 trục ép keo đồng chất giấu mí nối',
      'Khoét bồn rửa âm bàn bo góc R ≥ 10mm triệt tiêu vi nứt',
      'Đạt chứng nhận an toàn thực phẩm quốc tế NSF 51'
    ],
    spaceSlug: 'mat-ban-bep'
  },
  {
    id: 'fab-ban',
    title: 'Bàn Ăn & Bàn Trà Nghệ Thuật',
    category: 'Nội thất Bàn đá',
    tagline: 'Mặt đá thạch anh & nung kết kết hợp khung chân kim loại / gỗ sồi',
    image: '/src/assets/images/product_quartz_calacatta_1794475092279.jpg',
    features: [
      'Bo viền vát cạnh Eased / Bullnose tinh xảo chống sứt mẻ',
      'Khung chân chịu lực định hình gia cố tiêu chuẩn Nhật',
      'Chống ố cà phê, rượu vang và thức ăn nóng trực tiếp'
    ],
    spaceSlug: 'mat-ban-bep'
  },
  {
    id: 'fab-ke',
    title: 'Đồ Kệ Trang Trí & Tủ Rượu Luxury',
    category: 'Đồ kệ trang trí',
    tagline: 'Đợt kệ đá nung kết 12mm & Slate Lite siêu mỏng tích hợp LED âm',
    image: '/src/assets/images/project_penthouse_wall_1794475093100.jpg',
    features: [
      'Gia công mỏng nhẹ với đá phiến Slate Lite Đức 2mm',
      'Tích hợp rãnh nhôm ray LED hắt sáng viền tinh tế',
      'Chịu tải trọng vật phẩm trang trí và chai rượu nặng'
    ],
    spaceSlug: 'op-vach'
  },
  {
    id: 'fab-lavabo',
    title: 'Lavabo Âm Liền Khối Đúc Liền',
    category: 'Phòng tắm & Spa',
    tagline: 'Chậu rửa âm đá liền khối dốc nước thoát tự nhiên không mối silicone',
    image: '/src/assets/images/project_penthouse_wall_1794475093100.jpg',
    features: [
      'Độ dốc đáy 2% thoát nước nhanh chống ứ đọng',
      'Bề mặt đá không xốp kháng nấm mốc 100%',
      'Gia công phẳng khít liền lạc với bàn trang điểm'
    ],
    spaceSlug: 'phong-tam'
  },
  {
    id: 'fab-bar',
    title: 'Đảo Quầy Bar & Quầy Lễ Tân Reception',
    category: 'Quầy bar & Lễ tân',
    tagline: 'Khối đá nung kết khổ lớn uốn lượn và hiệu ứng đèn hắt sang trọng',
    image: '/src/assets/images/hero_luxury_stone_kitchen_1794475091639.jpg',
    features: [
      'Tấm Lioli 3200x1600mm phủ trọn mặt quầy không vết cắt ngang',
      'Gia cố khung thép chịu lực chống rung lắc',
      'Đẳng cấp đón tiếp khách hàng cho văn phòng & resort'
    ],
    spaceSlug: 'op-vach'
  },
  {
    id: 'fab-vach',
    title: 'Vách Tivi & Lò Sưởi Bookmatched',
    category: 'Vách tiêu điểm',
    tagline: 'Bức tranh đá nung kết khổ lớn ghép vân đối xứng liên tục A-B',
    image: '/src/assets/images/project_penthouse_wall_1794475093100.jpg',
    features: [
      'Vân đối xứng Bookmatched tráng lệ nhân đôi không gian',
      'Chịu nhiệt lò sưởi an toàn chống cháy tuyệt đối',
      'Hệ thống bát treo cơ học inox 304 tiêu chuẩn kết cấu'
    ],
    spaceSlug: 'op-vach'
  }
];

export interface HettichCategoryItem {
  id: string;
  code: string;
  title: string;
  series: string;
  tagline: string;
  image: string;
  highlights: string[];
  application: string;
}

export const HETTICH_CATEGORIES: HettichCategoryItem[] = [
  {
    id: 'het-hinges',
    code: 'Bản lề Sensys',
    title: 'Hệ Bản Lề Giảm Chấn Tích Hợp',
    series: 'Sensys · Intermat · Veosys Inox',
    tagline: 'Góc tự đóng rộng kỷ lục 35°, đóng êm mượt tuyệt đối không tiếng động theo chuẩn kỹ thuật Đức.',
    image: '/src/assets/images/hero_luxury_stone_kitchen_1794475091639.jpg',
    highlights: [
      'Tích hợp giảm chấn ẩn Silent System ngay trong thân bản lề',
      'Tháo lắp nhanh bằng nút nhấn, căn chỉnh 3 chiều chính xác',
      'Phiên bản Veosys thép không gỉ chuyên dụng cho khu vực ẩm và ngoài trời'
    ],
    application: 'Tủ bếp · Tủ áo · Tủ phòng tắm'
  },
  {
    id: 'het-drawers',
    code: 'Ngăn kéo AvanTech YOU',
    title: 'Hệ Ngăn Kéo Thành Mỏng Cao Cấp',
    series: 'AvanTech YOU · InnoTech Atira',
    tagline: 'Thành ngăn kéo siêu mỏng 13mm không lộ vít, dễ dàng tùy biến ốp đá, gỗ hoặc kính thanh bên.',
    image: '/src/assets/images/stone_factory_cnc_craft_1794475091629.jpg',
    highlights: [
      'Độ dày thành chỉ 13mm sắc nét, tối ưu không gian chứa đồ',
      'Tải trọng linh hoạt từ 30kg đến 70kg cho ngăn kéo lớn',
      'Tùy chọn dải đèn LED hắt sáng tự động khi mở ngăn kéo'
    ],
    application: 'Đảo bếp · Tủ trang sức · Tủ đồ khô'
  },
  {
    id: 'het-runners',
    code: 'Ray trượt Quadro & Actro',
    title: 'Hệ Ray Trượt Âm Giảm Chấn',
    series: 'Quadro V6 · Actro 5D',
    tagline: 'Cơ cấu bi thép dẫn hướng đồng bộ gắn ẩn dưới đáy ngăn kéo, trượt nhẹ êm ngay cả khi chứa tải nặng.',
    image: '/src/assets/images/project_penthouse_wall_1794475093100.jpg',
    highlights: [
      'Điều chỉnh khe hở cánh mặt ngăn kéo 5 chiều không cần dụng cụ',
      'Độ bền thử nghiệm trên 100.000 chu kỳ đóng mở chuẩn LGA Đức',
      'Tương thích hoàn hảo với hệ ván gỗ Egger 15mm – 20mm'
    ],
    application: 'Hộc tủ bếp · Tủ hồ sơ · Bàn đảo'
  },
  {
    id: 'het-sliding',
    code: 'Cửa trượt WingLine L',
    title: 'Hệ Cửa Trượt & Cửa Xếp Gập Cánh Lớn',
    series: 'WingLine L · TopLine XL · SlideLine M',
    tagline: 'Giải pháp cửa xếp gập Panorama mở trọn toàn bộ khoang tủ chỉ với một chạm tay nhẹ nhàng.',
    image: '/src/assets/images/hero_luxury_stone_kitchen_1794475091639.jpg',
    highlights: [
      'Chịu tải cánh cửa lớn cao đến 2.6m và nặng đến 100kg/cánh',
      'Cơ chế Pull to Move đóng mở tự động mượt mà không ray sàn',
      'Tạo mặt phẳng liền mạch che gọn khu vực máy pha chế và bếp phụ'
    ],
    application: 'Hệ tủ kịch trần · Phòng thay đồ Walk-in'
  },
  {
    id: 'het-kitchen-org',
    code: 'Tổ chức không gian',
    title: 'Phụ Kiện Tủ Bếp & Khay Chia Mô-Đun',
    series: 'OrgaTray · CargoTech · Corner Solutions',
    tagline: 'Tối ưu từng centimet góc chết tủ bếp và phân chia dao thớt, gia vị khoa học chuẩn Châu Âu.',
    image: '/src/assets/images/product_quartz_calacatta_1794475092279.jpg',
    highlights: [
      'Hệ khay chia OrgaTray đồng bộ màu Anthracite hoặc gỗ tự nhiên',
      'Kệ góc liên hoàn LeMans xoay trượt mượt mà chịu tải cao',
      'Tích hợp đồng bộ trong thiết kế đảo bếp mặt đá Caesarstone'
    ],
    application: 'Khoang bếp góc · Ngăn kéo gia vị & dao thìa'
  },
  {
    id: 'het-push',
    code: 'Push to Open Silent',
    title: 'Giải Pháp Tủ Phẳng Không Tay Nắm',
    series: 'Push to Open Silent · Easys',
    tagline: 'Chạm nhẹ mặt cánh hoặc ngăn kéo để tự động bật mở, kết hợp giảm chấn êm ái khi đẩy đóng lại.',
    image: '/src/assets/images/stone_factory_cnc_craft_1794475091629.jpg',
    highlights: [
      'Loại bỏ tay nắm lồi giúp bề mặt tủ gỗ Egger & mặt đá phẳng tuyệt đối',
      'Cơ chế tích hợp cơ học bền bỉ, hỗ trợ đóng mở cho tủ lạnh âm Easys',
      'Độ nhạy kích hoạt chính xác trên toàn bộ bề mặt cánh lớn'
    ],
    application: 'Nội thất tối giản · Tủ lạnh âm · Tủ rượu'
  }
];


