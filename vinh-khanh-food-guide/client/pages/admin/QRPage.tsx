import React, { useEffect, useState } from "react";
import {
  Row,
  Col,
  Card,
  Button,
  Tag,
  Space,
  Typography,
  message,
  Spin,
  Input,
  Modal,
  Select,
} from "antd";

import {
  PlusOutlined,
  DownloadOutlined,
  CopyOutlined,
  PauseCircleOutlined,
  CheckCircleOutlined,
  EditOutlined,
  DeleteOutlined,
  QrcodeOutlined,
} from "@ant-design/icons";

const { Title, Text } = Typography;

const API = "http://localhost:8080";

interface QRItem {
  id: string;
  title: string;
  description: string;
  type: string;
  code: string;
  url: string;
  qrImage: string;
  status: "active" | "inactive";
}

const QRPage: React.FC = () => {
  const [data, setData] = useState<QRItem[]>([]);
  const [locations, setLocations] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const [createOpen, setCreateOpen] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState<number | null>(null);
  const [qrValue, setQrValue] = useState("");

  // ===============================
  // LOAD DATA
  // ===============================

  const fetchData = async () => {
    try {
      setLoading(true);

      const [qrRes, locRes] = await Promise.all([
        fetch(`${API}/api/qr-codes`),
        fetch(`${API}/api/locations`),
      ]);

      const qrData = await qrRes.json();
      const locationData = await locRes.json();

      setLocations(locationData);

      const formatted: QRItem[] = qrData.map((qr: any) => {
        const location = locationData.find(
          (l: any) => Number(l.locationId) === Number(qr.locationId),
        );

        return {
          id: qr.qrId.toString(),
          title: location?.name || "Unknown",
          description: location?.description || "",
          type: "Điểm tham quan",
          code: qr.qrValue,
          url: `http://localhost:5173/location/${qr.locationId}`,
          qrImage: `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${qr.qrValue}`,
          status: "active",
        };
      });

      setData(formatted);
    } catch (err) {
      console.error(err);
      message.error("Không tải được QR Code");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // ===============================
  // ACTIONS
  // ===============================

  const toggleStatus = (id: string) => {
    setData((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              status: item.status === "active" ? "inactive" : "active",
            }
          : item,
      ),
    );
  };

  const copyLink = (url: string) => {
    navigator.clipboard.writeText(url);
    message.success("Đã copy link");
  };

  const deleteQR = async (id: string) => {
    try {
      await fetch(`${API}/api/qr-codes/${id}`, { method: "DELETE" });

      message.success("Đã xoá QR");
      fetchData();
    } catch {
      message.error("Xoá thất bại");
    }
  };

  const downloadQR = (url: string, code: string) => {
    const link = document.createElement("a");
    link.href = url;
    link.download = `qr-${code}.png`;
    link.click();
  };

  const createQR = async () => {
    if (!selectedLocation) return message.warning("Chọn địa điểm");
    if (!qrValue) return message.warning("Nhập QR value");

    try {
      const res = await fetch(`${API}/api/qr-codes`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          qrValue,
          locationId: selectedLocation,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        message.error(data.message || "Không tạo được QR");
        return;
      }

      message.success("Tạo QR thành công");

      setCreateOpen(false);
      setQrValue("");
      setSelectedLocation(null);

      fetchData();
    } catch {
      message.error("Lỗi server");
    }
  };

  // ===============================
  // STATS
  // ===============================

  const total = data.length;
  const active = data.filter((x) => x.status === "active").length;
  const inactive = data.filter((x) => x.status === "inactive").length;

  // ===============================
  // UI
  // ===============================

  return (
    <div style={{ padding: 24 }}>
      {/* HEADER */}

      <Row justify="space-between" align="middle">
        <div>
          <Title level={2}>Quản lý QR Code</Title>
          <Text type="secondary">Phố ẩm thực Vĩnh Khánh - Admin Panel</Text>
        </div>

        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => setCreateOpen(true)}
        >
          Tạo QR mới
        </Button>
      </Row>

      {/* STATS */}

      <Row gutter={16} style={{ marginTop: 20 }}>
        <Col span={8}>
          <Card>
            <Title level={3}>{total}</Title>
            <Text>Tổng QR Code</Text>
          </Card>
        </Col>

        <Col span={8}>
          <Card>
            <Title level={3}>{active}</Title>
            <Text>Đang hoạt động</Text>
          </Card>
        </Col>

        <Col span={8}>
          <Card>
            <Title level={3}>{inactive}</Title>
            <Text>Tạm dừng</Text>
          </Card>
        </Col>
      </Row>

      {/* LIST */}

      <Title level={4} style={{ marginTop: 30 }}>
        Danh sách QR Code
      </Title>

      {loading ? (
        <Spin size="large" />
      ) : (
        <Row gutter={[24, 24]}>
          {data.map((item) => (
            <Col xs={24} sm={12} lg={8} key={item.id}>
              <Card
                hoverable
                style={{
                  borderRadius: 16,
                  boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
                  transition: "all 0.25s",
                }}
                bodyStyle={{ padding: 20 }}
              >
                {/* QR IMAGE */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    marginBottom: 16,
                  }}
                >
                  <img
                    src={item.qrImage}
                    width={180}
                    style={{
                      borderRadius: 12,
                      background: "#fafafa",
                      padding: 10,
                    }}
                  />
                </div>

                {/* TITLE */}
                <Space
                  style={{
                    width: "100%",
                    justifyContent: "space-between",
                  }}
                >
                  <Title level={5} style={{ margin: 0 }}>
                    {item.title}
                  </Title>

                  {item.status === "active" ? (
                    <Tag color="green">Hoạt động</Tag>
                  ) : (
                    <Tag color="orange">Tạm dừng</Tag>
                  )}
                </Space>

                {/* DESCRIPTION */}
                <Text type="secondary" style={{ fontSize: 13 }}>
                  {item.description}
                </Text>

                {/* TAGS */}
                <div style={{ marginTop: 10 }}>
                  <Tag color="purple">{item.type}</Tag>
                  <Tag>{item.code}</Tag>
                </div>

                {/* URL */}
                <div
                  style={{
                    marginTop: 12,
                    padding: 10,
                    background: "#f7f7f7",
                    borderRadius: 8,
                    fontSize: 12,
                  }}
                >
                  <Text copyable>{item.url}</Text>
                </div>

                {/* ACTIONS */}
                <Row justify="space-between" style={{ marginTop: 16 }}>
                  <Button
                    shape="circle"
                    icon={<DownloadOutlined />}
                    onClick={() => downloadQR(item.qrImage, item.code)}
                  />

                  <Button
                    shape="circle"
                    icon={<CopyOutlined />}
                    onClick={() => copyLink(item.url)}
                  />

                  <Button
                    shape="circle"
                    icon={
                      item.status === "active" ? (
                        <PauseCircleOutlined />
                      ) : (
                        <CheckCircleOutlined />
                      )
                    }
                    onClick={() => toggleStatus(item.id)}
                  />

                  <Button shape="circle" icon={<EditOutlined />} />

                  <Button
                    danger
                    shape="circle"
                    icon={<DeleteOutlined />}
                    onClick={() => deleteQR(item.id)}
                  />
                </Row>
              </Card>
            </Col>
          ))}
        </Row>
      )}

      {/* CREATE MODAL */}

      <Modal
        title="Tạo QR Code"
        open={createOpen}
        onCancel={() => setCreateOpen(false)}
        footer={null}
        centered
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <Select
            placeholder="Chọn địa điểm"
            value={selectedLocation}
            onChange={(v) => setSelectedLocation(v)}
          >
            {locations.map((loc) => (
              <Select.Option key={loc.locationId} value={loc.locationId}>
                {loc.name}
              </Select.Option>
            ))}
          </Select>

          <Input
            placeholder="QR Value"
            value={qrValue}
            onChange={(e) => setQrValue(e.target.value)}
          />

          <Button type="primary" onClick={createQR}>
            Tạo QR
          </Button>
        </div>
      </Modal>
    </div>
  );
};

export default QRPage;
