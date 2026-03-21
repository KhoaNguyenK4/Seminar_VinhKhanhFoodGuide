import { useState, useEffect } from "react";
import {
  QrcodeOutlined,
  ArrowUpOutlined,
  EnvironmentOutlined,
  GlobalOutlined,
} from "@ant-design/icons";

import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface QRLog {
  id: number;
  locationName: string;
  qrCode: string;
  scanTime: string;
  deviceInfo: string;
}

export default function QRLogsPage() {
  const [logs, setLogs] = useState<QRLog[]>([]);
  const [filteredLogs, setFilteredLogs] = useState<QRLog[]>([]);
  const [search, setSearch] = useState("");

  const [stats, setStats] = useState({
    total: 0,
    today: 0,
    popularLocation: "",
    popularDevice: "",
  });

  const [dailyData, setDailyData] = useState<any[]>([]);
  const [hourlyData, setHourlyData] = useState<any[]>([]);

  useEffect(() => {
    fetchLogs();
  }, []);

  const fetchLogs = async () => {
    const res = await fetch("http://localhost:8080/api/qr-scan/logs");
    const data = await res.json();

    setLogs(data);
    setFilteredLogs(data);

    calculateStats(data);
    calculateDailyData(data);
    calculateHourlyData(data);
  };

  /* ===== STATS ===== */

  const calculateStats = (data: QRLog[]) => {
    const total = data.length;

    const today = data.filter((log) => {
      const d = new Date(log.scanTime);
      const now = new Date();

      return (
        d.getDate() === now.getDate() &&
        d.getMonth() === now.getMonth() &&
        d.getFullYear() === now.getFullYear()
      );
    }).length;

    const locationCount: any = {};
    const deviceCount: any = {};

    data.forEach((log) => {
      locationCount[log.locationName] =
        (locationCount[log.locationName] || 0) + 1;

      deviceCount[log.deviceInfo] = (deviceCount[log.deviceInfo] || 0) + 1;
    });

    const popularLocation = Object.keys(locationCount).reduce(
      (a, b) => (locationCount[a] > locationCount[b] ? a : b),
      "",
    );

    let popularDevice = "";

    if (Object.keys(deviceCount).length > 0) {
      popularDevice = Object.keys(deviceCount).reduce((a, b) =>
        deviceCount[a] > deviceCount[b] ? a : b,
      );
    }

    setStats({ total, today, popularLocation, popularDevice });
  };

  /* ===== CHART DATA ===== */

  const calculateDailyData = (data: QRLog[]) => {
    const map: any = {};

    data.forEach((log) => {
      const date = new Date(log.scanTime).toLocaleDateString("vi-VN");
      map[date] = (map[date] || 0) + 1;
    });

    setDailyData(Object.keys(map).map((d) => ({ date: d, scans: map[d] })));
  };

  const calculateHourlyData = (data: QRLog[]) => {
    const map: any = {};

    data.forEach((log) => {
      const h = new Date(log.scanTime).getHours();
      map[h] = (map[h] || 0) + 1;
    });

    setHourlyData(
      Object.keys(map).map((h) => ({
        hour: `${h}:00`,
        scans: map[h],
      })),
    );
  };

  /* ===== SEARCH ===== */

  useEffect(() => {
    setFilteredLogs(
      logs.filter((l) =>
        l.locationName.toLowerCase().includes(search.toLowerCase()),
      ),
    );
  }, [search, logs]);

  const card = "bg-card border border-border rounded-xl shadow-sm p-6";

  return (
    <div className="min-h-screen bg-background p-6 space-y-6">
      {/* HEADER */}
      <div>
        <h1 className="text-xl font-bold">📊 QR Analytics</h1>
        <p className="text-muted-foreground">
          Thống kê lượt quét QR theo thời gian
        </p>
      </div>
      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className={card}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Tổng lượt quét</p>
              <p className="text-2xl font-bold">{stats.total}</p>
            </div>
            <div className="bg-primary/10 p-3 rounded-lg">
              <QrcodeOutlined className="text-primary text-xl" />
            </div>
          </div>
        </div>

        <div className={card}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Hôm nay</p>
              <p className="text-2xl font-bold">{stats.today}</p>
            </div>
            <div className="bg-primary/10 p-3 rounded-lg">
              <ArrowUpOutlined className="text-primary text-xl" />
            </div>
          </div>
        </div>

        <div className={card}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Địa điểm hot</p>
              <p className="text-lg font-semibold truncate max-w-[120px]">
                {stats.popularLocation}
              </p>
            </div>
            <div className="bg-primary/10 p-3 rounded-lg">
              <EnvironmentOutlined className="text-primary text-xl" />
            </div>
          </div>
        </div>

        <div className={card}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Thiết bị phổ biến</p>
              <p className="text-lg font-semibold truncate max-w-[150px]">
                {stats.popularDevice}
              </p>
            </div>
            <div className="bg-primary/10 p-3 rounded-lg">
              <GlobalOutlined className="text-primary text-xl" />
            </div>
          </div>
        </div>
      </div>
      {/* CHARTS */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <div className={card}>
          <h3 className="font-semibold mb-4">📅 Lượt quét theo ngày</h3>

          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={dailyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="scans" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className={card}>
          <h3 className="font-semibold mb-4">⏰ Lượt quét theo giờ</h3>

          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={hourlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="hour" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="scans" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
      {/* TABLE */}
      <div className={card}>
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-semibold">📋 Lịch sử quét QR</h3>

          <input
            placeholder="Tìm địa điểm..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="px-3 py-2 border border-input rounded-md bg-background"
          />
        </div>

        <div className="overflow-auto">
          <table className="w-full text-sm">
            <thead className="border-b text-muted-foreground">
              <tr>
                <th className="text-left py-2">Thời gian</th>
                <th className="text-left py-2">Địa điểm</th>
                <th className="text-left py-2">QR</th>
                <th className="text-left py-2">Thiết bị</th>
              </tr>
            </thead>

            <tbody>
              {filteredLogs.map((log) => (
                <tr key={log.id} className="border-b hover:bg-muted transition">
                  <td className="py-2">
                    {new Date(log.scanTime).toLocaleString("vi-VN")}
                  </td>

                  <td>{log.locationName}</td>

                  <td className="font-mono text-primary">{log.qrCode}</td>

                  <td>{log.deviceInfo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
