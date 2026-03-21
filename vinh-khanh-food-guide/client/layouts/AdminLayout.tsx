import { Link, Outlet, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  MapPin,
  Utensils,
  Headphones,
  QrCode,
  Mail,
  LogOut,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex bg-gray-50">
      {/* SIDEBAR */}
      <aside className="fixed left-0 top-0 h-screen w-64 bg-white border-r flex flex-col">
        <div className="p-6 border-b">
          <Link to="/" className="flex gap-3 items-center">
            <span className="text-3xl">🍜</span>
            <div>
              <p className="font-bold">Vĩnh Khánh</p>
              <p className="text-xs text-gray-500">Admin Panel</p>
            </div>
          </Link>
        </div>

        <nav className="p-4 space-y-2">
          <Link
            to="/admin"
            className="flex gap-3 p-3 rounded hover:bg-gray-100"
          >
            <LayoutDashboard className="w-5 h-5" />
            Dashboard
          </Link>

          <Link
            to="/admin/QR"
            className="flex gap-3 p-3 rounded hover:bg-gray-100"
          >
            <QrCode className="w-5 h-5" />
            QR Code
          </Link>
          <Link
            to="/admin/QR-log"
            className="flex gap-3 p-3 rounded hover:bg-gray-100"
          >
            <QrCode className="w-5 h-5" />
            QR Scan
          </Link>
          <Link
            to="/admin/poi-approval"
            className="flex gap-3 p-3 rounded hover:bg-gray-100"
          >
            <Mail className="w-5 h-5" />
            Duyệt POI
          </Link>
          <Link
            to="/admin/contacts"
            className="flex gap-3 p-3 rounded hover:bg-gray-100"
          >
            <Mail className="w-5 h-5" />
            Tin nhắn liên hệ
          </Link>
        </nav>

        <div className="mt-auto p-4">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-orange-500 text-white flex items-center justify-center rounded-full">
              {user?.username?.charAt(0).toUpperCase()}
            </div>

            <div>
              <p className="font-medium">{user?.username}</p>
              <p className="text-xs text-gray-500">ADMIN</p>
            </div>
          </div>

          <Button onClick={handleLogout} variant="outline" className="w-full">
            <LogOut className="w-4 h-4 mr-2" />
            Đăng xuất
          </Button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 ml-64 p-6 overflow-y-auto h-screen">
        <Outlet />
      </main>
    </div>
  );
}
