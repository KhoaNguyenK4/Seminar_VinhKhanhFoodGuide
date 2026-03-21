import { useState, useEffect } from "react";
import { Map, Plus, Trash2, MapPin, Flame, Route, Clock } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface Tour {
  tourId: number;
  name: string;
  locations: string[];
}

interface Location {
  locationId: number;
  name: string;
}

export default function TourPage() {
  const [tours, setTours] = useState<Tour[]>([]);
  const [locations, setLocations] = useState<Location[]>([]);
  const [open, setOpen] = useState(false);

  const [tourName, setTourName] = useState("");
  const [selectedLocation, setSelectedLocation] = useState<string[]>([]);

  useEffect(() => {
    fetchTours();
    fetchLocations();
  }, []);

  const fetchTours = async () => {
    const res = await fetch("http://localhost:8080/api/tours");
    const data = await res.json();
    setTours(data);
  };

  const fetchLocations = async () => {
    const res = await fetch("http://localhost:8080/api/locations");
    const data = await res.json();
    setLocations(data);
  };

  const createTour = async () => {
    await fetch("http://localhost:8080/api/tours", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: tourName,
        locationIds: selectedLocation,
      }),
    });

    setOpen(false);
    setTourName("");
    setSelectedLocation([]);
    fetchTours();
  };

  const deleteTour = async (id: number) => {
    try {
      const res = await fetch(`http://localhost:8080/api/tours/${id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!res.ok) {
        const errorText = await res.text();
        console.error("Delete failed:", errorText);
        alert("Xóa tour thất bại");
        return;
      }

      fetchTours();
    } catch (error) {
      console.error("Delete error:", error);
    }
  };

  const toggleLocation = (id: string) => {
    if (selectedLocation.includes(id)) {
      setSelectedLocation(selectedLocation.filter((l) => l !== id));
    } else {
      setSelectedLocation([...selectedLocation, id]);
    }
  };

  const hotTour = tours.reduce(
    (max, tour) =>
      tour.locations?.length > (max?.locations?.length || 0) ? tour : max,
    null as Tour | null,
  );

  const totalLocations = tours.reduce(
    (sum, tour) => sum + (tour.locations?.length || 0),
    0,
  );

  return (
    <div className="p-6 space-y-6">
      {/* HEADER */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Route className="w-8 h-8 text-blue-500" />
            Quản lý Tour
          </h1>

          <p className="text-gray-500">
            Tạo và quản lý các tuyến tham quan du lịch
          </p>
        </div>

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="bg-black text-white">
              <Plus className="w-4 h-4 mr-2" />
              Tạo Tour
            </Button>
          </DialogTrigger>

          <DialogContent>
            <DialogHeader>
              <DialogTitle>Tạo Tour mới</DialogTitle>
            </DialogHeader>

            <div className="space-y-4">
              <Input
                placeholder="Tên tour"
                value={tourName}
                onChange={(e) => setTourName(e.target.value)}
              />

              <div className="space-y-2">
                <p className="text-sm font-medium">Chọn địa điểm</p>

                {locations.map((l) => (
                  <div key={l.locationId} className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      onChange={() => toggleLocation(String(l.locationId))}
                    />

                    <span>{l.name}</span>
                  </div>
                ))}
              </div>

              <Button onClick={createTour}>Tạo Tour</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* STATS */}
      <div className="grid md:grid-cols-4 gap-6">
        <Card className="shadow-sm hover:shadow-md transition">
          <CardContent className="flex justify-between items-center p-6">
            <div>
              <p className="text-gray-500 text-sm">Tổng Tour</p>
              <p className="text-3xl font-bold">{tours.length}</p>
            </div>

            <div className="bg-blue-500 text-white p-3 rounded-xl">
              <Map className="w-5 h-5" />
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm hover:shadow-md transition">
          <CardContent className="flex justify-between items-center p-6">
            <div>
              <p className="text-gray-500 text-sm">Tour Hot</p>
              <p className="font-bold">{hotTour?.name || "-"}</p>
              <p className="text-xs text-gray-400">
                {hotTour?.locations?.length || 0} địa điểm
              </p>
            </div>

            <div className="bg-red-500 text-white p-3 rounded-xl">
              <Flame className="w-5 h-5" />
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm hover:shadow-md transition">
          <CardContent className="flex justify-between items-center p-6">
            <div>
              <p className="text-gray-500 text-sm">Địa điểm trong tour</p>
              <p className="text-3xl font-bold">{totalLocations}</p>
            </div>

            <div className="bg-green-500 text-white p-3 rounded-xl">
              <MapPin className="w-5 h-5" />
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm hover:shadow-md transition">
          <CardContent className="flex justify-between items-center p-6">
            <div>
              <p className="text-gray-500 text-sm">Cập nhật gần nhất</p>
              <p className="font-bold">14-03-2026</p>
            </div>

            <div className="bg-orange-500 text-white p-3 rounded-xl">
              <Clock className="w-5 h-5" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* TOUR LIST */}
      <Card>
        <CardContent className="p-6 space-y-6">
          <h2 className="font-semibold text-lg">
            Danh sách Tour ({tours.length})
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {tours.map((tour) => (
              <Card
                key={tour.tourId}
                className="hover:shadow-lg transition cursor-pointer"
              >
                <CardContent className="p-5 space-y-4">
                  <div className="flex justify-between items-center">
                    <h3 className="font-semibold text-lg">{tour.name}</h3>

                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => deleteTour(tour.tourId)}
                    >
                      <Trash2 className="w-4 h-4 text-red-500" />
                    </Button>
                  </div>

                  <div className="text-sm text-gray-500 flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {tour.locations?.length || 0} địa điểm
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {tour.locations?.map((loc, i) => (
                      <span
                        key={i}
                        className="bg-gray-100 px-2 py-1 text-xs rounded flex items-center gap-1"
                      >
                        <MapPin className="w-3 h-3" />
                        {loc}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
