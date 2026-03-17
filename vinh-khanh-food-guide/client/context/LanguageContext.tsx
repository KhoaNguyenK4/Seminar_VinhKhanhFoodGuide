import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type Language = 'vi' | 'en';

export const translations = {
  // App title
  'app.title':           { vi: 'Vĩnh Khánh Food Guide', en: 'Vinh Khanh Food Guide' },

  // Navigation
  'nav.home':            { vi: 'Trang Chủ', en: 'Home' },
  'nav.about':           { vi: 'Giới Thiệu', en: 'About' },
  'nav.contact':         { vi: 'Liên Hệ', en: 'Contact' },
  'nav.scan':            { vi: 'Quét QR', en: 'Scan QR' },
  'nav.settings':        { vi: 'Cài Đặt', en: 'Settings' },

  // Homepage
  'home.hero.title':     { vi: 'Phố Ẩm Thực Vĩnh Khánh', en: 'Vinh Khanh Food Street' },
  'home.hero.subtitle':  { vi: 'Khám phá những quán ăn ngon nhất, từ phở truyền thống đến hải sản tươi sống. Hướng dẫn tự động cho mọi bữa ăn của bạn.', en: 'Discover the best eateries, from traditional Pho to fresh seafood. Your automatic guide for every meal.' },
  'home.search':         { vi: 'Tìm kiếm quán ăn...', en: 'Search eateries...' },
  'home.search.btn':     { vi: 'Tìm', en: 'Search' },
  'home.stat.locations': { vi: 'Địa Điểm', en: 'Locations' },
  'home.stat.customers': { vi: 'Khách Hàng Hài Lòng', en: 'Happy Customers' },
  'home.stat.rating':    { vi: 'Xếp Hạng', en: 'Rating' },
  'home.found':          { vi: 'Tìm thấy', en: 'Found' },
  'home.locations':      { vi: 'địa điểm', en: 'locations' },
  'home.clear':          { vi: 'Xóa Bộ Lọc', en: 'Clear Filter' },
  'home.empty':          { vi: 'Không tìm thấy địa điểm nào phù hợp', en: 'No locations found' },
  'home.empty.hint':     { vi: 'Thử thay đổi từ khóa tìm kiếm', en: 'Try changing your search term' },
  'home.cta.title':      { vi: 'Sẵn Sàng Khám Phá?', en: 'Ready to Explore?' },
  'home.cta.subtitle':   { vi: 'Tải ứng dụng di động để nhận thông báo mới nhất và tận hưởng ưu đãi độc quyền', en: 'Download our mobile app to get the latest updates and exclusive offers' },
  'home.cta.ios':        { vi: 'Tải iOS', en: 'Get on iOS' },
  'home.cta.android':    { vi: 'Tải Android', en: 'Get on Android' },

  // Location Card & Detail
  'card.no_desc':        { vi: 'Khám phá hương vị đặc sắc tại đây', en: 'Explore unique flavors here' },
  'card.view':           { vi: 'Xem Chi Tiết', en: 'View Details' },
  'detail.back':         { vi: 'Quay lại', en: 'Back' },
  'detail.foods':        { vi: 'Món Ăn', en: 'Dishes' },
  'detail.audio':        { vi: 'Audio Guide (Thuyết Minh)', en: 'Audio Guide' },
  'detail.audio.desc':   { vi: 'Chọn ngôn ngữ để nghe thuyết minh về địa điểm này', en: 'Choose a language to hear about this location' },
  'detail.not_found':    { vi: 'Không tìm thấy địa điểm hoặc có lỗi xảy ra', en: 'Location not found or an error occurred' },
  'detail.back_home':    { vi: 'Quay lại trang chủ', en: 'Back to Home' },

  // Settings
  'settings.title':      { vi: 'Cài Đặt', en: 'Settings' },
  'settings.language':   { vi: 'Ngôn Ngữ', en: 'Language' },
  'settings.lang.desc':  { vi: 'Chọn ngôn ngữ hiển thị của ứng dụng', en: 'Choose the display language of the app' },
  'settings.vi':         { vi: 'Tiếng Việt', en: 'Vietnamese' },
  'settings.en':         { vi: 'English (Tiếng Anh)', en: 'English' },
  'settings.appearance': { vi: 'Giao Diện', en: 'Appearance' },
  'settings.app_info':   { vi: 'Thông Tin Ứng Dụng', en: 'App Info' },
  'settings.version':    { vi: 'Phiên bản', en: 'Version' },
} as const;

type TranslationKey = keyof typeof translations;

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: TranslationKey) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>(() => {
    // Persist language choice in localStorage
    const saved = localStorage.getItem('app_language');
    return (saved === 'en' || saved === 'vi') ? saved : 'vi';
  });

  useEffect(() => {
    localStorage.setItem('app_language', language);
  }, [language]);

  const t = (key: TranslationKey): string => {
    return translations[key][language];
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used inside LanguageProvider');
  return ctx;
};
