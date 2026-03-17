import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "@/context/AuthContext";
import { 
  LogOut, 
  MapPin, 
  UtensilsCrossed, 
  Headphones, 
  QrCode, 
  Mail, 
  LayoutDashboard, 
  Home,
  ChefHat
} from "lucide-react";
import { locationApi, foodApi, audioGuideApi, qrCodeApi } from "@shared/api";

export default function Admin() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // State for stats
  const [stats, setStats] = useState({
    locations: '--',
    foods: '--',
    audioGuides: '--',
    qrScans: '--'
  });

  useEffect(() => {
    // Fetch real stats
    const fetchStats = async () => {
      try {
        const [locations, foods, audios, qrs] = await Promise.all([
          locationApi.getAll(),
          foodApi.getAll(),
          audioGuideApi.getAll(),
          qrCodeApi.getAll()
        ]);
        
        setStats({
          locations: locations.length.toString(),
          foods: foods.length.toString(),
          audioGuides: audios.length.toString(),
          qrScans: qrs.length.toString() // Or sum of scan counts if API supports
        });
      } catch (error) {
        console.error("Lỗi khi lấy thống kê:", error);
      }
    };
    
    fetchStats();
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const navItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: "Dashboard" },
    { id: 'locations', icon: MapPin, label: "Địa điểm" },
    { id: 'foods', icon: UtensilsCrossed, label: "Món ăn" },
    { id: 'audios', icon: Headphones, label: "Audio Guide" },
    { id: 'qrcodes', icon: QrCode, label: "QR Code" },
    { id: 'messages', icon: Mail, label: "Tin nhắn liên hệ" },
  ];

  const quickLinks = [
    { 
      id: 'locations', icon: MapPin, label: "Quản lý Địa điểm", 
      desc: "Thêm, sửa, xóa các địa điểm ẩm thực", 
      iconBg: "bg-orange-500", iconColor: "text-white" 
    },
    { 
      id: 'foods', icon: UtensilsCrossed, label: "Quản lý Món ăn", 
      desc: "Quản lý menu và giá các món ăn", 
      iconBg: "bg-amber-500", iconColor: "text-white" 
    },
    { 
      id: 'audios', icon: Headphones, label: "Quản lý Audio Guide", 
      desc: "Thêm file audio thuyết minh đa ngôn ngữ", 
      iconBg: "bg-blue-500", iconColor: "text-white" 
    },
    { 
      id: 'qrcodes', icon: QrCode, label: "Quản lý QR Code", 
      desc: "Tạo và quản lý mã QR cho địa điểm", 
      iconBg: "bg-fuchsia-500", iconColor: "text-white" 
    },
    { 
      id: 'messages', icon: Mail, label: "Tin nhắn liên hệ", 
      desc: "Xem các tin nhắn từ khách hàng gửi về", 
      iconBg: "bg-emerald-500", iconColor: "text-white" 
    },
  ];

  return (
    <div className="min-h-screen bg-[#121214] text-gray-300 font-sans flex text-sm">
      
      {/* Sidebar */}
      <aside className="w-64 bg-[#18181A] border-r border-[#27272A] flex flex-col hidden md:flex sticky top-0 h-screen">
        {/* Logo */}
        <div className="h-20 flex items-center px-6 border-b border-[#27272A]">
          <div className="flex flex-col items-center justify-center w-8 h-8 rounded-lg bg-red-500 mr-3">
             <ChefHat className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-gray-100 text-base leading-tight">Vĩnh Khánh</h1>
            <p className="text-[#A1A1AA] text-xs">Admin Panel</p>
          </div>
        </div>

        {/* Nav Menu */}
        <div className="flex-1 py-6 px-3 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = item.id === 'dashboard';
            return (
              <button
                key={item.id}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                  isActive 
                    ? "bg-[#291A14] text-orange-500" 
                    : "text-[#A1A1AA] hover:bg-[#27272A] hover:text-gray-200"
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </button>
            )
          })}
        </div>

        {/* User Profile & Logout */}
        <div className="p-4 border-t border-[#27272A]">
          <div className="flex items-center gap-3 px-2 mb-4">
            <div className="w-9 h-9 rounded-full bg-orange-600 flex items-center justify-center text-white font-bold text-sm">
              {user?.username?.charAt(0).toUpperCase() || 'A'}
            </div>
            <div>
              <p className="font-medium text-gray-200 leading-tight">{user?.username || 'admin'}</p>
              <p className="text-[10px] text-[#A1A1AA] uppercase tracking-wider mt-0.5">ADMIN</p>
            </div>
          </div>
          
          <button 
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-[#3F3F46] text-[#A1A1AA] hover:text-white hover:bg-[#27272A] hover:border-[#52525B] transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Đăng xuất
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-x-hidden p-8">
        <div className="max-w-[1200px] mx-auto">
          
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-white tracking-tight">Dashboard</h2>
              <p className="text-[#A1A1AA] mt-1 text-sm">Chào mừng trở lại, {user?.username || 'admin'}!</p>
            </div>
            <button 
              onClick={() => navigate('/')}
              className="flex items-center gap-2 px-4 py-2 rounded-lg border border-[#3F3F46] text-[#A1A1AA] hover:text-white hover:bg-[#27272A] transition-colors bg-[#18181A]"
            >
              <Home className="w-4 h-4" />
              Xem trang chủ
            </button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            {/* Thống kê địa điểm */}
            <div className="bg-[#18181A] border border-[#27272A] rounded-xl p-5 relative overflow-hidden flex flex-col justify-center h-28">
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-16 bg-red-500 rounded-r-md"></div>
              <div className="pl-4">
                <p className="text-[#A1A1AA] mb-1 font-medium">Tổng địa điểm</p>
                <h3 className="text-2xl font-bold text-white">{stats.locations}</h3>
              </div>
            </div>

            {/* Thống kê món ăn */}
            <div className="bg-[#18181A] border border-[#27272A] rounded-xl p-5 relative overflow-hidden flex flex-col justify-center h-28">
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-16 bg-orange-500 rounded-r-md"></div>
              <div className="pl-4">
                <p className="text-[#A1A1AA] mb-1 font-medium">Tổng món ăn</p>
                <h3 className="text-2xl font-bold text-white">{stats.foods}</h3>
              </div>
            </div>

            {/* Thống kê Audio */}
            <div className="bg-[#18181A] border border-[#27272A] rounded-xl p-5 relative overflow-hidden flex flex-col justify-center h-28">
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-16 bg-blue-600 rounded-r-md"></div>
              <div className="pl-4">
                <p className="text-[#A1A1AA] mb-1 font-medium">Audio Guides</p>
                <h3 className="text-2xl font-bold text-white">{stats.audioGuides}</h3>
              </div>
            </div>

            {/* Thống kê QR */}
            <div className="bg-[#18181A] border border-[#27272A] rounded-xl p-5 relative overflow-hidden flex flex-col justify-center h-28">
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-16 bg-purple-500 rounded-r-md"></div>
              <div className="pl-4">
                <p className="text-[#A1A1AA] mb-1 font-medium">Lượt quét QR</p>
                <h3 className="text-2xl font-bold text-white">{stats.qrScans}</h3>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-200">Quản lý nhanh</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {quickLinks.map((link) => (
                <motion.button
                  key={link.id}
                  whileHover={{ scale: 1.01, backgroundColor: '#27272A' }}
                  whileTap={{ scale: 0.99 }}
                  className="bg-[#18181A] border border-[#27272A] hover:border-[#3F3F46] rounded-xl p-4 flex items-center gap-4 text-left transition-colors"
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${link.iconBg}`}>
                    <link.icon className={`w-6 h-6 ${link.iconColor}`} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-200 text-sm">{link.label}</h4>
                    <p className="text-[#A1A1AA] text-xs mt-1 leading-snug">{link.desc}</p>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
