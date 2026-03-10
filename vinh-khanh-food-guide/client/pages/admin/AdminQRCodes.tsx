/**
 * AdminQRCodes.tsx - Trang Admin quản lý QR Code
 */

import { useState, useRef } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { QRCodeCanvas } from 'qrcode.react';
import { qrCodeApi, locationApi } from '@shared/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ArrowLeft, QrCode, Plus, Download, Trash2, Loader2 } from 'lucide-react';

export default function AdminQRCodes() {
  const queryClient = useQueryClient();

  // State form tạo QR mới
  const [selectedLocationId, setSelectedLocationId] = useState('');
  const [qrValue, setQrValue] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Lấy danh sách QR từ DB
  const { data: qrCodes = [], isLoading: loadingQR } = useQuery({
    queryKey: ['admin-qr-codes'],
    queryFn: () => qrCodeApi.getAll(),
  });

  // Lấy danh sách địa điểm để chọn khi tạo QR
  const { data: locations = [] } = useQuery({
    queryKey: ['locations'],
    queryFn: () => locationApi.getAll(),
  });

  // Mutation tạo QR mới
  const createMutation = useMutation({
    mutationFn: () => qrCodeApi.create({
      qrValue: qrValue.trim(),
      locationId: Number(selectedLocationId),
    }),
    onSuccess: () => {
      // Reload danh sách QR sau khi tạo thành công
      queryClient.invalidateQueries({ queryKey: ['admin-qr-codes'] });
      setQrValue('');
      setSelectedLocationId('');
      setErrorMsg('');
    },
    onError: () => {
      setErrorMsg('Mã QR đã tồn tại hoặc có lỗi xảy ra!');
    },
  });

  // Mutation xóa QR
  const deleteMutation = useMutation({
    mutationFn: (id: number) => qrCodeApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-qr-codes'] });
    },
  });

  // Hàm tải ảnh QR về máy
  const downloadQR = (qrValue: string, locationName: string) => {
    const canvas = document.getElementById(`qr-${qrValue}`) as HTMLCanvasElement;
    if (!canvas) return;
    
    const url = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = url;
    link.download = `QR-${locationName}-${qrValue}.png`;
    link.click();
  };

  // Tìm tên địa điểm từ locationId
  const getLocationName = (locationId: number) => {
    const loc = locations.find((l: any) => l.locationId === locationId);
    return loc?.name || 'Không rõ';
  };

  const handleCreate = () => {
    if (!selectedLocationId || !qrValue.trim()) {
      setErrorMsg('Vui lòng chọn địa điểm và nhập mã QR!');
      return;
    }
    createMutation.mutate();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center gap-4">
          <Link to="/admin" className="flex items-center gap-2 text-gray-500 hover:text-gray-700 transition">
            <ArrowLeft className="h-4 w-4" />
            Quay lại Dashboard
          </Link>
          <div className="h-6 w-px bg-gray-200" />
          <div className="flex items-center gap-2">
            <QrCode className="h-5 w-5 text-purple-500" />
            <h1 className="text-xl font-bold text-gray-900">Quản lý QR Code</h1>
          </div>
        </div>
      </header>

      <main className="p-6 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* ===== CỘT TRÁI: Form tạo QR mới ===== */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Plus className="h-5 w-5 text-purple-500" />
                  Tạo QR Mới
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Chọn địa điểm */}
                <div className="space-y-2">
                  <Label>Chọn địa điểm *</Label>
                  <select
                    value={selectedLocationId}
                    onChange={(e) => setSelectedLocationId(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    <option value="">-- Chọn địa điểm --</option>
                    {locations.map((loc: any) => (
                      <option key={loc.locationId} value={loc.locationId}>
                        {loc.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Nhập mã QR */}
                <div className="space-y-2">
                  <Label>Mã QR *</Label>
                  <Input
                    placeholder="VD: VK-OC-001"
                    value={qrValue}
                    onChange={(e) => setQrValue(e.target.value.toUpperCase())}
                  />
                  <p className="text-xs text-gray-400">Mã phải là duy nhất. VD: VK-OC-001</p>
                </div>

                {/* Preview QR trước khi tạo */}
                {qrValue.trim() && (
                  <div className="flex flex-col items-center gap-2 p-4 bg-gray-50 rounded-lg">
                    <p className="text-xs text-gray-500">Preview:</p>
                    <QRCodeCanvas value={qrValue} size={100} />
                    <p className="text-xs font-mono text-gray-600">{qrValue}</p>
                  </div>
                )}

                {/* Thông báo lỗi */}
                {errorMsg && (
                  <p className="text-sm text-red-500">⚠️ {errorMsg}</p>
                )}

                {/* Button tạo */}
                <Button
                  className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
                  onClick={handleCreate}
                  disabled={createMutation.isPending}
                >
                  {createMutation.isPending ? (
                    <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Đang tạo...</>
                  ) : (
                    <><Plus className="h-4 w-4 mr-2" /> Tạo QR Code</>
                  )}
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* ===== CỘT PHẢI: Danh sách QR ===== */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">
                Danh sách QR Code
              </h2>
              <span className="text-sm text-gray-500">
                Tổng: <b>{qrCodes.length}</b> mã
              </span>
            </div>

            {/* Loading */}
            {loadingQR && (
              <div className="flex items-center justify-center py-20">
                <Loader2 className="h-8 w-8 animate-spin text-purple-500" />
                <span className="ml-3 text-gray-500">Đang tải...</span>
              </div>
            )}

            {/* Danh sách */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {qrCodes.map((qr: any) => (
                <Card key={qr.qrId} className="hover:shadow-md transition">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-4">
                      {/* Ảnh QR - dùng QRCodeCanvas để tải về được */}
                      <div className="flex-shrink-0">
                        <QRCodeCanvas
                          id={`qr-${qr.qrValue}`}
                          value={qr.qrValue}
                          size={80}
                          className="rounded"
                        />
                      </div>

                      {/* Thông tin */}
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-gray-900 text-sm truncate">
                          {getLocationName(qr.locationId)}
                        </p>
                        <p className="text-xs font-mono text-purple-600 mt-1 bg-purple-50 px-2 py-0.5 rounded inline-block">
                          {qr.qrValue}
                        </p>

                        {/* Actions */}
                        <div className="flex gap-2 mt-3">
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-xs h-7"
                            onClick={() => downloadQR(qr.qrValue, getLocationName(qr.locationId))}
                          >
                            <Download className="h-3 w-3 mr-1" />
                            Tải về
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-xs h-7 text-red-500 hover:bg-red-50"
                            onClick={() => {
                              if (confirm('Xóa QR này?')) {
                                deleteMutation.mutate(qr.qrId);
                              }
                            }}
                          >
                            <Trash2 className="h-3 w-3 mr-1" />
                            Xóa
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
