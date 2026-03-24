import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Language = 'vi' | 'en' | 'ja' | 'ko' | 'fr' | 'zh' | 'th';

export const translations = {
  // App title
  'app.title': {
    vi: 'Vĩnh Khánh Food Guide', en: 'Vinh Khanh Food Guide',
    ja: 'ヴィンカインフードガイド', ko: '빈칸 푸드 가이드',
    fr: 'Guide Gastronomique Vinh Khanh', zh: '永庆美食指南', th: 'คู่มืออาหารวิงห์คั้ญ',
  },

  // Navigation
  'nav.home': {
    vi: 'Trang Chủ', en: 'Home', ja: 'ホーム',
    ko: '홈', fr: 'Accueil', zh: '首页', th: 'หน้าหลัก',
  },
  'nav.about': {
    vi: 'Giới Thiệu', en: 'About', ja: '概要',
    ko: '소개', fr: 'À propos', zh: '关于', th: 'เกี่ยวกับ',
  },
  'nav.contact': {
    vi: 'Liên Hệ', en: 'Contact', ja: 'お問い合わせ',
    ko: '연락처', fr: 'Contact', zh: '联系', th: 'ติดต่อ',
  },
  'nav.scan': {
    vi: 'Quét QR', en: 'Scan QR', ja: 'QRスキャン',
    ko: 'QR 스캔', fr: 'Scanner QR', zh: '扫QR', th: 'สแกน QR',
  },
  'nav.settings': {
    vi: 'Cài Đặt', en: 'Settings', ja: '設定',
    ko: '설정', fr: 'Paramètres', zh: '设置', th: 'ตั้งค่า',
  },

  // Homepage
  'home.hero.title': {
    vi: 'Phố Ẩm Thực Vĩnh Khánh', en: 'Vinh Khanh Food Street',
    ja: 'ヴィンカイン美食街', ko: '빈칸 음식 거리',
    fr: 'Rue Gastronomique Vinh Khanh', zh: '永庆美食街', th: 'ถนนอาหารวิงห์คั้ญ',
  },
  'home.hero.subtitle': {
    vi: 'Khám phá những quán ăn ngon nhất, từ phở truyền thống đến hải sản tươi sống.',
    en: 'Discover the best eateries, from traditional Pho to fresh seafood.',
    ja: '伝統的なフォーから新鮮なシーフードまで、最高のレストランを発見しましょう。',
    ko: '전통 쌀국수부터 신선한 해산물까지 최고의 식당을 발견하세요.',
    fr: 'Découvrez les meilleures tables, du Pho traditionnel aux fruits de mer frais.',
    zh: '探索最好的餐厅，从传统的河粉到新鲜的海鲜。',
    th: 'ค้นพบร้านอาหารที่ดีที่สุด ตั้งแต่ก๋วยเตี๋ยวแบบดั้งเดิมไปจนถึงอาหารทะเลสด',
  },
  'home.search': {
    vi: 'Tìm kiếm quán ăn...', en: 'Search eateries...',
    ja: 'レストランを検索...', ko: '음식점 검색...',
    fr: 'Rechercher des restaurants...', zh: '搜索餐厅...', th: 'ค้นหาร้านอาหาร...',
  },
  'home.search.btn': {
    vi: 'Tìm', en: 'Search', ja: '検索',
    ko: '검색', fr: 'Chercher', zh: '搜索', th: 'ค้นหา',
  },
  'home.found': {
    vi: 'Tìm thấy', en: 'Found', ja: '見つかった',
    ko: '찾음', fr: 'Trouvé', zh: '找到', th: 'พบ',
  },
  'home.locations': {
    vi: 'địa điểm', en: 'locations', ja: '場所',
    ko: '위치', fr: 'lieux', zh: '地点', th: 'สถานที่',
  },
  'home.clear': {
    vi: 'Xóa Bộ Lọc', en: 'Clear Filter', ja: 'フィルターをクリア',
    ko: '필터 지우기', fr: 'Effacer le filtre', zh: '清除筛选', th: 'ล้างตัวกรอง',
  },
  'home.empty': {
    vi: 'Không tìm thấy địa điểm nào phù hợp', en: 'No locations found',
    ja: '場所が見つかりません', ko: '위치를 찾을 수 없습니다',
    fr: 'Aucun lieu trouvé', zh: '未找到位置', th: 'ไม่พบสถานที่',
  },
  'home.empty.hint': {
    vi: 'Thử thay đổi từ khóa tìm kiếm', en: 'Try changing your search term',
    ja: '検索キーワードを変更してみてください', ko: '검색어를 변경해 보세요',
    fr: 'Essayez de changer votre terme de recherche', zh: '尝试更改搜索词', th: 'ลองเปลี่ยนคำค้นหา',
  },
  'home.cta.title': {
    vi: 'Sẵn Sàng Khám Phá?', en: 'Ready to Explore?',
    ja: '探検する準備はできていますか？', ko: '탐험할 준비가 됐나요?',
    fr: 'Prêt à Explorer?', zh: '准备好探索了吗？', th: 'พร้อมสำรวจแล้วหรือยัง?',
  },
  'home.cta.ios': {
    vi: 'Tải iOS', en: 'Get on iOS', ja: 'iOSで入手',
    ko: 'iOS에서 받기', fr: 'Obtenir sur iOS', zh: '在iOS上获取', th: 'รับบน iOS',
  },
  'home.cta.android': {
    vi: 'Tải Android', en: 'Get on Android', ja: 'Androidで入手',
    ko: 'Android에서 받기', fr: 'Obtenir sur Android', zh: '在Android上获取', th: 'รับบน Android',
  },

  // Location Card & Detail
  'card.no_desc': {
    vi: 'Khám phá hương vị đặc sắc tại đây', en: 'Explore unique flavors here',
    ja: 'ここでユニークな味を探求しましょう', ko: '여기서 독특한 맛을 탐험하세요',
    fr: 'Explorez des saveurs uniques ici', zh: '在这里探索独特的风味', th: 'สำรวจรสชาติที่เป็นเอกลักษณ์ที่นี่',
  },
  'card.view': {
    vi: 'Xem Chi Tiết', en: 'View Details', ja: '詳細を見る',
    ko: '세부 정보 보기', fr: 'Voir les détails', zh: '查看详情', th: 'ดูรายละเอียด',
  },
  'detail.back': {
    vi: 'Quay lại', en: 'Back', ja: '戻る',
    ko: '뒤로', fr: 'Retour', zh: '返回', th: 'กลับ',
  },
  'detail.foods': {
    vi: 'Món Ăn', en: 'Dishes', ja: '料理',
    ko: '요리', fr: 'Plats', zh: '菜肴', th: 'อาหาร',
  },
  'detail.audio': {
    vi: 'Audio Guide (Thuyết Minh)', en: 'Audio Guide',
    ja: 'オーディオガイド', ko: '오디오 가이드',
    fr: 'Guide Audio', zh: '语音导览', th: 'คู่มือเสียง',
  },
  'detail.audio.desc': {
    vi: 'Chọn ngôn ngữ để nghe thuyết minh về địa điểm này',
    en: 'Choose a language to hear about this location',
    ja: 'この場所について聞くために言語を選択してください',
    ko: '이 장소에 대해 듣기 위한 언어를 선택하세요',
    fr: 'Choisissez une langue pour entendre parler de ce lieu',
    zh: '选择语言以了解此地点', th: 'เลือกภาษาเพื่อฟังเกี่ยวกับสถานที่นี้',
  },
  'detail.not_found': {
    vi: 'Không tìm thấy địa điểm hoặc có lỗi xảy ra',
    en: 'Location not found or an error occurred',
    ja: '場所が見つかりません', ko: '위치를 찾을 수 없습니다',
    fr: 'Lieu introuvable', zh: '未找到位置', th: 'ไม่พบสถานที่',
  },
  'detail.back_home': {
    vi: 'Quay lại trang chủ', en: 'Back to Home', ja: 'ホームに戻る',
    ko: '홈으로 돌아가기', fr: 'Retour à l\'accueil', zh: '返回首页', th: 'กลับสู่หน้าหลัก',
  },

  // Settings
  'settings.title': {
    vi: 'Cài Đặt', en: 'Settings', ja: '設定',
    ko: '설정', fr: 'Paramètres', zh: '设置', th: 'ตั้งค่า',
  },
  'settings.language': {
    vi: 'Ngôn Ngữ', en: 'Language', ja: '言語',
    ko: '언어', fr: 'Langue', zh: '语言', th: 'ภาษา',
  },
  'settings.lang.desc': {
    vi: 'Chọn ngôn ngữ hiển thị của ứng dụng',
    en: 'Choose the display language of the app',
    ja: 'アプリの表示言語を選択してください',
    ko: '앱 표시 언어를 선택하세요',
    fr: 'Choisissez la langue d\'affichage de l\'application',
    zh: '选择应用程序的显示语言', th: 'เลือกภาษาที่แสดงของแอป',
  },
  'settings.vi':  { vi: 'Tiếng Việt',           en: 'Vietnamese',  ja: 'ベトナム語',   ko: '베트남어',   fr: 'Vietnamien',  zh: '越南语',   th: 'เวียดนาม'   },
  'settings.en':  { vi: 'Tiếng Anh',             en: 'English',     ja: '英語',         ko: '영어',       fr: 'Anglais',     zh: '英语',     th: 'อังกฤษ'     },
  'settings.ja':  { vi: 'Tiếng Nhật',            en: 'Japanese',    ja: '日本語',       ko: '일본어',     fr: 'Japonais',    zh: '日语',     th: 'ญี่ปุ่น'    },
  'settings.ko':  { vi: 'Tiếng Hàn',             en: 'Korean',      ja: '韓国語',       ko: '한국어',     fr: 'Coréen',      zh: '韩语',     th: 'เกาหลี'     },
  'settings.fr':  { vi: 'Tiếng Pháp',            en: 'French',      ja: 'フランス語',   ko: '프랑스어',   fr: 'Français',    zh: '法语',     th: 'ฝรั่งเศส'   },
  'settings.zh':  { vi: 'Tiếng Trung',           en: 'Chinese',     ja: '中国語',       ko: '중국어',     fr: 'Chinois',     zh: '中文',     th: 'จีน'        },
  'settings.th':  { vi: 'Tiếng Thái',            en: 'Thai',        ja: 'タイ語',       ko: '태국어',     fr: 'Thaïlandais', zh: '泰语',     th: 'ไทย'        },
  'settings.app_info': {
    vi: 'Thông Tin Ứng Dụng', en: 'App Info', ja: 'アプリ情報',
    ko: '앱 정보', fr: 'Infos App', zh: '应用信息', th: 'ข้อมูลแอป',
  },
  'settings.version': {
    vi: 'Phiên bản', en: 'Version', ja: 'バージョン',
    ko: '버전', fr: 'Version', zh: '版本', th: 'เวอร์ชัน',
  },
} as const;

type TranslationKey = keyof typeof translations;

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: TranslationKey) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('app_language');
    const validLangs: Language[] = ['vi', 'en', 'ja', 'ko', 'fr', 'zh', 'th'];
    return validLangs.includes(saved as Language) ? (saved as Language) : 'vi';
  });

  // Write to localStorage SYNCHRONOUSLY to avoid race condition with React Query
  const setLanguage = (lang: Language) => {
    localStorage.setItem('app_language', lang);
    setLanguageState(lang);
  };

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
