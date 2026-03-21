/**
 * Admin Dashboard - Trang quản trị chính
 */

import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { MapPin, Utensils, Headphones, QrCode, Mail, Home } from "lucide-react";
import { useEffect, useState } from "react";
export default function AdminDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    locations: 0,
    foods: 0,
    audios: 0,
    qrCodes: 0,
    contacts: 0,
  });
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [locationsRes, foodsRes, audiosRes, qrRes, contactsRes] =
          await Promise.all([
            fetch("http://localhost:8080/api/locations"),
            fetch("http://localhost:8080/api/foods"),
            fetch("http://localhost:8080/api/audio-guides"),
            fetch("http://localhost:8080/api/qr-codes"),
            fetch("http://localhost:8080/api/contact"),
          ]);

        const locations = await locationsRes.json();
        const foods = await foodsRes.json();
        const audios = await audiosRes.json();
        const qrs = await qrRes.json();
        const contacts = await contactsRes.json();

        setStats({
          locations: locations.length,
          foods: foods.length,
          audios: audios.length,
          qrCodes: qrs.length,
          contacts: contacts.length,
        });
      } catch (error) {
        console.error("Dashboard load error:", error);
      }
    };

    fetchStats();
  }, []);
  const menuItems = [
    {
      title: "Quản lý Địa điểm",
      description: "Thêm, sửa, xóa các địa điểm ẩm thực",
      icon: MapPin,
      href: "/admin/locations",
      color: "from-red-500 to-orange-500",
    },
    {
      title: "Quản lý Món ăn",
      description: "Quản lý menu và giá các món ăn",
      icon: Utensils,
      href: "/admin/foods",
      color: "from-orange-500 to-yellow-500",
    },
    {
      title: "Quản lý Audio Guide",
      description: "Thêm file audio thuyết minh đa ngôn ngữ",
      icon: Headphones,
      href: "/admin/audios",
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "Quản lý QR Code",
      description: "Tạo và quản lý mã QR cho địa điểm",
      icon: QrCode,
      href: "/admin/qr",
      color: "from-purple-500 to-pink-500",
    },
    {
      title: "Tin nhắn liên hệ",
      description: "Xem các tin nhắn khách hàng gửi",
      icon: Mail,
      href: "/admin/contacts",
      color: "from-green-500 to-teal-500",
    },
  ];

  return (
    <div className="w-full">
      {/* ===== TOP BAR ===== */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-500">Chào mừng trở lại, {user?.username}</p>
          </div>

          <Link to="/">
            <Button variant="outline" size="sm">
              <Home className="h-4 w-4 mr-2" />
              Xem trang chủ
            </Button>
          </Link>
        </div>
      </header>

      {/* ===== CONTENT ===== */}
      <div className="p-6">
        {/* ===== STATS ===== */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="border-l-4 border-l-red-500">
            <CardHeader>
              <CardDescription>Tổng địa điểm</CardDescription>
              <CardTitle className="text-3xl">{stats.locations}</CardTitle>
            </CardHeader>
          </Card>

          <Card className="border-l-4 border-l-orange-500">
            <CardHeader>
              <CardDescription>Tổng món ăn</CardDescription>
              <CardTitle className="text-3xl"> {stats.foods}</CardTitle>
            </CardHeader>
          </Card>

          <Card className="border-l-4 border-l-blue-500">
            <CardHeader>
              <CardDescription>Audio Guides</CardDescription>
              <CardTitle className="text-3xl">{stats.audios}</CardTitle>
            </CardHeader>
          </Card>

          <Card className="border-l-4 border-l-purple-500">
            <CardHeader>
              <CardDescription>Lịch sử QR</CardDescription>
              <CardTitle className="text-3xl">{stats.qrCodes}</CardTitle>
            </CardHeader>
          </Card>
        </div>

        {/* ===== QUICK MANAGEMENT ===== */}
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          Quản lý nhanh
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {menuItems.map((item) => (
            <Link key={item.href} to={item.href}>
              <Card className="hover:shadow-lg transition cursor-pointer group">
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-12 h-12 rounded-lg bg-gradient-to-br ${item.color}
                      flex items-center justify-center text-white
                      group-hover:scale-110 transition`}
                    >
                      <item.icon className="h-6 w-6" />
                    </div>

                    <div>
                      <CardTitle className="text-lg">{item.title}</CardTitle>

                      <CardDescription>{item.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
