import React, { useEffect, useState } from "react";
import {
  Row,
  Col,
  Card,
  Button,
  Tag,
  Modal,
  Form,
  Input,
  Space,
  message,
} from "antd";

import {
  PlusOutlined,
  EnvironmentOutlined,
  DeleteOutlined,
  EditOutlined,
  SearchOutlined,
} from "@ant-design/icons";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMapEvents,
} from "react-leaflet";

import L from "leaflet";
import "leaflet/dist/leaflet.css";
import axios from "axios";
import { Clock, MapPin, Music, QrCode, Utensils } from "lucide-react";

interface Location {
  locationId: number;
  name: string;
  description: string;
  latitude: number;
  longitude: number;
  imageUrl: string;
  foods?: any[];
  audioGuides?: any[];
}

const markerIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

const LocationPage: React.FC = () => {
  const [locations, setLocations] = useState<Location[]>([]);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Location | null>(null);
  const [search, setSearch] = useState("");
  const [form] = Form.useForm();

  useEffect(() => {
    fetchLocations();
  }, []);

  const fetchLocations = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/locations");
      setLocations(res.data);
    } catch {
      message.error("Không load được locations");
    }
  };

  const handleSave = async () => {
    try {
      const values = await form.validateFields();

      if (editing) {
        await axios.put(
          `http://localhost:8080/api/locations/${editing.locationId}`,
          values,
        );
        message.success("Cập nhật location thành công");
      } else {
        await axios.post("http://localhost:8080/api/locations", values);
        message.success("Thêm location thành công");
      }

      fetchLocations();
      setOpen(false);
      setEditing(null);
      form.resetFields();
    } catch {
      message.error("Lưu location thất bại");
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await axios.delete(`http://localhost:8080/api/locations/${id}`);
      message.success("Đã xoá location");
      fetchLocations();
    } catch {
      message.error("Xoá thất bại");
    }
  };

  const handleEdit = (loc: Location) => {
    setEditing(loc);
    setOpen(true);

    form.setFieldsValue({
      name: loc.name,
      description: loc.description,
      latitude: loc.latitude,
      longitude: loc.longitude,
      imageUrl: loc.imageUrl,
    });
  };

  const filtered = locations.filter((l) =>
    l.name.toLowerCase().includes(search.toLowerCase()),
  );

  const MapClick = () => {
    useMapEvents({
      click(e) {
        form.setFieldsValue({
          latitude: e.latlng.lat,
          longitude: e.latlng.lng,
        });
      },
    });
    return null;
  };

  return (
    <div style={{ padding: 30 }}>
      <Row justify="space-between" align="middle" style={{ marginBottom: 24 }}>
        <Col>
          <Space direction="vertical" size={0}>
            <h1 style={{ margin: 0 }}>📍 Location Manager</h1>
            <span style={{ color: "#666" }}>
              Quản lý địa điểm du lịch / ẩm thực
            </span>
          </Space>
        </Col>

        <Button
          type="primary"
          icon={<PlusOutlined />}
          size="large"
          onClick={() => {
            setEditing(null);
            form.resetFields();
            setOpen(true);
          }}
        >
          Thêm location
        </Button>
      </Row>

      <Row gutter={24} style={{ marginBottom: 30 }}>
        <Col span={6}>
          <Card style={{ borderRadius: 16 }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <p style={{ color: "#6b7280", fontSize: 14 }}>Locations</p>
                <h2 style={{ margin: 0, fontSize: 28 }}>{locations.length}</h2>
                <p style={{ fontSize: 13, color: "#9ca3af" }}>Tổng địa điểm</p>
              </div>

              <div
                style={{
                  background: "#3b82f6",
                  padding: 14,
                  borderRadius: 12,
                  color: "#fff",
                }}
              >
                <MapPin size={22} />
              </div>
            </div>
          </Card>
        </Col>

        <Col span={6}>
          <Card style={{ borderRadius: 16 }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <p style={{ color: "#6b7280", fontSize: 14 }}>Foods</p>
                <h2 style={{ margin: 0, fontSize: 28 }}>
                  {locations.reduce((a, b) => a + (b.foods?.length || 0), 0)}
                </h2>
                <p style={{ fontSize: 13, color: "#9ca3af" }}>
                  Món ăn địa phương
                </p>
              </div>

              <div
                style={{
                  background: "#22c55e",
                  padding: 14,
                  borderRadius: 12,
                  color: "#fff",
                }}
              >
                <Utensils size={22} />
              </div>
            </div>
          </Card>
        </Col>

        <Col span={6}>
          <Card style={{ borderRadius: 16 }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <p style={{ color: "#6b7280", fontSize: 14 }}>Audio Guides</p>
                <h2 style={{ margin: 0, fontSize: 28 }}>
                  {locations.reduce(
                    (a, b) => a + (b.audioGuides?.length || 0),
                    0,
                  )}
                </h2>
                <p style={{ fontSize: 13, color: "#9ca3af" }}>
                  Thuyết minh audio
                </p>
              </div>

              <div
                style={{
                  background: "#a855f7",
                  padding: 14,
                  borderRadius: 12,
                  color: "#fff",
                }}
              >
                <Music size={22} />
              </div>
            </div>
          </Card>
        </Col>

        <Col span={6}>
          <Card style={{ borderRadius: 16 }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <p style={{ color: "#6b7280", fontSize: 14 }}>QR Codes</p>
                <h2 style={{ margin: 0, fontSize: 28 }}>{locations.length}</h2>
                <p style={{ fontSize: 13, color: "#9ca3af" }}>QR location</p>
              </div>

              <div
                style={{
                  background: "#f97316",
                  padding: 14,
                  borderRadius: 12,
                  color: "#fff",
                }}
              >
                <QrCode size={22} />
              </div>
            </div>
          </Card>
        </Col>
      </Row>

      {/* MAP */}
      <Card style={{ borderRadius: 12 }}>
        <MapContainer
          center={[10.757, 106.703]}
          zoom={13}
          style={{ height: 500 }}
        >
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

          {locations.map((poi) => (
            <Marker
              key={poi.locationId}
              position={[poi.latitude, poi.longitude]}
              icon={markerIcon}
            >
              <Popup>
                <b>{poi.name}</b>
                <br />
                {poi.description}
              </Popup>
            </Marker>
          ))}

          <MapClick />
        </MapContainer>
      </Card>

      {/* SEARCH */}
      <Input
        placeholder="Tìm location..."
        prefix={<SearchOutlined />}
        style={{ marginTop: 20, width: 300 }}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* LIST */}
      <Row gutter={[24, 24]} style={{ marginTop: 30 }}>
        {filtered.map((poi) => (
          <Col span={6} key={poi.locationId}>
            <Card
              hoverable
              style={{
                borderRadius: 18,
                overflow: "hidden",
                transition: "all 0.25s",
              }}
              bodyStyle={{ padding: 22 }}
            >
              <div style={{ textAlign: "center" }}>
                {/* ICON */}
                <div
                  style={{
                    width: 60,
                    height: 60,
                    margin: "0 auto 14px",
                    borderRadius: 14,
                    background: "linear-gradient(135deg,#3b82f6,#6366f1)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "white",
                    fontSize: 24,
                    boxShadow: "0 8px 18px rgba(0,0,0,0.15)",
                  }}
                >
                  📍
                </div>

                {/* TITLE */}
                <h3 style={{ marginBottom: 6 }}>{poi.name}</h3>

                {/* DESCRIPTION */}
                <p
                  style={{
                    color: "#777",
                    fontSize: 13,
                    minHeight: 36,
                  }}
                >
                  {poi.description}
                </p>

                {/* STATS */}
                <Space style={{ marginTop: 12 }}>
                  <Tag color="green">🍜 {poi.foods?.length || 0} foods</Tag>

                  <Tag color="purple">
                    🎧 {poi.audioGuides?.length || 0} audio
                  </Tag>
                </Space>
              </div>

              {/* ACTION */}
              <Space
                style={{
                  marginTop: 18,
                  width: "100%",
                  justifyContent: "center",
                }}
              >
                <Button
                  icon={<EditOutlined />}
                  onClick={() => handleEdit(poi)}
                />

                <Button
                  danger
                  icon={<DeleteOutlined />}
                  onClick={() => handleDelete(poi.locationId)}
                />
              </Space>
            </Card>
          </Col>
        ))}
      </Row>

      {/* MODAL */}
      <Modal
        title={editing ? "Chỉnh sửa location" : "Thêm location"}
        open={open}
        onCancel={() => {
          setOpen(false);
          setEditing(null);
        }}
        onOk={handleSave}
      >
        <Form layout="vertical" form={form}>
          <Form.Item
            name="name"
            label="Tên location"
            rules={[{ required: true }]}
          >
            <Input />
          </Form.Item>

          <Form.Item name="description" label="Mô tả">
            <Input.TextArea />
          </Form.Item>

          <Form.Item name="imageUrl" label="Image URL">
            <Input />
          </Form.Item>

          <Row gutter={10}>
            <Col span={12}>
              <Form.Item name="latitude" label="Latitude">
                <Input />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item name="longitude" label="Longitude">
                <Input />
              </Form.Item>
            </Col>
          </Row>

          <p style={{ color: "#888" }}>👉 Click trên map để lấy toạ độ</p>
        </Form>
      </Modal>
    </div>
  );
};

export default LocationPage;
