/**
 * Location Detail Page - View
 * Shows detailed information about a location
 */

import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, MapPin, DollarSign, Headphones, Volume2, Square } from 'lucide-react';
import { locationApi } from '@shared/api';
import { AudioPlayer } from '@/components/AudioPlayer';
import { useLanguage } from '@/context/LanguageContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Skeleton } from '@/components/ui/skeleton';
import { LocationMap } from '@/components/LocationMap';

export const LocationDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { language } = useLanguage();
  const locationId = id ? parseInt(id, 10) : null;
  const [isPlayingTTS, setIsPlayingTTS] = React.useState(false);

  const {
    data: locationDetail,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['location', locationId, language],
    queryFn: () => locationApi.getById(locationId!),
    enabled: locationId !== null,
  });

  const speak = () => {
    if (!locationDetail?.description) return;
    
    // Stop any ongoing speech
    if (isPlayingTTS) {
      window.speechSynthesis.cancel();
      setIsPlayingTTS(false);
      return;
    }

    window.speechSynthesis.cancel(); // Clear queue

    const utterance = new SpeechSynthesisUtterance(locationDetail.description);
    
    // Voice map matching the mobile app
    const voiceMap: Record<string, string> = {
      vi: "vi-VN", en: "en-US", ja: "ja-JP", 
      ko: "ko-KR", fr: "fr-FR", zh: "zh-CN", th: "th-TH",
    };
    
    utterance.lang = voiceMap[language] || "vi-VN";
    
    utterance.onstart = () => setIsPlayingTTS(true);
    utterance.onend = () => setIsPlayingTTS(false);
    utterance.onerror = () => setIsPlayingTTS(false);

    window.speechSynthesis.speak(utterance);
  };
  
  // Cleanup speech when component unmounts
  React.useEffect(() => {
    return () => {
      window.speechSynthesis.cancel();
    };
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white">
        <div className="container mx-auto p-6 space-y-6">
          <Skeleton className="h-10 w-24" /> {/* Back button skeleton */}
          
          <div className="space-y-6">
            {/* Header Skeleton */}
            <Card className="overflow-hidden">
              <Skeleton className="h-[400px] w-full" />
              <CardHeader>
                <Skeleton className="h-8 w-1/3 mb-2" />
                <Skeleton className="h-4 w-2/3" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-4 w-32" />
              </CardContent>
            </Card>

            {/* Content Skeleton */}
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <Skeleton className="h-6 w-24" />
                </CardHeader>
                <CardContent className="space-y-4">
                  <Skeleton className="h-20 w-full" />
                  <Skeleton className="h-20 w-full" />
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <Skeleton className="h-6 w-32" />
                </CardHeader>
                <CardContent className="space-y-4">
                  <Skeleton className="h-12 w-full" />
                  <Skeleton className="h-12 w-full" />
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !locationDetail) {
    return (
      <div className="min-h-screen bg-white">
        <div className="container mx-auto p-6">
          <div className="text-center py-20">
            <p className="text-2xl mb-2">⚠️</p>
            <div className="text-red-500 mb-4">Không tìm thấy địa điểm hoặc có lỗi xảy ra</div>
            <Button onClick={() => navigate('/')}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Quay lại trang chủ
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-white"
    >
      <div className="container mx-auto p-6 space-y-6">
        <motion.div whileHover={{ x: -4 }} className="inline-block">
          <Button variant="ghost" onClick={() => navigate('/')}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Quay lại
          </Button>
        </motion.div>

        <motion.div
           initial="hidden"
           animate="show"
           variants={{
             show: {
               transition: { staggerChildren: 0.15 }
             }
           }}
           className="space-y-6"
        >
        
        {/* Location Header */}
        <motion.div variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}>
        <Card>
          {(() => {
            const API_BASE_URL = 'http://localhost:8088';
            const resolveImageUrl = (imageUrl?: string) => {
              if (!imageUrl) return null;
              const filename = imageUrl.split('/').pop();
              return filename ? `${API_BASE_URL}/uploads/images/${filename}` : null;
            };
            const imgSrc = resolveImageUrl(locationDetail.imageUrl) || "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1200&h=600&fit=crop";
            return (
              <div className="relative aspect-video w-full overflow-hidden bg-gray-200">
                <img
                  src={imgSrc}
                  alt={locationDetail.name}
                  className="h-full w-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1200&h=600&fit=crop";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              </div>
            );
          })()}
        <CardHeader>
          <CardTitle className="text-2xl">{locationDetail.name}</CardTitle>
          <CardDescription className="flex items-start justify-between gap-4 mt-2 text-base text-gray-700">
            <span>{locationDetail.description}</span>
            <Button
              variant={isPlayingTTS ? "destructive" : "default"}
              size="icon"
              onClick={speak}
              className={`shrink-0 rounded-full transition-all ${!isPlayingTTS ? "bg-orange-500 hover:bg-orange-600 text-white shadow-md hover:shadow-lg hover:-translate-y-1" : "shadow-inner"}`}
              title={isPlayingTTS ? "Dừng nghe" : "Nghe thuyết minh"}
            >
              {isPlayingTTS ? <Square className="h-5 w-5" fill="currentColor" /> : <Volume2 className="h-5 w-5" />}
            </Button>
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">
                {locationDetail.latitude.toFixed(6)}, {locationDetail.longitude.toFixed(6)}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
      </motion.div>

      {/* Location Map */}
      <motion.div variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}>
        <LocationMap
          locations={[locationDetail]}
          center={[locationDetail.latitude, locationDetail.longitude]}
          zoom={17}
          height="320px"
          title={`Vị trí: ${locationDetail.name}`}
        />
      </motion.div>

      {/* Foods */}
      {locationDetail.foods && locationDetail.foods.length > 0 && (
        <motion.div variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <DollarSign className="h-5 w-5" />
              Món Ăn
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2">
              {locationDetail.foods.map((food) => (
                <motion.div 
                  whileHover={{ scale: 1.03, y: -4 }}
                  key={food.foodId} 
                  className="border rounded-lg p-4 bg-white hover:shadow-md hover:border-orange-200 transition-all cursor-pointer"
                >
                  <div className="font-semibold">{food.name}</div>
                  <div className="text-sm text-muted-foreground mt-1">
                    {food.description}
                  </div>
                  <div className="text-lg font-bold text-orange-600 mt-2">
                    {food.price.toLocaleString('vi-VN')} ₫
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
        </motion.div>
      )}

      {/* Audio Guides */}
      {locationDetail.audioGuides && locationDetail.audioGuides.length > 0 && (
        <motion.div variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Headphones className="h-5 w-5" />
              Audio Guide (Thuyết Minh)
            </CardTitle>
            <CardDescription>
              Chọn ngôn ngữ để nghe thuyết minh về địa điểm này
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {locationDetail.audioGuides.map((audioGuide) => (
                <AudioPlayer key={audioGuide.audioId} audioGuide={audioGuide} />
              ))}
            </div>
          </CardContent>
        </Card>
        </motion.div>
      )}

      {/* QR Code Info */}
      {locationDetail.qrCode && (
        <motion.div variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}>
        <Card>
          <CardHeader>
            <CardTitle>QR Code</CardTitle>
            <CardDescription>Mã QR Code: {locationDetail.qrCode.qrValue}</CardDescription>
          </CardHeader>
        </Card>
        </motion.div>
      )}
      </motion.div>
      </div>
    </motion.div>
  );
};
