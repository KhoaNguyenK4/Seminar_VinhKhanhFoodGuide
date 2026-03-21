import { useEffect, useState } from "react";
import { Table, Button, Tag, Image, message, Popconfirm } from "antd";

export default function AdminPOIApproval() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const token = localStorage.getItem("token");

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:8080/api/business/pending", {
        headers: {
          Authorization: "Bearer " + token,
        },
      });

      const result = await res.json();
      setData(result);
    } catch {
      message.error("Lỗi load dữ liệu");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const approve = async (id: number) => {
    try {
      const res = await fetch(
        `http://localhost:8080/api/business/approve/${id}`,
        {
          method: "POST",
          headers: {
            Authorization: "Bearer " + token,
          },
        },
      );

      if (!res.ok) {
        const text = await res.text(); // 🔥 lấy message từ backend
        console.log("ERROR:", text);
        throw new Error(text);
      }

      message.success("Duyệt thành công");
      fetchData();
    } catch (err) {
      message.error("Lỗi duyệt");
    }
  };

  const reject = async (id: number) => {
    try {
      await fetch(`http://localhost:8080/api/business/reject/${id}`, {
        method: "POST",
        headers: {
          Authorization: "Bearer " + token,
        },
      });

      message.warning("Đã từ chối");
      fetchData();
    } catch {
      message.error("Lỗi từ chối");
    }
  };

  const columns = [
    {
      title: "Ảnh",
      dataIndex: "imageUrl",
      render: (url: string) => (
        <Image src={url} width={80} className="rounded-lg object-cover" />
      ),
    },
    {
      title: "Tên quán",
      dataIndex: "name",
    },
    {
      title: "Món ăn",
      dataIndex: "foodName",
    },
    {
      title: "Giá",
      dataIndex: "price",
      render: (p: number) => (
        <span className="font-medium text-primary">{p}đ</span>
      ),
    },
    {
      title: "Địa chỉ",
      dataIndex: "address",
    },
    {
      title: "Trạng thái",
      dataIndex: "status",
      render: (s: string) => {
        if (s === "PENDING") return <Tag color="orange">Chờ duyệt</Tag>;
        if (s === "APPROVED") return <Tag color="green">Đã duyệt</Tag>;
        return <Tag color="red">Từ chối</Tag>;
      },
    },
    {
      title: "Hành động",
      render: (_: any, record: any) => (
        <div className="flex gap-2">
          <Popconfirm
            title="Duyệt quán này?"
            onConfirm={() => approve(record.id)}
          >
            <Button type="primary">Duyệt</Button>
          </Popconfirm>

          <Popconfirm title="Từ chối quán?" onConfirm={() => reject(record.id)}>
            <Button danger>Từ chối</Button>
          </Popconfirm>
        </div>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h2 className="text-3xl font-bold text-foreground">
            🛠️ Duyệt quán ăn
          </h2>
          <p className="text-muted-foreground text-sm">
            Quản lý và duyệt các quán do người dùng đăng ký
          </p>
        </div>

        {/* Card */}
        <div className="bg-card border border-border rounded-2xl shadow-sm p-4">
          <Table
            rowKey="id"
            dataSource={data}
            columns={columns}
            loading={loading}
            bordered={false}
            pagination={{ pageSize: 5 }}
          />
        </div>
      </div>
    </div>
  );
}
