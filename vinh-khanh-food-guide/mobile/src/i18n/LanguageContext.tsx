import React, { createContext, useContext, useState } from 'react';

export const translations = {
  vi: {
    app_title: 'Phố Ẩm Thực Vĩnh Khánh',
    app_subtitle: 'Khám phá ẩm thực Việt Nam',

    home: 'Trang chủ',
    map: 'Bản đồ',
    lang: 'Ngôn ngữ',

    category: 'Danh mục',

    pho_title: 'Phở Bò Hà Nội',
    pho_desc: 'Nước dùng ninh từ xương trong 12 tiếng',
    pho_audio:
      'Phở bò Hà Nội với nước dùng ninh từ xương trong mười hai tiếng.',

    banhmi_title: 'Bánh Mì Sài Gòn',
    banhmi_desc: 'Pate, chả lụa, thịt nguội',
    banhmi_audio:
      'Bánh mì Sài Gòn với pate, chả lụa và thịt nguội truyền thống.',
  },

  en: {
    app_title: 'Vinh Khanh Food Street',
    app_subtitle: 'Discover Vietnamese Cuisine',

    home: 'Home',
    map: 'Map',
    lang: 'Language',

    category: 'Categories',

    pho_title: 'Hanoi Beef Pho',
    pho_desc: 'Broth simmered from bones for 12 hours',
    pho_audio:
      'Hanoi beef pho with broth simmered from bones for twelve hours.',

    banhmi_title: 'Saigon Banh Mi',
    banhmi_desc: 'Pate, Vietnamese pork, cold cuts',
    banhmi_audio:
      'Saigon banh mi with pate, Vietnamese pork and traditional cold cuts.',
  },
};

export type Lang = keyof typeof translations;
type Translation = typeof translations.vi;

const LanguageContext = createContext<{
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Translation;
}>(null as any);

export const LanguageProvider = ({ children }: { children: React.ReactNode }) => {
  const [lang, setLang] = useState<Lang>('vi');

  return (
    <LanguageContext.Provider
      value={{ lang, setLang, t: translations[lang] }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);