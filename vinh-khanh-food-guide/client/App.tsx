import "./global.css";
import "antd/dist/reset.css";
import "leaflet/dist/leaflet.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "antd/dist/reset.css";

// Pages - Public
import Index from "./pages/Index";
import { LocationDetail } from "./pages/LocationDetail";
import QRScannerPage from "./pages/QRScannerPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import NotFound from "./pages/NotFound";

// Pages - Auth
import LoginPage from "./pages/LoginPage";

// Pages - Admin
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminContacts from "./pages/admin/AdminContacts";
import AdminQRCodes from "./pages/admin/AdminQRCodes";
import AudioPage from "./pages/admin/AudioPage";
import LocationPage from "./pages/admin/LocationPage";
import QrPage from "./pages/admin/QRPage";
import ToursPage from "./pages/admin/ToursPage";
import TourEditPage from "./pages/admin/TourEditPage";
import AdminLayout from "./layouts/AdminLayout";
import QRLogsPage from "./pages/admin/QRCodeLogPage";
// Auth Provider & Protected Route
import { AuthProvider } from "./contexts/AuthContext";
import { ProtectedRoute } from "./components/ProtectedRoute";
import RegisterPage from "./pages/RegisterPage";
import BusinessRegisterPage from "./pages/BusinessRegisterPage";
import AdminPOIApproval from "./pages/admin/AdminPOIApproval";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      {" "}
      {/* Bọc toàn app để chia sẻ auth state */}
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            {/* ===== PUBLIC ROUTES - Ai cũng vào được ===== */}
            <Route path="/" element={<Index />} />
            <Route path="/location/:id" element={<LocationDetail />} />
            <Route path="/qr-scanner" element={<QRScannerPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* ===== AUTH ROUTES ===== */}
            <Route path="/login" element={<LoginPage />} />
            <Route
              path="/business/register"
              element={
                <ProtectedRoute requiredRole="USER">
                  <BusinessRegisterPage />
                </ProtectedRoute>
              }
            />
            {/* ===== ADMIN ROUTES - Chỉ Admin mới vào được ===== */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute requiredRole="ADMIN">
                  <AdminLayout />
                </ProtectedRoute>
              }
            >
              {/* Dashboard */}
              <Route index element={<AdminDashboard />} />

              {/* Contacts */}
              <Route path="contacts" element={<AdminContacts />} />

              {/* QR Codes */}
              <Route path="qr-codes" element={<AdminQRCodes />} />

              {/* Audio */}
              <Route path="audios" element={<AudioPage />} />

              {/* Locations */}
              <Route path="locations" element={<LocationPage />} />

              {/* QR */}
              <Route path="qr" element={<QrPage />} />

              {/* QR Log */}
              <Route path="qr-log" element={<QRLogsPage />} />

              {/* Tours */}
              <Route path="tours" element={<ToursPage />} />
              <Route path="poi-approval" element={<AdminPOIApproval />} />
            </Route>

            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
