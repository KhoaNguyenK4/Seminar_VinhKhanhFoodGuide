import { RequestHandler } from "express";

// Dữ liệu tạm thời - Thay bằng database query thực tế
const mockQRLogs = [
  {
    id: 1,
    scanTime: new Date("2026-03-12T13:47:00"),
    locationName: "Quán Bánh mì Việt Nam",
    qrCode: "VK003",
    language: "한국어",
    deviceType: "Tablet",
    ipAddress: "192.168.159.19"
  },
  {
    id: 2,
    scanTime: new Date("2026-03-12T09:42:00"),
    locationName: "Quán Phở truyền thống",
    qrCode: "VK002",
    language: "中文",
    deviceType: "Desktop",
    ipAddress: "192.168.108.35"
  },
  {
    id: 3,
    scanTime: new Date("2026-03-12T09:10:00"),
    locationName: "Quán Bún bò Huế",
    qrCode: "VK005",
    language: "English",
    deviceType: "Desktop",
    ipAddress: "192.168.47.181"
  },
  {
    id: 4,
    scanTime: new Date("2026-03-11T15:30:00"),
    locationName: "Quán Bánh mì Việt Nam",
    qrCode: "VK003",
    language: "한국어",
    deviceType: "Mobile",
    ipAddress: "192.168.159.20"
  },
  {
    id: 5,
    scanTime: new Date("2026-03-11T14:15:00"),
    locationName: "Quán Phở truyền thống",
    qrCode: "VK002",
    language: "Tiếng Việt",
    deviceType: "Desktop",
    ipAddress: "192.168.108.36"
  },
  {
    id: 6,
    scanTime: new Date("2026-03-10T10:20:00"),
    locationName: "Quán Bún bò Huế",
    qrCode: "VK005",
    language: "日本語",
    deviceType: "Tablet",
    ipAddress: "192.168.47.182"
  }
];

export const handleGetQRLogs: RequestHandler = async (req, res) => {
  try {
    // TODO: Thay bằng query database thực tế
    // Ví dụ với Prisma:
    // const logs = await prisma.qrLog.findMany({
    //   orderBy: { scanTime: "desc" },
    //   take: 100
    // });

    res.json(mockQRLogs);
  } catch (error) {
    console.error("Error fetching QR logs:", error);
    res.status(500).json({ error: "Failed to fetch QR logs" });
  }
};
