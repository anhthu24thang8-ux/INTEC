import React, { useState, useEffect } from 'react';
import { ARTICLES_DATA } from '../data/catalogData';
import { IVH_SETTINGS } from '../data/ivhData';
import { Calendar, Clock, User, ArrowRight, ChevronRight, ListOrdered, Sparkles } from 'lucide-react';

interface NewsViewProps {
  initialArticleId?: string;
  onRequestQuote: (pref?: string) => void;
}

const NEWS_CATEGORIES = [
  'Tin ngành',
  'Khai trương showroom & sự kiện',
  'Kinh nghiệm thi công',
  'Xu hướng thiết kế',
];

export const NewsView: React.FC<NewsViewProps> = ({
  initialArticleId,
  onRequestQuote
}) => {
  const isInitialCategory = initialArticleId && NEWS_CATEGORIES.includes(initialArticleId);
  const [selectedCategory, setSelectedCategory] = useState<string>(
    isInitialCategory ? initialArticleId : 'all'
  );
  const [activeArticleId, setActiveArticleId] = useState<string | null>(
    initialArticleId && !isInitialCategory && initialArticleId !== 'all'
      ? initialArticleId
      : null
  );

  useEffect(() => {
    if (!initialArticleId || initialArticleId === 'all') {
      setSelectedCategory('all');
      setActiveArticleId(null);
    } else if (NEWS_CATEGORIES.includes(initialArticleId)) {
      setSelectedCategory(initialArticleId);
      setActiveArticleId(null);
    } else {
      setActiveArticleId(initialArticleId);
    }
  }, [initialArticleId]);

  const categories = NEWS_CATEGORIES;

  const activeArticle = activeArticleId
    ? ARTICLES_DATA.find((a) => a.id === activeArticleId)
    : null;

  // Dynamic Schema.org Article JSON-LD when viewing an article
  useEffect(() => {
    const scriptId = 'ivh-article-jsonld';
    const existing = document.getElementById(scriptId);
    if (!activeArticle) {
      if (existing) existing.remove();
      return;
    }
    let scriptEl = existing as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = scriptId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }
    scriptEl.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: activeArticle.title,
      description: activeArticle.excerpt,
      articleSection: activeArticle.category,
      author: {
        '@type': 'Organization',
        name: activeArticle.author || IVH_SETTINGS.companyName,
      },
      publisher: {
        '@type': 'Organization',
        name: IVH_SETTINGS.companyName,
      },
    });
    return () => {
      const el = document.getElementById(scriptId);
      if (el) el.remove();
    };
  }, [activeArticle]);

  const filteredArticles = ARTICLES_DATA.filter((a) => {
    if (selectedCategory !== 'all' && a.category !== selectedCategory) {
      return false;
    }
    return true;
  });

  const featuredArticle = ARTICLES_DATA.find((a) => a.isFeatured) || ARTICLES_DATA[0];

  // If reading an article
  if (activeArticle) {
    const relatedArticles = ARTICLES_DATA.filter((a) => a.id !== activeArticle.id).slice(0, 2);

    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
        {/* Back link */}
        <button
          onClick={() => setActiveArticleId(null)}
          className="text-xs font-semibold text-[#0d3b30] hover:underline flex items-center gap-1 cursor-pointer"
        >
          ← Quay lại danh sách tin tức &amp; bài viết
        </button>

        {/* Article Header */}
        <header className="space-y-4">
          <div className="flex items-center gap-2 text-xs text-stone-500">
            <span className="font-semibold text-[#0d3b30] bg-emerald-50 px-2 py-0.5 rounded">
              {activeArticle.category}
            </span>
            <span>·</span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" /> {activeArticle.date}
            </span>
            <span>·</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" /> {activeArticle.readTime}
            </span>
          </div>

          <h1 className="font-serif-luxury text-2xl sm:text-4xl font-bold text-stone-900 leading-tight">
            {activeArticle.title}
          </h1>

          <p className="text-sm sm:text-base text-stone-600 font-medium leading-relaxed">
            {activeArticle.excerpt}
          </p>

          <div className="flex items-center gap-2 text-xs text-stone-400 pt-2 border-t border-stone-100">
            <User className="w-3.5 h-3.5" />
            <span>Tác giả: <strong>{activeArticle.author}</strong></span>
          </div>
        </header>

        {/* Featured Cover Image */}
        <div className="rounded-2xl overflow-hidden border border-stone-200 shadow-lg h-72 sm:h-96 bg-stone-100">
          <img
            src={activeArticle.coverImage}
            alt={activeArticle.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Table of Contents (Mục Lục Tự Động) */}
        <div className="p-5 bg-stone-50 rounded-xl border border-stone-200 space-y-3">
          <div className="flex items-center gap-2 font-bold text-xs uppercase tracking-wider text-stone-800">
            <ListOrdered className="w-4 h-4 text-[#0d3b30]" />
            Mục Lục Bài Viết:
          </div>
          <ol className="text-xs text-stone-600 space-y-1.5 list-decimal pl-5">
            {activeArticle.tableOfContents.map((item, idx) => (
              <li key={idx} className="hover:text-[#0d3b30] cursor-pointer">
                {item}
              </li>
            ))}
          </ol>
        </div>

        {/* Article Body Sections */}
        <div className="space-y-8 text-stone-800 leading-relaxed text-sm sm:text-base">
          {activeArticle.contentSections.map((sec, idx) => (
            <div key={idx} className="space-y-3">
              <h2 className="font-serif-luxury text-xl sm:text-2xl font-bold text-stone-900">
                {sec.heading}
              </h2>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                {sec.body}
              </p>
            </div>
          ))}
        </div>

        {/* Hộp Báo Giá Cuối Bài (Call-to-Action Quote Box) */}
        <div className="p-6 sm:p-8 bg-gradient-to-br from-[#07221c] to-[#0d3b30] text-white rounded-2xl shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center sm:text-left">
            <span className="text-[11px] uppercase font-bold text-amber-400 tracking-wider">
              Tư Vấn Chuyên Nghiệp
            </span>
            <h3 className="font-serif-luxury text-xl sm:text-2xl font-bold">
              Bạn Cần Báo Giá Đá Hoặc Lịch Xem Mẫu Tại Showroom?
            </h3>
            <p className="text-xs text-stone-300">
              Đội ngũ kỹ sư IVH sẽ phản hồi trong 2 giờ làm việc với bảng bóc tách khối lượng chính xác.
            </p>
          </div>
          <button
            onClick={() => onRequestQuote(`Đọc bài viết: ${activeArticle.title}`)}
            className="px-6 py-3 bg-amber-400 hover:bg-amber-300 text-stone-950 font-bold text-xs sm:text-sm rounded-xl transition-colors cursor-pointer shrink-0"
          >
            Nhận Báo Giá Ngay
          </button>
        </div>

        {/* Bài Viết Liên Quan (Related Articles) */}
        <div className="pt-8 border-t border-stone-200 space-y-4">
          <h3 className="font-serif-luxury text-xl font-bold text-stone-900">
            Bài Viết Liên Quan
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {relatedArticles.map((rel) => (
              <div
                key={rel.id}
                onClick={() => setActiveArticleId(rel.id)}
                className="p-4 rounded-xl border border-stone-200 hover:border-[#0d3b30] bg-white hover:bg-stone-50 cursor-pointer transition-all flex gap-3.5 group"
              >
                <img
                  src={rel.coverImage}
                  alt={rel.title}
                  className="w-20 h-20 rounded-lg object-cover border border-stone-200 shrink-0"
                />
                <div className="min-w-0">
                  <span className="text-[10px] text-stone-400">{rel.date}</span>
                  <h4 className="font-serif-luxury font-bold text-xs sm:text-sm text-stone-900 group-hover:text-[#0d3b30] line-clamp-2 mt-0.5">
                    {rel.title}
                  </h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Articles Directory View
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* Title */}
      <div className="border-b border-stone-200 pb-6">
        <div className="text-xs uppercase font-bold text-[#0d3b30] tracking-widest mb-1">
          Góc Chuyên Gia &amp; Sự Kiện
        </div>
        <h1 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-stone-900">
          Tin Tức &amp; Xu Hướng Vật Liệu
        </h1>
        <p className="text-xs sm:text-sm text-stone-600 mt-1 max-w-2xl">
          Cập nhật thông tin thị trường đá nhân tạo, kinh nghiệm thi công ghép mòi 45°, sự kiện khai trương showroom và cẩm nang bảo dưỡng bề mặt từ INTEC VIETNAM HOLDINGS.
        </p>
      </div>

      {/* Category filter tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        <button
          onClick={() => setSelectedCategory('all')}
          className={`px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
            selectedCategory === 'all'
              ? 'bg-[#0d3b30] text-white shadow-xs'
              : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
          }`}
        >
          Tất cả chuyên mục ({ARTICLES_DATA.length})
        </button>

        {categories.map((cat) => {
          const count = ARTICLES_DATA.filter((a) => a.category === cat).length;
          return (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#0d3b30] text-white shadow-xs'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
              }`}
            >
              <span>{cat}</span>
              <span className="opacity-70 text-[10px] ml-1">({count})</span>
            </button>
          );
        })}
      </div>

      {/* Featured Article Hero (when on all) */}
      {selectedCategory === 'all' && (
        <div
          onClick={() => setActiveArticleId(featuredArticle.id)}
          className="group rounded-2xl overflow-hidden border border-stone-200 hover:border-[#0d3b30] bg-white shadow-md hover:shadow-xl transition-all cursor-pointer grid grid-cols-1 lg:grid-cols-12"
        >
          <div className="lg:col-span-7 h-64 sm:h-96 relative overflow-hidden bg-stone-100">
            <img
              src={featuredArticle.coverImage}
              alt={featuredArticle.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute top-4 left-4 bg-emerald-950/90 text-amber-300 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1.5 shadow-sm">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Bài viết nổi bật</span>
            </div>
          </div>

          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center gap-2 text-xs text-stone-400 mb-2">
                <span className="font-semibold text-[#0d3b30]">{featuredArticle.category}</span>
                <span>·</span>
                <span>{featuredArticle.date}</span>
                <span>·</span>
                <span>{featuredArticle.readTime}</span>
              </div>

              <h2 className="font-serif-luxury text-xl sm:text-2xl font-bold text-stone-900 group-hover:text-[#0d3b30] transition-colors leading-snug">
                {featuredArticle.title}
              </h2>

              <p className="text-xs sm:text-sm text-stone-600 mt-3 leading-relaxed line-clamp-3">
                {featuredArticle.excerpt}
              </p>
            </div>

            <div className="pt-4 border-t border-stone-100 flex items-center justify-between text-xs font-semibold text-[#0d3b30]">
              <span>Đọc tiếp bài phân tích</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>
      )}

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredArticles.map((article) => (
          <div
            key={article.id}
            onClick={() => setActiveArticleId(article.id)}
            className="group bg-white rounded-xl border border-stone-200 hover:border-[#0d3b30] overflow-hidden shadow-xs hover:shadow-xl transition-all cursor-pointer flex flex-col justify-between"
          >
            <div className="h-48 relative overflow-hidden bg-stone-100">
              <img
                src={article.coverImage}
                alt={article.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-md text-stone-200 text-[10px] font-semibold px-2 py-0.5 rounded">
                {article.category}
              </div>
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
              <div>
                <div className="text-[11px] text-stone-400 mb-1 flex items-center gap-2">
                  <span>{article.date}</span>
                  <span>·</span>
                  <span>{article.readTime}</span>
                </div>

                <h3 className="font-serif-luxury font-bold text-base text-stone-900 group-hover:text-[#0d3b30] transition-colors line-clamp-2">
                  {article.title}
                </h3>

                <p className="text-xs text-stone-500 mt-2 line-clamp-2 leading-relaxed">
                  {article.excerpt}
                </p>
              </div>

              <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-xs font-semibold text-[#0d3b30]">
                <span>Đọc bài viết</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
