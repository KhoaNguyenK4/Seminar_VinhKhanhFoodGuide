import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Info, MapPin, Clock, Heart } from "lucide-react";
import { motion } from "framer-motion";

export default function About() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-white flex flex-col"
    >
      <Header />

      {/* Hero Section */}
      <section className="relative py-16 md:py-24 overflow-hidden bg-gradient-to-br from-orange-50 to-red-50">
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Về Phố Ẩm Thực Vĩnh Khánh
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Khám phá hương vị đích thực của Sài Gòn tại một trong những khu phố ẩm thực sầm uất và lâu đời nhất. Nơi hội tụ tinh hoa ẩm thực đường phố và văn hóa bản địa độc đáo.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&h=600&fit=crop"
                alt="Phố ẩm thực Vĩnh Khánh"
                className="rounded-xl shadow-lg w-full h-auto object-cover"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-gray-900">
                Lịch Sử & Không Gian
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Nằm ẩn mình trong nhịp sống hối hả của thành phố, Phố Ẩm Thực Vĩnh Khánh đã từ lâu trở thành điểm hẹn quen thuộc của những người yêu ẩm thực. Bắt đầu từ những chiếc xe đẩy đơn sơ, khu phố nay đã phát triển thành một quần thể ẩm thực đa dạng, phong phú.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <motion.div whileHover={{ scale: 1.05 }} className="bg-orange-50 p-4 rounded-lg hover:bg-orange-100 transition-colors">
                  <Heart className="w-8 h-8 text-orange-500 mb-2" />
                  <h3 className="font-semibold text-gray-900">Văn hóa</h3>
                  <p className="text-sm text-gray-600">Lưu giữ hương vị truyền thống</p>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} className="bg-orange-50 p-4 rounded-lg hover:bg-orange-100 transition-colors">
                  <Info className="w-8 h-8 text-orange-500 mb-2" />
                  <h3 className="font-semibold text-gray-900">Đa dạng</h3>
                  <p className="text-sm text-gray-600">Hàng trăm món ăn hấp dẫn</p>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Thông Tin Nổi Bật
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div whileHover={{ y: -5, scale: 1.02 }} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-all flex gap-4">
              <Clock className="w-10 h-10 text-orange-500 shrink-0" />
              <div>
                <h3 className="font-semibold text-xl text-gray-900 mb-2">Giờ Hoạt Động</h3>
                <p className="text-gray-600">Khu phố nhộn nhịp nhất từ 16:00 đến 23:00 hàng ngày. Đặc biệt sôi động vào các buổi tối cuối tuần.</p>
              </div>
            </motion.div>
            <motion.div whileHover={{ y: -5, scale: 1.02 }} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-all flex gap-4">
              <MapPin className="w-10 h-10 text-orange-500 shrink-0" />
              <div>
                <h3 className="font-semibold text-xl text-gray-900 mb-2">Vị Trí & Di Chuyển</h3>
                <p className="text-gray-600">Đường Vĩnh Khánh, Quận 4, TP.HCM. Có nhiều bãi đỗ xe an toàn dọc theo tuyến đường.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </motion.div>
  );
}
