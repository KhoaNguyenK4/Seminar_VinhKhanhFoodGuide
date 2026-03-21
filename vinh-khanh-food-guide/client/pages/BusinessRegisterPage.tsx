import { useState } from "react";

export default function BusinessRegisterPage() {
  const [form, setForm] = useState({
    name: "",
    description: "",
    latitude: "",
    longitude: "",
    imageUrl: "",

    foodName: "",
    foodNameVi: "",
    foodNameEn: "",
    foodDescription: "",
    foodDescriptionVi: "",
    foodDescriptionEn: "",
    price: "",
    foodImageUrl: "",
    audioUrl: "",
    audioLanguage: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e: any) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    if (!form.name || !form.foodName || !form.price) {
      alert("❌ Vui lòng nhập đủ thông tin bắt buộc");
      return;
    }

    setLoading(true);

    try {
      const token = localStorage.getItem("token");

      const res = await fetch("http://localhost:8080/api/business/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: form.name,
          description: form.description,
          latitude: Number(form.latitude),
          longitude: Number(form.longitude),
          imageUrl: form.imageUrl,

          foodName: form.foodName,
          foodNameVi: form.foodNameVi,
          foodNameEn: form.foodNameEn,
          foodDescription: form.foodDescription,
          foodDescriptionVi: form.foodDescriptionVi,
          foodDescriptionEn: form.foodDescriptionEn,
          price: Number(form.price),
          foodImageUrl: form.foodImageUrl,
          audio_url: form.audioUrl,
          audio_language: form.audioLanguage,
        }),
      });

      if (!res.ok) throw new Error(await res.text());

      alert("🎉 Đăng ký thành công!");
    } catch (err: any) {
      alert("❌ Lỗi: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  const inputStyle =
    "w-full px-3 py-2 bg-background border border-input rounded-md text-sm " +
    "focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition";

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="w-full max-w-3xl bg-card border border-border rounded-2xl shadow-sm p-8 space-y-8">
        {/* HEADER */}
        <div>
          <h2 className="text-3xl font-bold text-foreground">
            🍜 Đăng ký quán ăn
          </h2>
          <p className="text-muted-foreground text-sm mt-1">
            Nhập thông tin quán và món ăn
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* LOCATION */}
          <div className="space-y-5">
            <h3 className="text-lg font-semibold text-foreground">
              🏪 Thông tin quán
            </h3>

            <div className="space-y-2">
              <label className="text-sm font-medium">Tên quán</label>
              <input
                name="name"
                required
                onChange={handleChange}
                className={inputStyle}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Mô tả</label>
              <textarea
                name="description"
                onChange={handleChange}
                className={inputStyle}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Latitude</label>
                <input
                  name="latitude"
                  type="number"
                  onChange={handleChange}
                  className={inputStyle}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Longitude</label>
                <input
                  name="longitude"
                  type="number"
                  onChange={handleChange}
                  className={inputStyle}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Ảnh quán</label>
              <input
                name="imageUrl"
                onChange={handleChange}
                className={inputStyle}
              />
            </div>
          </div>

          {/* DIVIDER */}
          <div className="border-t border-border" />

          {/* FOOD */}
          <div className="space-y-5">
            <h3 className="text-lg font-semibold text-foreground">🍽️ Món ăn</h3>

            <div className="space-y-2">
              <label className="text-sm font-medium">Tên món</label>
              <input
                name="foodName"
                required
                onChange={handleChange}
                className={inputStyle}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <input
                name="foodNameVi"
                placeholder="Tên VI"
                onChange={handleChange}
                className={inputStyle}
              />
              <input
                name="foodNameEn"
                placeholder="Tên EN"
                onChange={handleChange}
                className={inputStyle}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Mô tả</label>
              <textarea
                name="foodDescription"
                onChange={handleChange}
                className={inputStyle}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <textarea
                name="foodDescriptionVi"
                placeholder="Mô tả VI"
                onChange={handleChange}
                className={inputStyle}
              />
              <textarea
                name="foodDescriptionEn"
                placeholder="Mô tả EN"
                onChange={handleChange}
                className={inputStyle}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Giá</label>
              <input
                name="price"
                type="number"
                required
                onChange={handleChange}
                className={inputStyle}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Ảnh món</label>
              <input
                name="foodImageUrl"
                onChange={handleChange}
                className={inputStyle}
              />
            </div>
          </div>
          {/* AUDIO */}
          <div className="space-y-5">
            <h3 className="text-lg font-semibold text-foreground">
              🔊 Audio món ăn
            </h3>

            <div className="space-y-2">
              <label className="text-sm font-medium">Audio URL</label>
              <input
                name="audioUrl"
                onChange={handleChange}
                placeholder="Nhập link audio"
                className={inputStyle}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Ngôn ngữ</label>
              <input
                name="audioLanguage"
                onChange={handleChange}
                placeholder="Ví dụ: vi / en"
                className={inputStyle}
              />
            </div>
          </div>

          {/* BUTTON */}
          <div className="pt-4">
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-semibold 
              hover:opacity-90 transition disabled:opacity-50 shadow-sm"
            >
              {loading ? "Đang gửi..." : "🚀 Đăng ký quán"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
