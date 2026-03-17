import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "@/context/AuthContext";
import { LogOut, LayoutDashboard, MapPin, Coffee, Volume2, QrCode } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Admin() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const menuItems = [
    { icon: MapPin, label: "Quản lý Địa điểm", color: "text-blue-500", bg: "bg-blue-100" },
    { icon: Coffee, label: "Quản lý Món ăn", color: "text-orange-500", bg: "bg-orange-100" },
    { icon: Volume2, label: "Audio Guide", color: "text-purple-500", bg: "bg-purple-100" },
    { icon: QrCode, label: "Mã QR", color: "text-green-500", bg: "bg-green-100" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Admin Header */}
      <header className="bg-white border-b px-6 py-4 flex items-center justify-between sticky top-0 z-10 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gradient-to-r from-red-500 to-orange-500 rounded-lg">
            <LayoutDashboard className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-xl font-bold text-gray-800">Cổng Quản Trị Server</h1>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-sm font-medium text-gray-600 bg-gray-100 px-3 py-1.5 rounded-full">
            👤 Xin chào, {user?.username || 'Admin'}
          </span>
          <Button variant="outline" size="sm" onClick={handleLogout} className="text-red-600 hover:text-red-700 hover:bg-red-50 border-red-200">
            <LogOut className="w-4 h-4 mr-2" />
            Đăng xuất
          </Button>
        </div>
      </header>

      {/* Admin Content */}
      <main className="flex-1 p-6 md:p-8">
        <div className="max-w-6xl mx-auto space-y-8">
          
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900">Tổng quan hệ thống</h2>
            <p className="text-gray-500">Quản lý toàn bộ dữ liệu của Vinh Khanh Food Guide</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {menuItems.map((item, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -5 }}
                className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow cursor-pointer"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${item.bg}`}>
                  <item.icon className={`w-6 h-6 ${item.color}`} />
                </div>
                <h3 className="font-semibold text-gray-900 text-lg">{item.label}</h3>
                <p className="text-sm text-gray-500 mt-1">Cập nhật, thêm hoặc xóa dữ liệu</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 bg-orange-50 p-6 rounded-2xl border border-orange-100">
            <h3 className="font-semibold text-orange-800 mb-2">📌 Lưu ý dành cho Admin</h3>
            <p className="text-orange-600 text-sm">
              Trang quản trị đang trong quá trình phát triển. Hiện tại, bạn có thể xem giao diện và đảm bảo luồng đăng nhập hoạt động ổn định. Các module thêm/sửa/xóa thực tế có thể được tích hợp với backend thông qua Spring Boot Data JPA.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
