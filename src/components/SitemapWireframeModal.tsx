import React, { useState } from 'react';
import { SITEMAP_AND_REDIRECTS } from '../data/catalogData';
import { XML_SITEMAP_SAMPLE } from '../data/ivhData';
import { X, Network, FileCode, Layers, ArrowUpRight, ShieldCheck, AlertCircle, Code2, Copy, Check } from 'lucide-react';

interface SitemapWireframeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SitemapWireframeModal: React.FC<SitemapWireframeModalProps> = ({
  isOpen,
  onClose
}) => {
  const [activeTab, setActiveTab] = useState<'sitemap' | 'redirects' | 'wireframes' | 'approval' | 'xml'>('sitemap');
  const [copiedXml, setCopiedXml] = useState(false);

  if (!isOpen) return null;

  const handleCopyXml = () => {
    navigator.clipboard?.writeText(XML_SITEMAP_SAMPLE).catch(() => {});
    setCopiedXml(true);
    setTimeout(() => setCopiedXml(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-stone-950/80 backdrop-blur-md overflow-y-auto">
      <div 
        className="w-full max-w-5xl bg-white rounded-2xl shadow-2xl border border-stone-200 overflow-hidden relative my-6 max-h-[92vh] flex flex-col"
        role="dialog"
        aria-modal="true"
        aria-label="Sơ đồ trang, Wireframe và Chuyển hướng 301 IVH"
      >
        {/* Header */}
        <div className="bg-[#07221c] text-white p-5 flex items-start justify-between shrink-0">
          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-amber-400 font-bold mb-1">
              <ShieldCheck className="w-4 h-4" />
              Tài Liệu Kiến Trúc & Thiết Kế Hệ Thống Website IVH
            </div>
            <h3 className="font-serif-luxury text-xl sm:text-2xl font-bold">
              Sơ Đồ Trang, Wireframe & Bảng Chuyển Hướng 301
            </h3>
            <p className="text-xs text-stone-300 mt-1">
              Phục vụ nghiệm thu kiến trúc thông tin, bảo tồn SEO WordPress cũ và chuẩn hóa dữ liệu thực tế.
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-stone-400 hover:text-white p-1 rounded-md transition-colors"
            aria-label="Đóng"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab switch */}
        <div className="flex border-b border-stone-200 bg-stone-50 overflow-x-auto shrink-0">
          <button
            onClick={() => setActiveTab('sitemap')}
            className={`py-3 px-5 text-xs font-bold uppercase tracking-wider whitespace-nowrap border-b-2 transition-colors cursor-pointer flex items-center gap-2 ${
              activeTab === 'sitemap'
                ? 'border-[#0d3b30] text-[#0d3b30] bg-white'
                : 'border-transparent text-stone-600 hover:text-stone-900'
            }`}
          >
            <Network className="w-3.5 h-3.5" />
            1. Sơ Đồ Cây Trang (Sitemap)
          </button>

          <button
            onClick={() => setActiveTab('redirects')}
            className={`py-3 px-5 text-xs font-bold uppercase tracking-wider whitespace-nowrap border-b-2 transition-colors cursor-pointer flex items-center gap-2 ${
              activeTab === 'redirects'
                ? 'border-[#0d3b30] text-[#0d3b30] bg-white'
                : 'border-transparent text-stone-600 hover:text-stone-900'
            }`}
          >
            <ArrowUpRight className="w-3.5 h-3.5" />
            2. Chuyển Hướng 301 (WordPress Cũ)
          </button>

          <button
            onClick={() => setActiveTab('wireframes')}
            className={`py-3 px-5 text-xs font-bold uppercase tracking-wider whitespace-nowrap border-b-2 transition-colors cursor-pointer flex items-center gap-2 ${
              activeTab === 'wireframes'
                ? 'border-[#0d3b30] text-[#0d3b30] bg-white'
                : 'border-transparent text-stone-600 hover:text-stone-900'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            3. Wireframe Cấu Trúc Khối
          </button>

          <button
            onClick={() => setActiveTab('approval')}
            className={`py-3 px-5 text-xs font-bold uppercase tracking-wider whitespace-nowrap border-b-2 transition-colors cursor-pointer flex items-center gap-2 ${
              activeTab === 'approval'
                ? 'border-[#0d3b30] text-[#0d3b30] bg-white'
                : 'border-transparent text-stone-600 hover:text-stone-900'
            }`}
          >
            <AlertCircle className="w-3.5 h-3.5 text-amber-500" />
            4. Mục Chờ Duyệt [Cần xác nhận Intec]
          </button>

          <button
            onClick={() => setActiveTab('xml')}
            className={`py-3 px-5 text-xs font-bold uppercase tracking-wider whitespace-nowrap border-b-2 transition-colors cursor-pointer flex items-center gap-2 ${
              activeTab === 'xml'
                ? 'border-[#0d3b30] text-[#0d3b30] bg-white'
                : 'border-transparent text-stone-600 hover:text-stone-900'
            }`}
          >
            <Code2 className="w-3.5 h-3.5" />
            5. Sơ Đồ XML (/sitemap.xml)
          </button>
        </div>

        {/* Tab content */}
        <div className="overflow-y-auto p-6 space-y-6 flex-1 text-stone-800 text-xs sm:text-sm">
          {/* TAB 1: Sitemap */}
          {activeTab === 'sitemap' && (
            <div className="space-y-4">
              <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-200 text-emerald-950 text-xs leading-relaxed">
                <strong>Cấu trúc thông tin phân cấp (Information Architecture):</strong> Được tổ chức theo mô hình Mobile-First, 6 menu cấp 1 tinh gọn, kết hợp lối vào nhanh tại Hero và Breadcrumb giúp người dùng tìm đúng mã màu trong 2 lần chạm.
              </div>

              <div className="divide-y divide-stone-200 border border-stone-200 rounded-xl overflow-hidden bg-white shadow-xs">
                {SITEMAP_AND_REDIRECTS.sitemap.map((item, index) => (
                  <div key={index} className="p-4 hover:bg-stone-50 transition-colors">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-[#0d3b30] text-xs bg-emerald-100/60 px-2 py-0.5 rounded">
                          {item.url}
                        </span>
                        <h4 className="font-bold text-stone-900 text-sm">{item.name}</h4>
                      </div>
                      <span className="text-[11px] font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 w-fit">
                        {item.status}
                      </span>
                    </div>
                    <div className="text-xs text-stone-500 font-mono bg-stone-50 p-2.5 rounded border border-stone-100">
                      <strong>Luồng khối (Wireframe Flow):</strong> {item.wireframe}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: 301 Redirects */}
          {activeTab === 'redirects' && (
            <div className="space-y-4">
              <div className="p-4 bg-amber-50 rounded-xl border border-amber-200 text-amber-950 text-xs leading-relaxed">
                <strong>Bảo toàn thứ hạng SEO từ nền tảng WordPress cũ:</strong> Bảng ánh xạ chuyển hướng vĩnh viễn 301 (Permanent Redirects) đảm bảo các URL cũ đã lập chỉ mục trên Google và backlink không bị lỗi 404, giữ trọn vẹn điểm chất lượng tên miền IVH.
              </div>

              <div className="border border-stone-200 rounded-xl overflow-hidden bg-white">
                <table className="w-full text-left text-xs">
                  <thead className="bg-stone-100 text-stone-700 font-bold uppercase tracking-wider border-b border-stone-200">
                    <tr>
                      <th className="p-3">URL Cũ (WordPress Platform)</th>
                      <th className="p-3">Mã Chuyển Hướng</th>
                      <th className="p-3">URL Mới (Next-Gen IVH Portal)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200">
                    {SITEMAP_AND_REDIRECTS.redirects301.map((r, i) => (
                      <tr key={i} className="hover:bg-stone-50">
                        <td className="p-3 font-mono text-stone-600">{r.oldUrl}</td>
                        <td className="p-3 font-semibold text-emerald-700">{r.code}</td>
                        <td className="p-3 font-mono text-[#0d3b30] font-semibold">{r.newUrl}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="p-3.5 bg-stone-100 rounded-lg text-[11px] text-stone-600 font-mono">
                <code># Nginx / .htaccess WordPress sample configuration:</code>
                <br />
                <code>Redirect 301 /product-category/caesarstone-quartz/ /san-pham?material=Caesarstone+Quartz</code>
              </div>
            </div>
          )}

          {/* TAB 3: Wireframes Desktop & Mobile */}
          {activeTab === 'wireframes' && (
            <div className="space-y-6">
              <div className="p-3.5 bg-stone-100 border border-stone-200 text-xs text-stone-700 leading-relaxed">
                <strong>Quy chuẩn Mobile-First &amp; Desktop:</strong> Trên màn hình di động (&lt; 1024px), thanh menu thu gọn thành Drawer + thanh nổi đáy <code>h-14</code> (&lt; 15% chiều cao màn hình: Gọi · Zalo · Báo giá · Giỏ mẫu), 5 thẻ vật liệu cuộn ngang. Trên Desktop, hiển thị đầy đủ Mega-menu 6 mục, lưới 4 cột và hộp so sánh cố định đáy.
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 border border-stone-200 bg-stone-50 space-y-2.5">
                  <h4 className="font-bold text-stone-900 text-sm flex items-center gap-1.5">
                    <FileCode className="w-4 h-4 text-[#0d3b30]" />
                    Trang Chủ (Desktop 12-col &amp; Mobile 1-col)
                  </h4>
                  <ul className="text-xs text-stone-600 space-y-1.5 list-disc pl-4">
                    <li><strong>1. Header:</strong> Logo IVH · 6 mục menu · Hotline cố định · Nút Báo giá · Search / Yêu thích / Giỏ mẫu.</li>
                    <li><strong>2. Hero:</strong> Video công trình ≤8s tắt tiếng + poster + &ldquo;Xem bảng màu&rdquo; &amp; &ldquo;Nhận báo giá&rdquo;.</li>
                    <li><strong>3. Lối vào nhanh (4 ô):</strong> Chọn đá · Theo không gian · Gia công · Tìm showroom.</li>
                    <li><strong>4. 5 Dòng vật liệu &amp; Bảng so sánh:</strong> Cuộn ngang trên mobile, 5 cột desktop, bảng đánh dấu <code>[Cần xác nhận]</code>.</li>
                    <li><strong>5. Không gian &amp; Năng lực Tây Ninh:</strong> 5 ô không gian · Công trình tiêu biểu + Quy trình 3 bước · Carousel mẫu mới 5 tab · Trình xem phòng/AR · Bảo hành · 3 Tin tức · Footer.</li>
                  </ul>
                </div>

                <div className="p-4 border border-stone-200 bg-stone-50 space-y-2.5">
                  <h4 className="font-bold text-stone-900 text-sm flex items-center gap-1.5">
                    <FileCode className="w-4 h-4 text-[#0d3b30]" />
                    Trang Sản Phẩm &amp; 5 Trang Đích Vật Liệu
                  </h4>
                  <ul className="text-xs text-stone-600 space-y-1.5 list-disc pl-4">
                    <li><strong>Trang đích từng dòng:</strong> Hero riêng + Màu nhấn + 3 điểm mạnh + Bảng thông số + Link catalog + Mẫu &amp; Công trình.</li>
                    <li><strong>Bộ lọc 6 tiêu chí:</strong> Vật liệu · Tông màu · Họa tiết · Bề mặt · Độ dày · Ứng dụng (ẩn tùy chọn 0 sản phẩm).</li>
                    <li><strong>Thẻ sản phẩm:</strong> Ảnh slab -&gt; Hover sang ảnh phối cảnh · Nhãn dòng · &ldquo;Xem chi tiết&rdquo; / &ldquo;Yêu cầu mẫu&rdquo; / &ldquo;So sánh&rdquo; · Lưu trình duyệt.</li>
                    <li><strong>Chi tiết sản phẩm:</strong> Zoom + Lightbox, 3 nút hành động, Schema Product JSON-LD, lưu ý slab tham khảo.</li>
                  </ul>
                </div>

                <div className="p-4 border border-stone-200 bg-stone-50 space-y-2.5">
                  <h4 className="font-bold text-stone-900 text-sm flex items-center gap-1.5">
                    <FileCode className="w-4 h-4 text-[#0d3b30]" />
                    Không Gian · Dự Án · Tin Tức · Hỗ Trợ
                  </h4>
                  <ul className="text-xs text-stone-600 space-y-1.5 list-disc pl-4">
                    <li><strong>Không gian:</strong> 5 mục con · Thử màu bếp 4 phong cách · Lý do kỹ thuật · Phối hợp <code>[Cần xác nhận]</code>.</li>
                    <li><strong>Dự án:</strong> Lọc loại/vật liệu/năm · Ảnh lớn · Video công trình · Thanh kéo Before/After · Link mã màu đã dùng.</li>
                    <li><strong>Tin tức:</strong> 4 chuyên mục · Mục lục tự động · Bài liên quan · Hộp báo giá cuối bài · Schema Article.</li>
                    <li><strong>Hỗ trợ:</strong> Báo giá &amp; Bản đồ · Bảo hành &amp; Bảo dưỡng 5 dòng · FAQ JSON-LD · Catalog PDF 5 dòng.</li>
                  </ul>
                </div>

                <div className="p-4 border border-stone-200 bg-stone-50 space-y-2.5">
                  <h4 className="font-bold text-stone-900 text-sm flex items-center gap-1.5">
                    <FileCode className="w-4 h-4 text-[#0d3b30]" />
                    Tiện Ích Chuyển Đổi (Giỏ Mẫu · So Sánh · Báo Giá)
                  </h4>
                  <ul className="text-xs text-stone-600 space-y-1.5 list-disc pl-4">
                    <li><strong>Giỏ mẫu:</strong> Ngăn kéo cấu hình giới hạn 3 / 4 / 6 / 8 mẫu · Nhận tại showroom hoặc gửi tận nơi <code>[Cần xác nhận]</code>.</li>
                    <li><strong>So sánh 3 mẫu:</strong> Thanh cố định đáy + Bảng đối chiếu + Thanh kéo chia đôi 2 bề mặt.</li>
                    <li><strong>Biểu mẫu Báo giá:</strong> Loại yêu cầu · Vai trò (Chủ nhà / KTS / Nhà thầu / Chủ đầu tư) · Gọi/Zalo/Email · Chọn tối đa 3 màu + Đính kèm bản vẽ.</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: Intec Approval Checklist */}
          {activeTab === 'approval' && (
            <div className="space-y-4">
              <div className="p-4 bg-amber-50 rounded-xl border border-amber-200 text-amber-950 text-xs leading-relaxed">
                <strong>Chính sách minh bạch dữ liệu (Không bịa đặt thông tin):</strong> Các ô dữ liệu kỹ thuật chưa có tài liệu chính thức từ hãng hoặc đang chờ Intec Holdings phê chuẩn được đánh dấu rõ ràng với nhãn <code className="bg-amber-100 text-amber-900 font-bold px-1.5 py-0.5 rounded">[Cần xác nhận Intec]</code>.
              </div>

              <div className="divide-y divide-stone-200 border border-stone-200 rounded-xl overflow-hidden bg-white shadow-xs">
                <div className="p-4 bg-stone-50 flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-stone-900 text-sm">
                      1. Slate Lite ứng dụng trực tiếp cho Mặt bàn bếp
                    </h4>
                    <p className="text-xs text-stone-600 mt-1">
                      <strong>Hiện trạng:</strong> Đang để ô <code>[Cần xác nhận Intec]</code>. Đá phiến siêu mỏng Slate Lite Đức dày 2mm có bề mặt sần tự nhiên, phù hợp tuyệt đối cho ốp vách tủ bếp trên và quầy bar, nhưng mặt thớt bếp cần phủ keo bảo vệ chuyên dụng hoặc chuyển hướng sang Caesarstone / Porcelain.
                    </p>
                  </div>
                </div>

                <div className="p-4 bg-stone-50 flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-stone-900 text-sm">
                      2. Caesarstone Quartz lắp đặt khu vực ngoài trời nắng gắt
                    </h4>
                    <p className="text-xs text-stone-600 mt-1">
                      <strong>Hiện trạng:</strong> Đang để ô <code>[Cần xác nhận Intec]</code>. Đá thạch anh gốc nhựa hữu cơ nói chung có thể bị biến màu dưới tia UV nhiệt đới; Caesarstone có dòng Outdoor Collection chuyên biệt (ví dụ Palm Shade 515, Clearskies 405), cần Intec xác nhận các mã đã nhập khẩu về kho Việt Nam.
                    </p>
                  </div>
                </div>

                <div className="p-4 bg-stone-50 flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-stone-900 text-sm">
                      3. Danh sách máy móc CNC xưởng Tây Ninh
                    </h4>
                    <p className="text-xs text-stone-600 mt-1">
                      <strong>Đã cập nhật:</strong> Máy cắt cầu 5 trục CNC Prism-55, máy mài mép mòi nước tự động, thiết bị quét đo Laser 3D hiện trạng công trình.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: XML Sitemap */}
          {activeTab === 'xml' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 bg-emerald-50 border border-emerald-200 text-emerald-950 text-xs">
                <div>
                  <strong>Sơ đồ XML mẫu (/sitemap.xml):</strong> Đầy đủ URL tiếng Việt không dấu chuẩn SEO cho 5 dòng vật liệu, không gian, dự án, tin tức và hỗ trợ.
                </div>
                <button
                  type="button"
                  onClick={handleCopyXml}
                  className="px-3 py-1.5 bg-[#0d3b30] text-white text-xs font-medium flex items-center gap-1.5 cursor-pointer shrink-0"
                >
                  {copiedXml ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedXml ? 'Đã sao chép XML' : 'Sao chép XML'}</span>
                </button>
              </div>

              <pre className="p-4 bg-stone-950 text-stone-100 text-[11px] font-mono overflow-x-auto leading-relaxed border border-stone-800">
                <code>{XML_SITEMAP_SAMPLE}</code>
              </pre>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-stone-50 border-t border-stone-200 flex items-center justify-between text-xs text-stone-500 shrink-0">
          <span>Hệ thống tài liệu dự án số hiệu: IVH-ARCH-2026-V1</span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-[#0d3b30] text-white font-semibold rounded-lg hover:bg-[#07221c] transition-colors cursor-pointer"
          >
            Đóng Tài Liệu
          </button>
        </div>
      </div>
    </div>
  );
};
