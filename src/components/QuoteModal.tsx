import React, { useState } from 'react';
import { PRODUCTS, COMPANY_INFO } from '../data/catalogData';
import { X, CheckCircle2, Upload, FileText, Calendar, Building, Phone, Mail, User } from 'lucide-react';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  prefilledProductCode?: string;
  defaultTab?: 'quote' | 'sample';
}

export const QuoteModal: React.FC<QuoteModalProps> = ({
  isOpen,
  onClose,
  prefilledProductCode = '',
  defaultTab = 'quote'
}) => {
  const [activeTab, setActiveTab] = useState<'quote' | 'sample'>(defaultTab);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState('Căn hộ cao cấp');
  const [application, setApplication] = useState('Mặt bàn bếp');
  const [colorCode, setColorCode] = useState(prefilledProductCode);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [notes, setNotes] = useState('');
  const [showroomDate, setShowroomDate] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Sync prefilled product code when opened
  React.useEffect(() => {
    if (prefilledProductCode) {
      setColorCode(prefilledProductCode);
    }
  }, [prefilledProductCode]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate reliable submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 600);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setFullName('');
    setPhone('');
    setEmail('');
    setSelectedFile(null);
    setNotes('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/70 backdrop-blur-sm overflow-y-auto">
      <div 
        className="w-full max-w-xl bg-white rounded-xl shadow-2xl border border-stone-200 overflow-hidden relative my-8"
        role="dialog"
        aria-modal="true"
        aria-label="Yêu cầu báo giá và xem mẫu đá IVH"
      >
        {/* Header */}
        <div className="bg-[#07221c] text-white p-5 flex items-start justify-between">
          <div>
            <div className="text-xs uppercase tracking-wider text-emerald-300 font-semibold mb-1">
              INTEC VIETNAM HOLDINGS
            </div>
            <h3 className="font-serif-luxury text-xl font-bold">
              {activeTab === 'quote' ? 'Nhận Dự Toán & Báo Giá Kỹ Thuật' : 'Đặt Lịch Xem Mẫu Tại Showroom / Gửi Mẫu'}
            </h3>
            <p className="text-xs text-stone-300 mt-1">
              Báo giá chi tiết theo mét dài hoặc mét vuông đã bao gồm mòi nước 45° chuẩn Nhật.
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-stone-400 hover:text-white p-1 rounded-md transition-colors"
            aria-label="Đóng cửa sổ"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab switch */}
        <div className="flex border-b border-stone-200 bg-stone-50">
          <button
            type="button"
            onClick={() => setActiveTab('quote')}
            className={`flex-1 py-3 text-xs sm:text-sm font-semibold text-center border-b-2 transition-colors cursor-pointer ${
              activeTab === 'quote'
                ? 'border-[#0d3b30] text-[#0d3b30] bg-white'
                : 'border-transparent text-stone-600 hover:text-stone-900'
            }`}
          >
            1. Xin Báo Giá Chi Tiết
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('sample')}
            className={`flex-1 py-3 text-xs sm:text-sm font-semibold text-center border-b-2 transition-colors cursor-pointer ${
              activeTab === 'sample'
                ? 'border-[#0d3b30] text-[#0d3b30] bg-white'
                : 'border-transparent text-stone-600 hover:text-stone-900'
            }`}
          >
            2. Đặt Lịch Xem Mẫu Thật
          </button>
        </div>

        {isSubmitted ? (
          <div className="p-8 text-center animate-in zoom-in-95 duration-200">
            <div className="w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4 text-[#0d3b30]">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="font-serif-luxury text-xl font-bold text-stone-900 mb-2">
              Tiếp Nhận Thông Tin Thành Công!
            </h4>
            <p className="text-sm text-stone-600 max-w-md mx-auto mb-6 leading-relaxed">
              Cảm ơn Quý khách <strong className="text-stone-900">{fullName || 'Quý khách'}</strong>. Kỹ sư dự toán và chuyên viên vật liệu IVH sẽ liên hệ qua số điện thoại <strong className="text-stone-900">{phone}</strong> trong vòng <strong>2 giờ làm việc</strong> để gửi bảng bóc tách chi tiết.
            </p>
            <div className="p-3 bg-stone-50 rounded-lg text-xs text-stone-500 mb-6 text-left border border-stone-200 space-y-1">
              <div><strong>Hạng mục:</strong> {application} ({projectType})</div>
              {colorCode && <div><strong>Mã màu quan tâm:</strong> {colorCode}</div>}
              <div><strong>Hotline hỗ trợ gấp:</strong> {COMPANY_INFO.phoneDisplay}</div>
            </div>
            <button
              onClick={handleReset}
              className="px-6 py-2.5 bg-[#0d3b30] text-white text-sm font-semibold rounded-lg hover:bg-[#07221c] transition-colors cursor-pointer"
            >
              Hoàn Tất
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-4 max-h-[75vh] overflow-y-auto">
            {/* Name & Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Họ và tên Quý khách <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-stone-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    required
                    placeholder="Nguyễn Văn A"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm border border-stone-300 rounded-lg focus:outline-none focus:border-[#0d3b30]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Số điện thoại liên hệ <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-stone-400 absolute left-3 top-2.5" />
                  <input
                    type="tel"
                    required
                    placeholder="0908 xxx xxx"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm border border-stone-300 rounded-lg focus:outline-none focus:border-[#0d3b30]"
                  />
                </div>
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">
                Email nhận bảng báo giá (tuỳ chọn)
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-stone-400 absolute left-3 top-2.5" />
                <input
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm border border-stone-300 rounded-lg focus:outline-none focus:border-[#0d3b30]"
                />
              </div>
            </div>

            {/* Project Type & Application */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Loại công trình
                </label>
                <select
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  className="w-full px-3 py-2 text-xs sm:text-sm border border-stone-300 rounded-lg bg-white focus:outline-none focus:border-[#0d3b30]"
                >
                  <option value="Căn hộ cao cấp">Căn hộ cao cấp</option>
                  <option value="Biệt thự / Nhà phố">Biệt thự / Nhà phố</option>
                  <option value="Khách sạn / Resort">Khách sạn / Resort</option>
                  <option value="Văn phòng hạng A">Văn phòng hạng A</option>
                  <option value="Nhà hàng / Showroom">Nhà hàng / Showroom</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Ứng dụng thi công
                </label>
                <select
                  value={application}
                  onChange={(e) => setApplication(e.target.value)}
                  className="w-full px-3 py-2 text-xs sm:text-sm border border-stone-300 rounded-lg bg-white focus:outline-none focus:border-[#0d3b30]"
                >
                  <option value="Mặt bàn bếp">Mặt bàn bếp & Đảo bếp</option>
                  <option value="Phòng tắm & Lavabo">Phòng tắm & Lavabo</option>
                  <option value="Ốp vách tiêu điểm">Ốp vách tiêu điểm</option>
                  <option value="Sàn nhà & Cầu thang">Sàn nhà & Cầu thang</option>
                  <option value="Ngoài trời / Mặt tiền">Ngoài trời / Mặt tiền</option>
                </select>
              </div>
            </div>

            {/* Color Code of Interest */}
            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">
                Mã màu quan tâm (nếu có)
              </label>
              <input
                type="text"
                placeholder="Ví dụ: Caesarstone 5140, 5114 Calacatta Maximus, PC-801, Egger H3303..."
                value={colorCode}
                onChange={(e) => setColorCode(e.target.value)}
                className="w-full px-3 py-2 text-xs sm:text-sm border border-stone-300 rounded-lg focus:outline-none focus:border-[#0d3b30]"
              />
              <div className="flex flex-wrap gap-1.5 mt-1.5">
                {['5140 Dreamy Carrara', '5114 Calacatta', 'PC-801 Statuario', 'Slate Lite'].map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setColorCode(c)}
                    className="text-[11px] px-2 py-0.5 rounded bg-stone-100 hover:bg-stone-200 text-stone-700 cursor-pointer"
                  >
                    + {c}
                  </button>
                ))}
              </div>
            </div>

            {/* If sample booking tab: Showroom appointment date */}
            {activeTab === 'sample' && (
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Thời gian dự kiến ghé Showroom hoặc nhận mẫu tận nơi
                </label>
                <div className="relative">
                  <Calendar className="w-4 h-4 text-stone-400 absolute left-3 top-2.5" />
                  <input
                    type="date"
                    value={showroomDate}
                    onChange={(e) => setShowroomDate(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm border border-stone-300 rounded-lg focus:outline-none focus:border-[#0d3b30]"
                  />
                </div>
                <p className="text-[11px] text-stone-500 mt-1">
                  Showroom: 17A Đường số 36, P. Tân Hưng, Q.7, TP.HCM (Có bãi đỗ ô tô)
                </p>
              </div>
            )}

            {/* File Upload Attachment for Technical Drawings */}
            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">
                Đính kèm tệp bản vẽ mặt bằng / thiết kế (CAD, PDF, DWG, JPG)
              </label>
              <div className="border-2 border-dashed border-stone-300 hover:border-[#0d3b30] rounded-lg p-3 text-center transition-colors cursor-pointer bg-stone-50/50">
                <input
                  type="file"
                  id="drawing-file-input"
                  className="hidden"
                  accept=".dwg,.pdf,.cad,.jpg,.jpeg,.png,.zip"
                  onChange={(e) => {
                    if (e.target.files && e.target.files[0]) {
                      setSelectedFile(e.target.files[0]);
                    }
                  }}
                />
                <label htmlFor="drawing-file-input" className="cursor-pointer block">
                  <Upload className="w-5 h-5 text-stone-400 mx-auto mb-1" />
                  {selectedFile ? (
                    <div className="flex items-center justify-center gap-1.5 text-xs text-emerald-800 font-semibold">
                      <FileText className="w-3.5 h-3.5" />
                      <span>{selectedFile.name} ({(selectedFile.size / 1024).toFixed(0)} KB)</span>
                    </div>
                  ) : (
                    <div className="text-xs text-stone-500">
                      <span className="font-semibold text-[#0d3b30]">Bấm để chọn tệp</span> hoặc kéo thả bản vẽ vào đây
                      <div className="text-[10px] text-stone-400 mt-0.5">Hỗ trợ: PDF, DWG, DXF, JPG, PNG tối đa 25MB</div>
                    </div>
                  )}
                </label>
              </div>
            </div>

            {/* Message/Notes */}
            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">
                Ghi chú thêm về kích thước hoặc yêu cầu gia công cạnh mòi
              </label>
              <textarea
                rows={2}
                placeholder="Ví dụ: Đảo bếp dài 3.6m khoét chậu âm, ghép mòi cạnh dày 40mm..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full px-3 py-2 text-xs sm:text-sm border border-stone-300 rounded-lg focus:outline-none focus:border-[#0d3b30]"
              />
            </div>

            {/* Actions */}
            <div className="pt-2 flex items-center justify-end gap-3 border-t border-stone-100">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs sm:text-sm font-medium text-stone-600 hover:text-stone-900 rounded-lg transition-colors cursor-pointer"
              >
                Hủy bỏ
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#0d3b30] hover:bg-[#07221c] rounded-lg shadow-sm transition-all cursor-pointer flex items-center gap-2"
              >
                {isSubmitting ? (
                  <span>Đang gửi thông tin...</span>
                ) : (
                  <span>{activeTab === 'quote' ? 'Gửi Yêu Cầu Báo Giá' : 'Xác Nhận Đặt Lịch'}</span>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
