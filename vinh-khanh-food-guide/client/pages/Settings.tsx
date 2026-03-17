import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useLanguage } from "@/context/LanguageContext";
import { motion } from "framer-motion";
import { Languages, Info, CheckCircle2 } from "lucide-react";

export default function Settings() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-white flex flex-col"
    >
      <Header />

      {/* Hero */}
      <section className="py-12 md:py-16 bg-gradient-to-br from-orange-50 to-red-50 text-center">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 rounded-full mb-4">
              <span className="text-3xl">⚙️</span>
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">{t('settings.title')}</h1>
            <p className="text-gray-500">Tùy chỉnh trải nghiệm của bạn</p>
          </motion.div>
        </div>
      </section>

      {/* Settings Content */}
      <section className="py-12 flex-1">
        <div className="container mx-auto px-4 max-w-2xl space-y-6">

          {/* Language Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl border border-orange-100 shadow-sm overflow-hidden"
          >
            <div className="flex items-center gap-3 p-5 border-b border-orange-50 bg-orange-50/50">
              <div className="w-9 h-9 bg-orange-100 rounded-lg flex items-center justify-center">
                <Languages className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <h2 className="font-semibold text-gray-900">{t('settings.language')}</h2>
                <p className="text-xs text-gray-500">{t('settings.lang.desc')}</p>
              </div>
            </div>

            <div className="p-4 space-y-3">
              {/* Vietnamese Option */}
              <button
                onClick={() => setLanguage('vi')}
                className={`w-full flex items-center justify-between p-4 rounded-xl border-2 transition-all duration-200 ${
                  language === 'vi'
                    ? 'border-orange-500 bg-orange-50'
                    : 'border-gray-100 hover:border-orange-200 hover:bg-orange-50/50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">🇻🇳</span>
                  <div className="text-left">
                    <div className="font-medium text-gray-900">Tiếng Việt</div>
                    <div className="text-xs text-gray-400">Vietnamese</div>
                  </div>
                </div>
                {language === 'vi' && <CheckCircle2 className="w-5 h-5 text-orange-500" />}
              </button>

              {/* English Option */}
              <button
                onClick={() => setLanguage('en')}
                className={`w-full flex items-center justify-between p-4 rounded-xl border-2 transition-all duration-200 ${
                  language === 'en'
                    ? 'border-orange-500 bg-orange-50'
                    : 'border-gray-100 hover:border-orange-200 hover:bg-orange-50/50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">🇺🇸</span>
                  <div className="text-left">
                    <div className="font-medium text-gray-900">English</div>
                    <div className="text-xs text-gray-400">Tiếng Anh</div>
                  </div>
                </div>
                {language === 'en' && <CheckCircle2 className="w-5 h-5 text-orange-500" />}
              </button>
            </div>
          </motion.div>

        </div>
      </section>

      <Footer />
    </motion.div>
  );
}
