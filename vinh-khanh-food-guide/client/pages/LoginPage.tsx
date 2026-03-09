/**
 * Login Page - Trang đăng nhập
 */

import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Loader2, LogIn, Eye, EyeOff } from 'lucide-react';

export default function LoginPage() {
  const navigate = useNavigate();
  const { login, isLoading } = useAuth();
  
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!username.trim() || !password.trim()) {
      setError('Vui lòng nhập đầy đủ thông tin');
      return;
    }

    const success = await login(username, password);
    
    if (success) {
      // Phân luồng theo role: Admin → /admin, Guest/User → /
      const savedUser = localStorage.getItem('user');
      if (savedUser) {
        const userData = JSON.parse(savedUser);
        if (userData.role === 'ADMIN' || userData.role === 'ROLE_ADMIN') {
          navigate('/admin');
        } else {
          navigate('/'); // Guest → về trang chủ
        }
      } else {
        navigate('/');
      }
    } else {
      setError('Tên đăng nhập hoặc mật khẩu không đúng');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 via-white to-red-50 p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-block">
            <span className="text-5xl">🍜</span>
            <h1 className="text-2xl font-bold text-gray-900 mt-2">
              Vĩnh Khánh Food Guide
            </h1>
          </Link>
        </div>

        {/* Login Card */}
        <Card className="border-orange-100 shadow-lg">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl text-center">Đăng Nhập</CardTitle>
            <CardDescription className="text-center">
              Nhập thông tin để truy cập hệ thống quản trị
            </CardDescription>
          </CardHeader>
          
          <form onSubmit={handleSubmit}>
            <CardContent className="space-y-4">
              {/* Error Alert */}
              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              {/* Username Field */}
              <div className="space-y-2">
                <Label htmlFor="username">Tên đăng nhập</Label>
                <Input
                  id="username"
                  type="text"
                  placeholder="Nhập tên đăng nhập"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  disabled={isLoading}
                  className="focus:ring-orange-500 focus:border-orange-500"
                />
              </div>

              {/* Password Field */}
              <div className="space-y-2">
                <Label htmlFor="password">Mật khẩu</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Nhập mật khẩu"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={isLoading}
                    className="pr-10 focus:ring-orange-500 focus:border-orange-500"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>
            </CardContent>

            <CardFooter className="flex flex-col space-y-4">
              {/* Login Button */}
              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Đang đăng nhập...
                  </>
                ) : (
                  <>
                    <LogIn className="mr-2 h-4 w-4" />
                    Đăng Nhập
                  </>
                )}
              </Button>

              {/* Back to Home */}
              <Link
                to="/"
                className="text-sm text-gray-600 hover:text-orange-600 transition"
              >
                ← Quay lại trang chủ
              </Link>
            </CardFooter>
          </form>
        </Card>

        {/* Demo Account Info */}
        <div className="mt-6 p-4 bg-orange-50 rounded-lg border border-orange-100 space-y-3">
          <p className="text-sm font-semibold text-gray-700 text-center">Tài khoản có sẵn:</p>
          
          {/* Admin account */}
          <div className="flex items-center justify-between bg-white rounded-lg px-3 py-2 text-sm">
            <span className="inline-flex items-center gap-1 text-red-600 font-medium">
              🔑 Admin
            </span>
            <span className="text-gray-500">
              <code className="bg-gray-100 px-1 rounded">admin</code>
              {" / "}
              <code className="bg-gray-100 px-1 rounded">123456</code>
            </span>
          </div>

          {/* Guest account */}
          <div className="flex items-center justify-between bg-white rounded-lg px-3 py-2 text-sm">
            <span className="inline-flex items-center gap-1 text-blue-600 font-medium">
              👤 Guest
            </span>
            <span className="text-gray-500">
              <code className="bg-gray-100 px-1 rounded">guest</code>
              {" / "}
              <code className="bg-gray-100 px-1 rounded">123456</code>
            </span>
          </div>

          <p className="text-xs text-gray-400 text-center">
            ⚠️ Admin có quyền truy cập trang quản trị
          </p>
        </div>
      </div>
    </div>
  );
}
