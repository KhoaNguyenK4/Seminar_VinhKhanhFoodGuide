import {
  Row,
  Col,
  Card,
  Input,
  Button,
  Upload,
  List,
  message
} from "antd";
import axios from "axios";
import { UploadOutlined } from "@ant-design/icons";
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import type { UploadProps } from "antd";

import tourApi from "../../lib/api/tourApi";
import locationApi from "../../lib/api/locationApi";

/* ================= TYPES ================= */

interface Location {
  locationId: number;
  name: string;
  image?: string;
}

interface Tour {
  id: number;
  name: string;
  description: string;
  duration: string;
  image?: string;
  locations?: Location[];
}

interface UploadRequest {
  file: File;
}

/* ================= COMPONENT ================= */

function TourEditPage() {

  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [tour, setTour] = useState<Tour | null>(null);
  const [locations, setLocations] = useState<Location[]>([]);
  const [selectedLocations, setSelectedLocations] = useState<Location[]>([]);

  const [loading, setLoading] = useState<boolean>(false);

  /* ============== LOAD TOUR ============== */

  const fetchTour = async () => {

    try {

      const res = await tourApi.getOne(id);

      setTour(res.data);

      setSelectedLocations(res.data.locations || []);

    } catch {

      message.error("Không tải được tour");

    }

  };

  /* ============== LOAD LOCATIONS ============== */

  const fetchLocations = async () => {

    try {

      const res = await locationApi.getAll();

      setLocations(res.data);

    } catch {

      message.error("Không tải được địa điểm");

    }

  };

  useEffect(() => {

    fetchTour();
    fetchLocations();

  }, [id]);

  /* ============== ADD LOCATION ============== */

  const addLocation = (location: Location) => {

    const exist = selectedLocations.find(
      l => l.locationId === location.locationId
    );

    if (exist) {
      message.warning("Đã có địa điểm này");
      return;
    }

    setSelectedLocations([...selectedLocations, location]);

  };

  /* ============== REMOVE LOCATION ============== */

  const removeLocation = (locationId: number) => {

    setSelectedLocations(
      selectedLocations.filter(l => l.locationId !== locationId)
    );

  };

  /* ============== SAVE TOUR ============== */

  const handleSave = async () => {

    if (!tour) return;

    try {

      setLoading(true);

      const payload = {

        name: tour.name,
        description: tour.description,
        duration: tour.duration,

        locationIds: selectedLocations.map(
          l => l.locationId
        )

      };

      await tourApi.update(id, payload);

      message.success("Cập nhật tour thành công");

      navigate("/tours");

    } catch {

      message.error("Lỗi cập nhật tour");

    }

    setLoading(false);

  };

  /* ============== UPLOAD IMAGE ============== */

  const handleUpload: UploadProps["customRequest"] = async (options) => {

  const { file, onSuccess, onError } = options;

  const formData = new FormData();
  formData.append("file", file as File);

  try {

    const res = await axios.post(
      "http://localhost:8080/api/upload",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      }
    );

    if (!tour) return;

    setTour({
      ...tour,
      image: res.data
    });

    onSuccess?.(res.data as any);

  } catch (error) {

    onError?.(error as Error);

  }

};
  if (!tour) return null;

  return (

    <Row gutter={20}>

      {/* LEFT PANEL */}

      <Col span={6}>

        <Card title="Danh sách địa điểm">

          <Input.Search
            placeholder="Tìm kiếm..."
            style={{ marginBottom: 10 }}
          />

          <List
            itemLayout="horizontal"
            dataSource={locations}
            renderItem={(item) => (

              <List.Item
                onClick={() => addLocation(item)}
                style={{ cursor: "pointer" }}
              >

                <List.Item.Meta
                  avatar={
                    <img
                      src={item.image || "https://placehold.co/100"}
                      style={{
                        width: 40,
                        borderRadius: 6
                      }}
                    />
                  }
                  title={item.name}
                />

              </List.Item>

            )}
          />

        </Card>

      </Col>

      {/* MAIN */}

      <Col span={18}>

        <Card
          title="Chỉnh sửa Tour"
          extra={

            <>
              <Button
                onClick={() => navigate("/tours")}
                style={{ marginRight: 10 }}
              >
                Hủy
              </Button>

              <Button
                type="primary"
                loading={loading}
                onClick={handleSave}
              >
                Cập nhật
              </Button>
            </>

          }
        >

          {/* IMAGE */}

          <div style={{ marginBottom: 20 }}>

            <img
              src={tour.image || "https://placehold.co/600x400"}
              style={{
                width: 300,
                borderRadius: 8
              }}
            />

            <br />

            <Upload
              customRequest={handleUpload}
              showUploadList={false}
            >
              <Button
                icon={<UploadOutlined />}
                style={{ marginTop: 10 }}
              >
                Upload ảnh
              </Button>
            </Upload>

          </div>

          {/* NAME */}

          <div style={{ marginBottom: 15 }}>

            <label>Tên tour</label>

            <Input
              value={tour.name}
              onChange={(e) =>
                setTour({
                  ...tour,
                  name: e.target.value
                })
              }
            />

          </div>

          {/* DESCRIPTION */}

          <div style={{ marginBottom: 15 }}>

            <label>Mô tả</label>

            <Input.TextArea
              rows={4}
              value={tour.description}
              onChange={(e) =>
                setTour({
                  ...tour,
                  description: e.target.value
                })
              }
            />

          </div>

          {/* DURATION */}

          <div style={{ marginBottom: 20 }}>

            <label>Thời lượng</label>

            <Input
              value={tour.duration}
              onChange={(e) =>
                setTour({
                  ...tour,
                  duration: e.target.value
                })
              }
            />

          </div>

          {/* SELECTED LOCATIONS */}

          <Card title="Các điểm tham quan đã chọn">

            <List
              dataSource={selectedLocations}
              renderItem={(item) => (

                <List.Item
                  actions={[
                    <Button
                      danger
                      size="small"
                      onClick={() =>
                        removeLocation(item.locationId)
                      }
                    >
                      Xóa
                    </Button>
                  ]}
                >

                  <List.Item.Meta
                    avatar={
                      <img
                        src={item.image || "https://placehold.co/100"}
                        style={{
                          width: 40,
                          borderRadius: 6
                        }}
                      />
                    }
                    title={item.name}
                  />

                </List.Item>

              )}
            />

          </Card>

        </Card>

      </Col>

    </Row>

  );

}

export default TourEditPage;