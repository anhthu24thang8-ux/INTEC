import React from 'react';
import { Users } from 'lucide-react';
import { CompanyProfileFlipbook3D } from '../components/CompanyProfileFlipbook3D';

interface AboutViewProps {
  initialSubTab?: string;
  onOpenQuoteModal: () => void;
  onOpenSitemapModal: () => void;
}

export const AboutView: React.FC<AboutViewProps> = ({
  initialSubTab = 'overview',
  onOpenQuoteModal,
  onOpenSitemapModal
}) => {
  const scrollToFlipbook = () => {
    const el = document.getElementById('profile-3d-flipbook');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12" data-subtab={initialSubTab}>
      {/* Header */}
      <div className="border-b border-stone-200 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="text-xs uppercase font-bold text-[#0d3b30] tracking-widest mb-1">
            Hồ Sơ Năng Lực Doanh Nghiệp
          </div>
          <h1 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-stone-900">
            Về INTEC VIETNAM HOLDINGS (IVH)
          </h1>
          <p className="text-xs sm:text-sm text-stone-600 mt-1 max-w-2xl leading-relaxed">
            Được thành lập từ năm 2022, IVH là đơn vị tiên phong định chuẩn nghệ thuật gia công đá chuẩn Nhật Bản và phân phối độc quyền thương hiệu đá thạch anh hàng đầu thế giới Caesarstone tại Việt Nam.
          </p>
        </div>

        <button
          onClick={onOpenSitemapModal}
          className="px-4 py-2 rounded-lg border border-stone-200 hover:bg-stone-100 text-stone-700 text-xs font-medium cursor-pointer shrink-0 self-start sm:self-auto"
        >
          Sơ đồ trang &amp; 301
        </button>
      </div>

      {/* Interactive 3D Page-Flip Company Profile */}
      <div id="profile-3d-flipbook" className="scroll-mt-24">
        <CompanyProfileFlipbook3D onOpenQuoteModal={onOpenQuoteModal} />
      </div>

      {/* Story & Foundation */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-4 text-xs sm:text-sm text-stone-700 leading-relaxed">
          <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider">
            Hành Trình Kiến Tạo
          </span>
          <h2 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-stone-900">
            Sứ Mệnh Đưa Nghệ Thuật Đá Chuẩn Mực Vào Kiến Trúc Việt Nam
          </h2>
          <p>
            Tại Việt Nam, nhu cầu sử dụng các bề mặt đá cao cấp cho biệt thự, căn hộ penthouse và khách sạn 5 sao ngày càng gia tăng. Tuy nhiên, khoảng trống lớn nhất trên thị trường chính là tay nghề gia công hoàn thiện: những đường ghép mòi lộ chỉ keo, cạnh vát lem nhem hoặc góc bồn rửa dễ nứt gãy.
          </p>
          <p>
            Nhận thức rõ điều đó, năm 2022 <strong>INTEC VIETNAM HOLDINGS</strong> ra đời với một sứ mệnh rõ ràng: Không chỉ phân phối những dòng đá thượng hạng nhất toàn cầu (như Caesarstone Quartz từ Israel/Mỹ, đá nung kết khổ lớn Porcelain, Lioli, Slate Lite Đức), mà còn đầu tư bài bản vào quy trình gia công cơ khí chính xác theo tiêu chuẩn Nhật Bản.
          </p>

          <div className="p-4 bg-stone-50 border border-stone-200 rounded-xl space-y-2">
            <div className="font-bold text-stone-900 text-xs uppercase tracking-wider flex items-center gap-1.5">
              <Users className="w-4 h-4 text-[#0d3b30]" />
              Nhân Lực Tinh Hoa Được Đào Tạo Tại Nhật Bản
            </div>
            <p className="text-xs text-stone-600">
              Đội ngũ kỹ sư kết cấu, chuyên gia vận hành máy CNC 5 trục và kỹ thuật viên ghép mòi của IVH đều trải qua các khóa tu nghiệp thực tế tại các xưởng đá uy tín tại Nhật Bản, tiếp thu tinh thần kỷ luật và độ tỉ mỉ bậc thầy.
            </p>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-4">
          <div className="rounded-2xl overflow-hidden border border-stone-200 shadow-xl relative group h-[380px] bg-stone-900">
            <img
              src="/assets/aistudio/image_46f63a56.png"
              alt="Tòa nhà trụ sở & showroom IVH Caesarstone tại 17A Đường số 36, Quận 7, TP.HCM"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent flex flex-col justify-end p-6 text-white">
              <span className="text-xs text-amber-300 font-bold uppercase tracking-wider">Trụ Sở Chính &amp; Flagship Showroom IVH</span>
              <h3 className="font-serif-luxury text-xl font-bold mt-1">
                Tòa Nhà IVH Caesarstone – 17A Đường Số 36
              </h3>
              <p className="text-xs text-stone-300 mt-1">
                Phường Tân Hưng, Quận 7, TP. Hồ Chí Minh · Trưng bày hơn 120 mẫu slab đá Caesarstone Quartz &amp; Porcelain khổ lớn
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 4 Core Pillars */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-6">
        <div className="p-6 rounded-xl border border-stone-200 bg-white shadow-xs space-y-2">
          <div className="w-10 h-10 rounded-lg bg-emerald-50 text-[#0d3b30] flex items-center justify-center font-bold">
            01
          </div>
          <h3 className="font-bold text-stone-900 text-sm">Phân Phối Độc Quyền</h3>
          <p className="text-xs text-stone-500 leading-relaxed">
            Đại diện chính thức của Caesarstone tại Việt Nam, mang đến bảo hành toàn cầu 25 năm cùng nguồn gốc xuất xứ CO/CQ minh bạch.
          </p>
        </div>

        <div className="p-6 rounded-xl border border-stone-200 bg-white shadow-xs space-y-2">
          <div className="w-10 h-10 rounded-lg bg-emerald-50 text-[#0d3b30] flex items-center justify-center font-bold">
            02
          </div>
          <h3 className="font-bold text-stone-900 text-sm">Công Nghệ Cắt 5-Axis CNC</h3>
          <p className="text-xs text-stone-500 leading-relaxed">
            Sử dụng máy cắt cầu 5 trục làm mát bằng nước áp lực, khoét bồn âm bo góc R chuẩn xác triệt tiêu điểm tụ ứng suất gây nứt vỡ.
          </p>
        </div>

        <div className="p-6 rounded-xl border border-stone-200 bg-white shadow-xs space-y-2">
          <div className="w-10 h-10 rounded-lg bg-emerald-50 text-[#0d3b30] flex items-center justify-center font-bold">
            03
          </div>
          <h3 className="font-bold text-stone-900 text-sm">Mòi Nước 45° Kín Mí</h3>
          <p className="text-xs text-stone-500 leading-relaxed">
            Kỹ thuật vát 45 độ ép keo chuyên dụng đồng màu, tạo cảm giác một khối đá nguyên khối dày dặn không lộ bất kỳ đường chỉ nối.
          </p>
        </div>

        <div className="p-6 rounded-xl border border-stone-200 bg-white shadow-xs space-y-2">
          <div className="w-10 h-10 rounded-lg bg-emerald-50 text-[#0d3b30] flex items-center justify-center font-bold">
            04
          </div>
          <h3 className="font-bold text-stone-900 text-sm">Đối Tác Đáng Tin Cậy</h3>
          <p className="text-xs text-stone-500 leading-relaxed">
            Được tin tưởng bởi hàng trăm kiến trúc sư, tổng thầu và gia chủ tại các dự án căn hộ The Metropole, Holm Residences, Le Méridien.
          </p>
        </div>
      </div>

      {/* Recruitment & Partnership Section */}
      <div className="bg-stone-50 p-8 rounded-2xl border border-stone-200 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2">
          <h3 className="font-serif-luxury text-xl font-bold text-stone-900">
            Cơ Hội Hợp Tác Kiến Trúc &amp; Tuyển Dụng
          </h3>
          <p className="text-xs text-stone-600 max-w-xl leading-relaxed">
            IVH liên tục tìm kiếm các kỹ sư dự toán, thợ gia công đá tay nghề cao và mở rộng chính sách chiết khấu mẫu cho các văn phòng thiết kế nội thất trên toàn quốc.
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={scrollToFlipbook}
            className="px-4 py-2.5 rounded-lg border border-stone-300 hover:bg-stone-200 text-stone-800 text-xs font-semibold cursor-pointer"
          >
            Xem Hồ Sơ 3D
          </button>
          <button
            onClick={onOpenQuoteModal}
            className="px-5 py-2.5 rounded-lg bg-[#0d3b30] hover:bg-[#07221c] text-white text-xs font-semibold cursor-pointer"
          >
            Liên Hệ Hợp Tác
          </button>
        </div>
      </div>
    </div>
  );
};
