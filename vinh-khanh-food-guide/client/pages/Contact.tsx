import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";

export default function Contact() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Cảm ơn bạn đã gửi liên hệ! Chúng tôi sẽ phản hồi sớm nhất có thể.");
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-white flex flex-col"
    >
      <Header />

      {/* Hero Section */}
      <section className="relative py-16 md:py-24 bg-gradient-to-br from-orange-50 to-red-50 text-center">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Liên Hệ Chúng Tôi
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Gửi thắc mắc, phản hồi hoặc đăng ký gian hàng của bạn. Chúng tôi luôn sẵn sàng lắng nghe.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Thông Tin Liên Lạc</h2>
              
              <motion.div whileHover={{ x: 5 }} className="flex items-start gap-4 p-2 rounded-lg hover:bg-orange-50 transition-colors">
                <div className="bg-orange-100 p-3 rounded-full">
                  <MapPin className="text-orange-500 w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-xl text-gray-900">Ban Quản Lý</h3>
                  <p className="text-gray-600">Phố ẩm thực Vĩnh Khánh, Quận 4, TP.HCM</p>
                </div>
              </motion.div>

              <motion.div whileHover={{ x: 5 }} className="flex items-start gap-4 p-2 rounded-lg hover:bg-orange-50 transition-colors">
                <div className="bg-orange-100 p-3 rounded-full">
                  <Phone className="text-orange-500 w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-xl text-gray-900">Hotline</h3>
                  <p className="text-gray-600">0123 456 789 (Hỗ trợ 24/7)</p>
                </div>
              </motion.div>

              <motion.div whileHover={{ x: 5 }} className="flex items-start gap-4 p-2 rounded-lg hover:bg-orange-50 transition-colors">
                <div className="bg-orange-100 p-3 rounded-full">
                  <Mail className="text-orange-500 w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-xl text-gray-900">Email</h3>
                  <p className="text-gray-600">contact@vinhkhanhfoodst.com</p>
                </div>
              </motion.div>
            </div>

            {/* Contact Form */}
            <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Gửi Lời Nhắn</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Họ và Tên
                  </label>
                  <Input type="text" placeholder="Nhập tên của bạn" required className="w-full" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <Input type="email" placeholder="Nhập địa chỉ email" required className="w-full" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nội Dung
                  </label>
                  <Textarea 
                    placeholder="Nhập nội dung tin nhắn..." 
                    className="w-full min-h-[120px]" 
                    required 
                  />
                </div>
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button 
                    type="submit" 
                    className="w-full bg-orange-500 hover:bg-orange-600 text-white shadow-md block"
                  >
                    <Send className="w-4 h-4 mr-2 inline-block" />
                    Gửi Thông Điệp
                  </Button>
                </motion.div>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </motion.div>
  );
}
