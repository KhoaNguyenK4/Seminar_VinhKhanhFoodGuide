/**
 * AdminContacts.tsx - Trang Admin xem tin nhắn liên hệ
 */

import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { contactApi } from '@shared/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Mail, ArrowLeft, Clock, User, MessageSquare, Inbox
} from 'lucide-react';

export default function AdminContacts() {
  // Dùng React Query để fetch danh sách tin nhắn từ API
  const { data: contacts = [], isLoading, error } = useQuery({
    queryKey: ['admin-contacts'],
    queryFn: () => contactApi.getAll(),
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center gap-4">
          <Link
            to="/admin"
            className="flex items-center gap-2 text-gray-500 hover:text-gray-700 transition"
          >
            <ArrowLeft className="h-4 w-4" />
            Quay lại Dashboard
          </Link>
          <div className="h-6 w-px bg-gray-200" />
          <div className="flex items-center gap-2">
            <Mail className="h-5 w-5 text-orange-500" />
            <h1 className="text-xl font-bold text-gray-900">Tin nhắn liên hệ</h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-6 max-w-5xl mx-auto">
        {/* Stats Bar */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-gray-500">
            Tổng cộng: <span className="font-semibold text-gray-900">{contacts.length}</span> tin nhắn
          </p>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="flex items-center justify-center py-20">
            <div className="animate-spin rounded-full h-8 w-8 border-2 border-orange-500 border-t-transparent" />
            <span className="ml-3 text-gray-500">Đang tải...</span>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-600">
            ⚠️ Có lỗi xảy ra khi tải dữ liệu!
          </div>
        )}

        {/* Empty State */}
        {!isLoading && contacts.length === 0 && (
          <div className="text-center py-20 text-gray-400">
            <Inbox className="h-16 w-16 mx-auto mb-4 opacity-40" />
            <p className="text-lg">Chưa có tin nhắn nào</p>
          </div>
        )}

        {/* Danh sách tin nhắn */}
        <div className="space-y-4">
          {contacts.map((contact: any) => (
            <Card key={contact.contactId} className="hover:shadow-md transition">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  {/* Thông tin người gửi */}
                  <div className="flex items-center gap-3">
                    {/* Avatar chữ cái */}
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                      {contact.fullName?.charAt(0)?.toUpperCase() || '?'}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4 text-gray-400" />
                        <CardTitle className="text-base">{contact.fullName}</CardTitle>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                        <Mail className="h-3 w-3" />
                        <span>{contact.email}</span>
                      </div>
                    </div>
                  </div>

                  {/* Thời gian gửi */}
                  <div className="flex items-center gap-1 text-xs text-gray-400">
                    <Clock className="h-3 w-3" />
                    <span>
                      {contact.createdAt
                        ? new Date(contact.createdAt).toLocaleString('vi-VN')
                        : 'Không rõ'}
                    </span>
                  </div>
                </div>
              </CardHeader>

              <CardContent>
                {/* Chủ đề */}
                {contact.subject && (
                  <p className="text-sm font-semibold text-gray-700 mb-2">
                    📌 {contact.subject}
                  </p>
                )}

                {/* Nội dung tin nhắn */}
                <div className="flex items-start gap-2 bg-gray-50 rounded-lg p-3">
                  <MessageSquare className="h-4 w-4 text-gray-400 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-gray-600 whitespace-pre-wrap">{contact.message}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
