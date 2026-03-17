import { Link, useNavigate, useLocation } from "react-router-dom";
import { ChefHat, QrCode, Settings, LogIn, LogOut, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { useAuth } from "@/context/AuthContext";

export const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { language, t } = useLanguage();
  const { user, logout, isLoggedIn } = useAuth();

  const isActive = (path: string) => location.pathname === path;

  const navLinkClass = (path: string) =>
    `px-4 py-2 rounded-md font-medium transition-colors ${
      isActive(path)
        ? "text-orange-600 bg-orange-50"
        : "text-gray-600 hover:text-orange-600 hover:bg-orange-50"
    }`;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-orange-200 bg-white/80 backdrop-blur-md">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">

          {/* Logo */}
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link to="/" className="flex items-center gap-2">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-red-500 to-orange-500">
                <ChefHat className="w-6 h-6 text-white" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-lg font-bold text-gray-900">Vĩnh Khánh</h1>
                <p className="text-xs text-orange-600">Phố Ẩm Thực</p>
              </div>
            </Link>
          </motion.div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            <motion.div whileHover={{ y: -2 }} transition={{ type: "spring", stiffness: 300 }}>
              <Link to="/" className={navLinkClass('/')}>{t('nav.home')}</Link>
            </motion.div>
            <motion.div whileHover={{ y: -2 }} transition={{ type: "spring", stiffness: 300 }}>
              <Link to="/about" className={navLinkClass('/about')}>{t('nav.about')}</Link>
            </motion.div>
            <motion.div whileHover={{ y: -2 }} transition={{ type: "spring", stiffness: 300 }}>
              <Link to="/contact" className={navLinkClass('/contact')}>{t('nav.contact')}</Link>
            </motion.div>
            <motion.div whileHover={{ y: -2 }} transition={{ type: "spring", stiffness: 300 }}>
              <Button
                variant="ghost"
                onClick={() => navigate('/qr-scanner')}
                className={`font-medium transition-colors ${
                  isActive('/qr-scanner')
                    ? "text-orange-600 bg-orange-50"
                    : "text-gray-600 hover:text-orange-600 hover:bg-orange-50"
                }`}
              >
                <QrCode className="h-4 w-4 mr-2" />
                {t('nav.scan')}
              </Button>
            </motion.div>
          </nav>

          {/* Right side: Language badge + Settings */}
          <div className="flex items-center gap-2">
            {/* Current language badge */}
            <motion.div whileHover={{ scale: 1.05 }}>
              <Link
                to="/settings"
                className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-orange-50 border border-orange-100 hover:bg-orange-100 transition-colors"
              >
                <span className="text-sm">{language === 'vi' ? '🇻🇳' : '🇺🇸'}</span>
                <span className="text-xs font-medium text-orange-700 uppercase">{language}</span>
              </Link>
            </motion.div>

            {/* Settings button */}
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => navigate('/settings')}
                className={`rounded-lg transition-colors ${
                  isActive('/settings')
                    ? "text-orange-600 bg-orange-50"
                    : "text-gray-500 hover:text-orange-600 hover:bg-orange-50"
                }`}
              >
                <Settings className="h-5 w-5" />
              </Button>
            </motion.div>

            {/* Admin Dashboard Button (Only visible if logged in) */}
            {isLoggedIn && (
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="outline"
                  onClick={() => navigate('/admin')}
                  className="hidden sm:flex border-red-200 text-red-600 hover:bg-red-50 transition-colors"
                >
                  <User className="h-4 w-4 mr-2" />
                  Trang Quản Trị
                </Button>
              </motion.div>
            )}

            {/* QR button (mobile) */}
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                onClick={() => navigate('/qr-scanner')}
                className={`sm:inline-flex hidden px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  isActive('/qr-scanner')
                    ? "bg-orange-600 text-white shadow-inner scale-95"
                    : "bg-gradient-to-r from-red-500 to-orange-500 text-white hover:shadow-lg"
                }`}
              >
                <QrCode className="h-4 w-4 mr-2" />
                {t('nav.scan')}
              </Button>
            </motion.div>
          </div>
        </div>
      </div>
    </header>
  );
};
