/**
 * Location Card Component - View
 * Displays a location card with basic information
 */

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MapPin, Headphones, UtensilsCrossed, ExternalLink } from 'lucide-react';
import type { Location } from '@shared/models/Location';
import { motion } from 'framer-motion';

const API_BASE_URL = 'http://localhost:8088';

// Smart image URL resolver
// Database stores fake img.com URLs like "https://img.com/ocoanh.png"
// Real images are served from backend at /uploads/images/
const resolveImageUrl = (imageUrl?: string): string | null => {
  if (!imageUrl) return null;

  // Extract just the filename from any URL
  const filename = imageUrl.split('/').pop(); // e.g. "ocoanh.png"
  if (!filename) return null;

  // Always serve from backend uploads folder
  return `${API_BASE_URL}/uploads/images/${filename}`;
};

const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&h=400&fit=crop";

interface LocationCardProps {
  location: Location;
  onViewDetails?: (locationId: number) => void;
}

export const LocationCard = ({ location, onViewDetails }: LocationCardProps) => {
  const resolvedImage = resolveImageUrl(location.imageUrl);

  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="h-full"
    >
      <Card className="h-full flex flex-col overflow-hidden hover:shadow-xl transition-all duration-300 border-orange-100/50 group">

        {/* Image Section */}
        <div className="relative aspect-video w-full overflow-hidden bg-gradient-to-br from-orange-100 to-red-100">
          {resolvedImage ? (
            <img
              src={resolvedImage}
              alt={location.name}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              onError={(e) => {
                (e.target as HTMLImageElement).src = FALLBACK_IMAGE;
              }}
            />
          ) : (
            <img
              src={FALLBACK_IMAGE}
              alt={location.name}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
          )}
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Food count badge */}
          {location.foods && location.foods.length > 0 && (
            <div className="absolute top-3 right-3 bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1 shadow-md">
              <UtensilsCrossed className="w-3 h-3" />
              {location.foods.length} món
            </div>
          )}

          {/* Audio badge */}
          {location.audioGuides && location.audioGuides.length > 0 && (
            <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-gray-700 text-xs font-medium px-2 py-1 rounded-full flex items-center gap-1 shadow-md">
              <Headphones className="w-3 h-3 text-orange-500" />
              Audio
            </div>
          )}
        </div>

        {/* Content */}
        <CardHeader className="pb-2">
          <CardTitle className="line-clamp-1 text-gray-900 group-hover:text-orange-600 transition-colors">
            {location.name}
          </CardTitle>
          <CardDescription className="line-clamp-2 text-gray-500">
            {location.description || 'Khám phá hương vị đặc sắc tại đây'}
          </CardDescription>
        </CardHeader>

        <CardContent className="flex-1 flex flex-col justify-between pt-0">
          <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-4">
            <MapPin className="h-3.5 w-3.5 text-orange-400 flex-shrink-0" />
            <span className="truncate">
              {location.latitude.toFixed(5)}, {location.longitude.toFixed(5)}
            </span>
          </div>

          {onViewDetails && (
            <Button
              className="w-full bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white font-medium shadow-sm hover:shadow-md transition-all group/btn"
              onClick={() => onViewDetails(location.locationId)}
            >
              Xem Chi Tiết
              <ExternalLink className="w-4 h-4 ml-2 transition-transform group-hover/btn:translate-x-1" />
            </Button>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
};
