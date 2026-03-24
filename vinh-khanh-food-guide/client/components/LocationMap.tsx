import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import type { Location } from '@shared/models/Location';

interface LocationMapProps {
  locations: Location[];
  center?: [number, number];
  zoom?: number;
  height?: string;
  title?: string;
}

export const LocationMap = ({ 
  locations, 
  center, 
  zoom = 16,
  height = "400px",
  title = "Bản Đồ Phố Ẩm Thực Vĩnh Khánh"
}: LocationMapProps) => {
  
  // If no center is provided, use the first location or a default
  const mapCenter = center || (locations.length > 0 
    ? [locations[0].latitude, locations[0].longitude] 
    : [10.7607, 106.7025]);

  // Construct Google Maps Embed URL
  // For a single location, we use 'place' mode. For multiple, we'll center on the coordinates.
  const embedUrl = `https://www.google.com/maps/embed/v1/view?key=YOUR_API_KEY_NOT_NEEDED_FOR_SIMPLE_VIEW&center=${mapCenter[0]},${mapCenter[1]}&zoom=${zoom}&maptype=roadmap`;
  
  // Note: For a completely free version without API key, we use the 'search' query mode
  const freeEmbedUrl = locations.length === 1 
    ? `https://maps.google.com/maps?q=${locations[0].latitude},${locations[0].longitude}&z=${zoom}&output=embed`
    : `https://maps.google.com/maps?q=${mapCenter[0]},${mapCenter[1]}&z=${zoom}&output=embed`;

  return (
    <Card className="overflow-hidden shadow-lg border-orange-100">
      <CardHeader className="bg-gradient-to-r from-orange-50 to-red-50 py-4">
        <CardTitle className="text-xl font-bold text-gray-900 flex items-center justify-between">
          <span className="flex items-center gap-2">
            <span className="text-2xl">📍</span> {title}
          </span>
          {locations.length === 1 && (
            <Button 
              size="sm" 
              variant="outline"
              className="border-orange-200 text-orange-600 hover:bg-orange-50 h-8"
              onClick={() => window.open(`https://www.google.com/maps/search/?api=1&query=${locations[0].latitude},${locations[0].longitude}`, '_blank')}
            >
              Mở Google Maps ↗
            </Button>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div style={{ height, width: "100%", background: "#f3f4f6" }}>
          <iframe
            title="Google Maps"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            src={freeEmbedUrl}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
        {locations.length > 1 && (
          <div className="p-3 bg-orange-50 border-t border-orange-100">
            <p className="text-xs text-orange-700 text-center font-medium">
              💡 Nhấp vào "Xem bản đồ lớn" để thấy tất cả {locations.length} địa điểm trên Google Maps
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
