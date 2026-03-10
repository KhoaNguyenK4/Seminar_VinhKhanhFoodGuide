import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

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

// Auth Provider & Protected Route
import { AuthProvider } from "./contexts/AuthContext";
import { ProtectedRoute } from "./components/ProtectedRoute";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>  {/* Bọc toàn app để chia sẻ auth state */}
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

            {/* ===== AUTH ROUTES ===== */}
            <Route path="/login" element={<LoginPage />} />

            {/* ===== ADMIN ROUTES - Chỉ Admin mới vào được ===== */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute>  {/* Chưa login → redirect /login */}
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/contacts"
              element={
                <ProtectedRoute>
                  <AdminContacts />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/qr-codes"
              element={
                <ProtectedRoute>
                  <AdminQRCodes />
                </ProtectedRoute>
              }
            />

            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
