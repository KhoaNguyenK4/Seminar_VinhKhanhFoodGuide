import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

export default function ProtectedRoute() {
  const { isLoggedIn } = useAuth();

  // Nếu không đăng nhập => Bật ra ngoài trang Login
  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  // Nếu đã đăng nhập => Render trang con được bảo vệ
  return <Outlet />;
}
