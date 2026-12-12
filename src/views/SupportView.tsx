import React, { useState, useEffect } from 'react';
import { COMPANY_INFO, FAQS } from '../data/catalogData';
import { FIVE_MATERIAL_LINES, IVH_SETTINGS } from '../data/ivhData';
import { 
  ShieldCheck, Wrench, Download, Send, Phone, Mail, MapPin, 
  Clock, CheckCircle2, Upload, ChevronDown, ChevronUp 
} from 'lucide-react';

interface SupportViewProps {
  initialSubTab?: string;
  onOpenQuoteModal: (pref?: string) => void;
}

export const SupportView: React.FC<SupportViewProps> = ({
  initialSubTab = 'quote',
  onOpenQuoteModal
}) => {
  const [activeTab, setActiveTab] = useState<string>(initialSubTab);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [careLineKey, setCareLineKey] = useState<string>(FIVE_MATERIAL_LINES[0].key);

  useEffect(() => {
    if (initialSubTab) {
      setActiveTab(initialSubTab);
    }
  }, [initialSubTab]);

  // Form states
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState('Căn hộ cao cấp');
  const [application, setApplication] = useState('Mặt bàn bếp & Đảo bếp');
  const [colorCode, setColorCode] = useState('');
  const [fileAttachment, setFileAttachment] = useState<File | null>(null);
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Catalog download simulation
  const [downloadSuccess, setDownloadSuccess] = useState<string | null>(null);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 600);
  };

  const handleCatalogDownload = (name: string) => {
    setDownloadSuccess(name);
    setTimeout(() => setDownloadSuccess(null), 4000);
  };

  // Schema.org FAQPage JSON-LD Structured Data for Enhanced Google Search Snippets
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      {/* Schema.org FAQPage JSON-LD markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Page Header */}
      <div className="border-b border-stone-200 pb-6">
        <div className="text-xs uppercase font-bold text-[#0d3b30] tracking-widest mb-1">
          Đồng Hành Kỹ Thuật &amp; Khách Hàng
        </div>
        <h1 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-stone-900">
          Trung Tâm Hỗ Trợ, Bảo Hành &amp; Báo Giá
        </h1>
        <p className="text-xs sm:text-sm text-stone-600 mt-1 max-w-2xl">
          Tra cứu chính sách bảo hành chính hãng Caesarstone 25 năm, hướng dẫn chăm sóc đá, câu hỏi thường gặp, tải tài liệu kỹ thuật và gửi thông tin nhận báo giá dự toán.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none border-b border-stone-200">
        {[
          { id: 'quote', label: '1. Liên Hệ & Báo Giá Trực Tiếp' },
          { id: 'warranty', label: '2. Chính Sách Bảo Hành' },
          { id: 'maintenance', label: '3. Hướng Dẫn Bảo Dưỡng' },
          { id: 'faq', label: '4. Câu Hỏi Thường Gặp (FAQ)' },
          { id: 'catalog', label: '5. Tải Bảng Màu & Catalog' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
              activeTab === tab.id
                ? 'bg-[#0d3b30] text-white shadow-xs'
                : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 1: Quote Form & Corporate Contacts */}
      {activeTab === 'quote' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Form */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-stone-200 shadow-sm space-y-6">
            <div>
              <h2 className="font-serif-luxury text-2xl font-bold text-stone-900">
                Gửi Yêu Cầu Dự Toán &amp; Bản Vẽ
              </h2>
              <p className="text-xs text-stone-500 mt-1">
                Kỹ sư dự toán IVH sẽ bóc tách khối lượng và phản hồi bằng văn bản trong vòng 2 giờ làm việc.
              </p>
            </div>

            {isSubmitted ? (
              <div className="p-8 text-center bg-emerald-50 rounded-xl border border-emerald-200">
                <CheckCircle2 className="w-12 h-12 text-[#0d3b30] mx-auto mb-3" />
                <h4 className="font-bold text-stone-900 text-base mb-1">Đã Nhận Thông Tin Thành Công!</h4>
                <p className="text-xs text-stone-600 max-w-sm mx-auto mb-4">
                  Cảm ơn Quý khách {fullName}. Kỹ sư IVH sẽ gọi lại qua số {phone} để tư vấn chi tiết.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="px-4 py-2 bg-[#0d3b30] text-white text-xs font-semibold rounded-lg hover:bg-[#07221c] transition-colors cursor-pointer"
                >
                  Gửi Yêu Cầu Khác
                </button>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">
                      Họ và tên Quý khách <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Nguyễn Văn A"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full px-3 py-2 text-xs border border-stone-300 rounded-lg focus:outline-none focus:border-[#0d3b30]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">
                      Số điện thoại <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="0908 xxx xxx"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3 py-2 text-xs border border-stone-300 rounded-lg focus:outline-none focus:border-[#0d3b30]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Email nhận báo giá
                  </label>
                  <input
                    type="email"
                    placeholder="email@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-stone-300 rounded-lg focus:outline-none focus:border-[#0d3b30]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">
                      Loại công trình
                    </label>
                    <select
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                      className="w-full px-3 py-2 text-xs border border-stone-300 rounded-lg bg-white focus:outline-none focus:border-[#0d3b30]"
                    >
                      <option value="Căn hộ cao cấp">Căn hộ cao cấp</option>
                      <option value="Biệt thự">Biệt thự</option>
                      <option value="Khách sạn / Resort">Khách sạn / Resort</option>
                      <option value="Văn phòng hạng A">Văn phòng hạng A</option>
                      <option value="Nhà hàng / Showroom">Nhà hàng / Showroom</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">
                      Ứng dụng
                    </label>
                    <select
                      value={application}
                      onChange={(e) => setApplication(e.target.value)}
                      className="w-full px-3 py-2 text-xs border border-stone-300 rounded-lg bg-white focus:outline-none focus:border-[#0d3b30]"
                    >
                      <option value="Mặt bàn bếp & Đảo bếp">Mặt bàn bếp &amp; Đảo bếp</option>
                      <option value="Phòng tắm & Lavabo">Phòng tắm &amp; Lavabo</option>
                      <option value="Ốp vách tiêu điểm">Ốp vách tiêu điểm</option>
                      <option value="Sàn nhà & Cầu thang">Sàn nhà &amp; Cầu thang</option>
                      <option value="Ngoài trời & Mặt tiền">Ngoài trời &amp; Mặt tiền</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Mã màu đá quan tâm (ví dụ 5140, 5114, PC-801...)
                  </label>
                  <input
                    type="text"
                    placeholder="Gõ mã màu hoặc tên vân..."
                    value={colorCode}
                    onChange={(e) => setColorCode(e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-stone-300 rounded-lg focus:outline-none focus:border-[#0d3b30]"
                  />
                </div>

                {/* File attachment */}
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Đính kèm bản vẽ kỹ thuật (CAD / PDF / DWG / JPG)
                  </label>
                  <div className="border border-dashed border-stone-300 rounded-lg p-3 text-center bg-stone-50">
                    <input
                      type="file"
                      id="upload-support-file"
                      className="hidden"
                      onChange={(e) => {
                        if (e.target.files && e.target.files[0]) {
                          setFileAttachment(e.target.files[0]);
                        }
                      }}
                    />
                    <label htmlFor="upload-support-file" className="cursor-pointer block">
                      <Upload className="w-4 h-4 text-stone-400 mx-auto mb-1" />
                      {fileAttachment ? (
                        <div className="text-xs text-emerald-800 font-semibold">
                          {fileAttachment.name} ({(fileAttachment.size / 1024).toFixed(0)} KB)
                        </div>
                      ) : (
                        <div className="text-xs text-stone-500">
                          Bấm để tải tệp bản vẽ đính kèm (tối đa 25MB)
                        </div>
                      )}
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Yêu cầu kỹ thuật hoặc quy cách cạnh ghép mòi
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Ví dụ: Cạnh ghép mòi 45 độ dày 40mm, khoét chậu âm bán nguyệt..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-stone-300 rounded-lg focus:outline-none focus:border-[#0d3b30]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 bg-[#0d3b30] hover:bg-[#07221c] text-white text-xs sm:text-sm font-semibold rounded-lg shadow-sm transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4 text-amber-400" />
                  <span>{isSubmitting ? 'Đang gửi...' : 'Gửi Yêu Cầu Báo Giá Kỹ Thuật'}</span>
                </button>
              </form>
            )}
          </div>

          {/* Corporate Office & Factory Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-stone-50 p-6 sm:p-7 rounded-2xl border border-stone-200 space-y-4">
              <h3 className="font-serif-luxury text-xl font-bold text-stone-900">
                Thông Tin Trụ Sở &amp; Xưởng Sản Xuất
              </h3>

              <div className="space-y-4 text-xs">
                {/* Office */}
                <div className="flex items-start gap-3 p-3 bg-white rounded-lg border border-stone-200">
                  <MapPin className="w-5 h-5 text-[#0d3b30] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-stone-900 text-sm">Văn Phòng &amp; Showroom TP.HCM:</div>
                    <div className="text-stone-600 mt-0.5 leading-relaxed">{COMPANY_INFO.officeAddress}</div>
                    <div className="text-stone-400 mt-1 flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {COMPANY_INFO.showroomHours}
                    </div>
                  </div>
                </div>

                {/* Factory */}
                <div className="flex items-start gap-3 p-3 bg-white rounded-lg border border-stone-200">
                  <Wrench className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-stone-900 text-sm">Nhà Máy Gia Công Công Nghệ Cao:</div>
                    <div className="text-stone-600 mt-0.5 leading-relaxed">{COMPANY_INFO.factoryAddress}</div>
                    <div className="text-emerald-700 font-semibold mt-1">
                      * Trang bị máy cắt CNC 5 trục, thợ đào tạo tại Nhật Bản
                    </div>
                  </div>
                </div>

                {/* Hotline */}
                <div className="flex items-center gap-3 p-3 bg-white rounded-lg border border-stone-200">
                  <Phone className="w-5 h-5 text-[#0d3b30] shrink-0" />
                  <div>
                    <div className="font-bold text-stone-900 text-sm">Điện Thoại Cố Định:</div>
                    <a href={`tel:${COMPANY_INFO.phoneCall}`} className="text-sm font-bold text-[#0d3b30] hover:underline">
                      {COMPANY_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-center gap-3 p-3 bg-white rounded-lg border border-stone-200">
                  <Mail className="w-5 h-5 text-[#0d3b30] shrink-0" />
                  <div>
                    <div className="font-bold text-stone-900 text-sm">Email Chính Thức:</div>
                    <a href={`mailto:${COMPANY_INFO.email}`} className="text-xs text-stone-700 hover:underline">
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>

                {/* Social channels pending confirmation */}
                <div className="p-3 bg-white rounded-lg border border-stone-200 space-y-1">
                  <div className="font-bold text-stone-900 text-xs">Kênh Truyền Thông Chính Thức:</div>
                  <div className="text-[11px] text-stone-500 flex flex-wrap gap-x-2 gap-y-1">
                    {IVH_SETTINGS.socialLinks.map((s) => (
                      <a
                        key={s.name}
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-stone-900 underline-offset-2 hover:underline"
                      >
                        {s.note ? `${s.name} (${s.note})` : s.name}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Interactive Map Visual Simulator */}
              <div className="rounded-xl overflow-hidden border border-stone-200 aspect-[16/9] relative bg-stone-200">
                <iframe
                  title="Bản đồ Showroom IVH Quận 7 TP.HCM"
                  src="https://maps.google.com/maps?q=17A%20%C4%90%C6%B0%E1%BB%9Dng%20s%E1%BB%91%2036,%20T%C3%A2n%20H%C6%B0ng,%20Qu%E1%BA%ADn%207,%20H%E1%BB%93%20Ch%C3%AD%20Minh&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  className="w-full h-full border-0"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: Warranty across all 5 lines */}
      {activeTab === 'warranty' && (
        <div className="bg-white p-6 sm:p-8 border border-[#E5E0D8] shadow-sm space-y-8 max-w-5xl mx-auto">
          <div className="border-b border-[#E5E0D8] pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs uppercase font-bold text-[#1F4D3A] tracking-wider">
                Cam Kết Bảo Hành Theo Dòng Vật Liệu
              </span>
              <h2 className="font-display-arch text-2xl font-light text-[#1E1E1E] mt-1">
                Chính Sách Bảo Hành &amp; Kích Hoạt Điện Tử
              </h2>
              <p className="text-xs text-[#6B6660] mt-1">
                Áp dụng cho sản phẩm do INTEC VIETNAM HOLDINGS (IVH) cung cấp và gia công lắp đặt hoàn thiện. Các điều khoản thời hạn chi tiết được đánh dấu chờ Intec xác nhận.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenQuoteModal('Kích hoạt / Tra cứu bảo hành IVH')}
              className="px-4 py-2 bg-[#1F4D3A] text-white text-xs font-medium cursor-pointer shrink-0"
            >
              Tra cứu &amp; Đăng ký bảo hành
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {FIVE_MATERIAL_LINES.map((line) => (
              <div
                key={line.key}
                className="p-5 bg-[#FAF8F5] border border-[#E5E0D8] border-t-4 space-y-2.5"
                style={{ borderTopColor: line.accentColor }}
              >
                <div className="flex items-center justify-between gap-2">
                  <ShieldCheck className="w-5 h-5" style={{ color: line.accentColor }} />
                  <span className="text-[10px] uppercase tracking-wider text-[#6B6660]">
                    {line.shortName}
                  </span>
                </div>
                <h4 className="font-medium text-[#1E1E1E] text-sm">{line.displayName}</h4>
                <div className="text-sm font-medium text-[#1F4D3A]">
                  {line.comparison.warranty}
                </div>
                <p className="text-xs text-[#5E5954] leading-relaxed">
                  {line.intro} Điều kiện bảo hành theo chứng từ CO/CQ và phiếu bàn giao nghiệm thu của IVH.
                </p>
              </div>
            ))}

            <div className="p-5 bg-[#FAF8F5] border border-[#E5E0D8] border-t-4 border-t-[#1F4D3A] space-y-2.5">
              <Wrench className="w-5 h-5 text-[#1F4D3A]" />
              <h4 className="font-medium text-[#1E1E1E] text-sm">Gia Công Mòi Nước 45° &amp; Lắp Đặt</h4>
              <div className="text-sm font-medium text-[#1F4D3A]">[Cần xác nhận thời hạn từ Intec]</div>
              <p className="text-xs text-[#5E5954] leading-relaxed">
                Bảo hành kết cấu keo nối đồng màu và đường cắt CNC 5 trục thực hiện tại nhà máy Tây Ninh.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: Maintenance Guide by Line */}
      {activeTab === 'maintenance' && (
        <div className="bg-white p-6 sm:p-8 border border-[#E5E0D8] shadow-sm space-y-6 max-w-5xl mx-auto text-xs sm:text-sm">
          <div className="border-b border-[#E5E0D8] pb-4">
            <h2 className="font-display-arch text-2xl font-light text-[#1E1E1E]">
              Hướng Dẫn Vệ Sinh &amp; Bảo Dưỡng Theo Từng Dòng Vật Liệu
            </h2>
            <p className="text-xs text-[#6B6660] mt-1">
              Chọn dòng vật liệu bên dưới để xem khuyến cáo vệ sinh, hóa chất tránh dùng và điều kiện sử dụng an toàn.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {FIVE_MATERIAL_LINES.map((line) => {
              const active = careLineKey === line.key;
              return (
                <button
                  key={line.key}
                  type="button"
                  onClick={() => setCareLineKey(line.key)}
                  className={`px-3.5 py-2 text-xs font-medium border cursor-pointer transition-colors ${
                    active
                      ? 'bg-[#1E1E1E] text-white border-[#1E1E1E]'
                      : 'bg-[#FAF8F5] text-[#1E1E1E] border-[#DED8CE] hover:border-[#1E1E1E]'
                  }`}
                  style={active ? { borderBottomWidth: '3px', borderBottomColor: line.accentColor } : undefined}
                >
                  {line.displayName}
                </button>
              );
            })}
          </div>

          {FIVE_MATERIAL_LINES.filter((l) => l.key === careLineKey).map((line) => (
            <div key={line.key} className="space-y-4">
              <div
                className="p-5 bg-[#FAF8F5] border border-[#DED8CE] border-l-4 space-y-2"
                style={{ borderLeftColor: line.accentColor }}
              >
                <div className="text-[11px] uppercase tracking-[0.14em] text-[#6B6660]">
                  Khuyến cáo kỹ thuật riêng cho {line.displayName}
                </div>
                <ul className="space-y-1.5 text-sm text-[#1E1E1E] list-disc pl-5 leading-relaxed">
                  {line.careGuide.map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 border border-[#E5E0D8] bg-white space-y-1.5">
                  <h4 className="font-medium text-[#1F4D3A] text-sm">1. Vệ sinh hàng ngày</h4>
                  <p className="text-xs text-[#5E5954] leading-relaxed">
                    Dùng khăn microfiber ẩm kết hợp dung dịch rửa trung tính pH cân bằng để lau sạch dầu mỡ, vết bám thực phẩm.
                  </p>
                </div>

                <div className="p-4 border border-[#E5E0D8] bg-white space-y-1.5">
                  <h4 className="font-medium text-[#1E1E1E] text-sm">2. Lưu ý nhiệt &amp; va đập</h4>
                  <p className="text-xs text-[#5E5954] leading-relaxed">
                    Khả năng chịu nhiệt theo dòng: <strong>{line.comparison.heatResistance}</strong>. Luôn dùng miếng lót nồi khi chuyển từ bếp nóng.
                  </p>
                </div>

                <div className="p-4 border border-[#E5E0D8] bg-white space-y-1.5">
                  <h4 className="font-medium text-[#8C6B4F] text-sm">3. Những điều cần tránh</h4>
                  <p className="text-xs text-[#5E5954] leading-relaxed">
                    Tránh hóa chất chứa kiềm mạnh, axit đậm đặc, chất tẩy clo nồng độ cao hoặc bùi nhùi kim loại chà xát trực tiếp.
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 4: FAQ */}
      {activeTab === 'faq' && (
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-stone-200 shadow-sm space-y-6 max-w-4xl mx-auto">
          <div className="border-b border-stone-100 pb-4">
            <h2 className="font-serif-luxury text-2xl font-bold text-stone-900">
              Câu Hỏi Thường Gặp (FAQ)
            </h2>
            <p className="text-xs text-stone-500 mt-1">
              Giải đáp mọi thắc mắc về phân phối độc quyền Caesarstone, quy chuẩn gia công và đặt hàng.
            </p>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div
                  key={index}
                  className="border border-stone-200 rounded-xl overflow-hidden transition-colors"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    className="w-full text-left p-4 bg-stone-50 hover:bg-stone-100 flex items-center justify-between text-xs sm:text-sm font-bold text-stone-900 cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-stone-500 shrink-0 ml-2" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-stone-500 shrink-0 ml-2" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="p-4 bg-white text-xs sm:text-sm text-stone-600 leading-relaxed border-t border-stone-200">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 5: Catalog PDF Download across all 5 material lines */}
      {activeTab === 'catalog' && (
        <div className="bg-white p-6 sm:p-8 border border-[#E5E0D8] shadow-sm space-y-6 max-w-5xl mx-auto">
          <div className="border-b border-[#E5E0D8] pb-4">
            <h2 className="font-display-arch text-2xl font-light text-[#1E1E1E]">
              Tải Catalog Điện Tử &amp; Bảng Màu 5 Dòng Vật Liệu
            </h2>
            <p className="text-xs text-[#6B6660] mt-1">
              Tài liệu dành cho Kiến trúc sư, Nhà thiết kế nội thất và Chủ đầu tư. Liên kết tải file PDF chính thức đang để chờ cập nhật từ Intec.
            </p>
          </div>

          {downloadSuccess && (
            <div className="p-3 bg-[#1F4D3A]/10 border border-[#1F4D3A]/30 text-[#1F4D3A] text-xs font-medium flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>
                Đã ghi nhận yêu cầu tải tài liệu &ldquo;{downloadSuccess}&rdquo;. Vui lòng gắn liên kết file PDF chính thức khi xuất bản [Cần xác nhận từ Intec].
              </span>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {FIVE_MATERIAL_LINES.map((line) => (
              <div
                key={line.key}
                className="p-5 border border-[#DED8CE] bg-[#FAF8F5] flex flex-col justify-between space-y-4 border-t-4"
                style={{ borderTopColor: line.accentColor }}
              >
                <div>
                  <span
                    className="text-[10px] font-medium uppercase tracking-[0.14em]"
                    style={{ color: line.accentColor }}
                  >
                    {line.shortName}
                  </span>
                  <h4 className="font-medium text-sm text-[#1E1E1E] mt-1.5">
                    {line.catalogTitle}
                  </h4>
                  <p className="text-xs text-[#5E5954] mt-1.5 leading-relaxed">
                    {line.intro}
                  </p>
                  <div className="text-[11px] text-[#8A8580] mt-2">
                    Định dạng: PDF · {line.overviewConfirmationNote}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleCatalogDownload(`${line.catalogTitle}.pdf`)}
                  className="w-full py-2.5 bg-[#1E1E1E] hover:bg-[#1F4D3A] text-white text-xs font-medium transition-colors cursor-pointer flex items-center justify-center gap-2"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Tải Catalog {line.shortName}</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
