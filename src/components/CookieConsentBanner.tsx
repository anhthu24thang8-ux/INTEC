import React, { useState, useEffect } from 'react';
import { LanguageCode } from '../data/showroomData';

interface CookieConsentBannerProps {
  language: LanguageCode;
}

const STORAGE_KEY = 'ivh_showroom_cookie_consent_v1';

export const CookieConsentBanner: React.FC<CookieConsentBannerProps> = ({ language }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  const dismiss = (choice: 'accepted' | 'essential') => {
    try {
      window.localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      // Ignore storage failures
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Cookie consent"
      className="fixed bottom-16 lg:bottom-4 right-4 left-4 sm:left-auto sm:max-w-md z-40 bg-[#FAF8F5] border border-[#1E1E1E] shadow-2xl p-5 space-y-3"
    >
      <div className="text-[10px] uppercase tracking-[0.2em] text-[#8A8580]">
        {language === 'EN' ? 'Privacy Preferences' : 'Quyền Riêng Tư & Cookie'}
      </div>
      <p className="text-xs text-[#4C4742] leading-relaxed">
        {language === 'EN'
          ? 'We use essential cookies to keep your saved swatches, compare list, and sample box preferences across visits.'
          : 'Website sử dụng cookie thiết yếu để lưu danh sách mẫu yêu thích, so sánh và giỏ mẫu của bạn.'}
      </p>
      <div className="flex items-center gap-2.5 pt-1">
        <button
          type="button"
          onClick={() => dismiss('accepted')}
          className="px-4 py-2 bg-[#1E1E1E] text-[#FAF8F5] text-[10px] uppercase tracking-[0.18em] cursor-pointer"
        >
          {language === 'EN' ? 'Accept All' : 'Chấp nhận'}
        </button>
        <button
          type="button"
          onClick={() => dismiss('essential')}
          className="px-4 py-2 border border-[#1E1E1E] text-[#1E1E1E] text-[10px] uppercase tracking-[0.18em] cursor-pointer"
        >
          {language === 'EN' ? 'Essential Only' : 'Chỉ thiết yếu'}
        </button>
      </div>
    </div>
  );
};
