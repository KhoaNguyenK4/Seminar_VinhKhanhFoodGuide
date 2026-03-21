/**
 * Admin Audio Management Page
 */

import { useState, useEffect } from "react";
import {
  Music,
  Languages,
  MapPin,
  Clock,
  Upload,
  Play,
  Trash2,
  Search,
  Filter,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Pencil } from "lucide-react";
interface Audio {
  id: number;
  title: string;
  locationCode: string;
  language: string;
  date: string;
  url: string;
}
interface Location {
  locationId: number;
  name: string;
}

export default function AudioPage() {
  const [audios, setAudios] = useState<Audio[]>([]);
  useEffect(() => {
    const fetchAudios = async () => {
      try {
        const res = await fetch("http://localhost:8080/api/audio-guides");
        const data = await res.json();

        const formatted = data.map((a: any) => {
          const location = locations.find((l) => l.locationId === a.locationId);

          return {
            id: a.audioId,
            title: `AUDIO ${location?.name || a.locationId}`,
            locationCode: `LOCATION-${a.locationId}`,
            language: a.language,
            date: new Date().toLocaleDateString(),
            url: a.audioUrl,
          };
        });
        setAudios(formatted);
      } catch (error) {
        console.error("Load audio error:", error);
      }
    };

    fetchAudios();
  }, []);
  const [openUpload, setOpenUpload] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [language, setLanguage] = useState("vi");
  const [locationId, setLocationId] = useState("");
  const [locations, setLocations] = useState<Location[]>([]);
  useEffect(() => {
    const fetchLocations = async () => {
      const res = await fetch("http://localhost:8080/api/locations");
      const data = await res.json();
      setLocations(data);
    };

    fetchLocations();
  }, []);

  const [search, setSearch] = useState("");
  const [languageFilter, setLanguageFilter] = useState("all");

  const deleteAudio = (id: number) => {
    setAudios(audios.filter((a) => a.id !== id));
  };

  const filteredAudios = audios.filter((audio) => {
    const matchSearch =
      (audio.title || "").toLowerCase().includes(search.toLowerCase()) ||
      (audio.locationCode || "").toLowerCase().includes(search.toLowerCase());

    const matchLang =
      languageFilter === "all" || audio.language === languageFilter;

    return matchSearch && matchLang;
  });
  const uploadAudio = async () => {
    if (!file || !locationId) return;

    const formData = new FormData();
    formData.append("file", file);
    formData.append("locationId", locationId);
    formData.append("language", language);

    await fetch("http://localhost:8080/api/audio-guides/upload", {
      method: "POST",
      body: formData,
    });

    setOpenUpload(false);
    window.location.reload();
  };
  const editAudio = (audio: Audio) => {
    alert(`Edit audio ${audio.id}`);
  };
  return (
    <div className="p-6 space-y-6">
      {/* HEADER */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Quản lý Audio Thuyết minh</h1>
          <p className="text-gray-500">
            Quản lý file audio đa ngôn ngữ cho các điểm thuyết minh
          </p>
        </div>

        <Dialog open={openUpload} onOpenChange={setOpenUpload}>
          <DialogTrigger asChild>
            <Button className="bg-black text-white">
              <Upload className="w-4 h-4 mr-2" />
              Tải lên Audio
            </Button>
          </DialogTrigger>

          <DialogContent>
            <DialogHeader>
              <DialogTitle>Tải lên Audio</DialogTitle>
            </DialogHeader>

            <div className="space-y-4">
              <Select onValueChange={setLocationId}>
                <SelectTrigger>
                  <SelectValue placeholder="Chọn địa điểm" />
                </SelectTrigger>

                <SelectContent>
                  {locations.map((l) => (
                    <SelectItem key={l.locationId} value={String(l.locationId)}>
                      {l.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select onValueChange={setLanguage}>
                <SelectTrigger>
                  <SelectValue placeholder="Ngôn ngữ" />
                </SelectTrigger>

                <SelectContent>
                  <SelectItem value="vi">Tiếng Việt</SelectItem>
                  <SelectItem value="en">English</SelectItem>
                </SelectContent>
              </Select>

              <Input
                type="file"
                accept="audio/*"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
              />

              <Button onClick={uploadAudio}>Upload</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* STATS */}
      <div className="grid md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="flex justify-between items-center p-6">
            <div>
              <p className="text-gray-500 text-sm">Tổng số Audio</p>
              <p className="text-3xl font-bold">{audios.length}</p>
              <p className="text-xs text-gray-400">File audio đã tải lên</p>
            </div>

            <div className="bg-blue-500 p-3 rounded-xl text-white">
              <Music />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex justify-between items-center p-6">
            <div>
              <p className="text-gray-500 text-sm">Ngôn ngữ</p>
              <p className="text-3xl font-bold">
                {[...new Set(audios.map((a) => a.language))].length}
              </p>
              <p className="text-xs text-gray-400">Số ngôn ngữ hỗ trợ</p>
            </div>

            <div className="bg-purple-500 p-3 rounded-xl text-white">
              <Languages />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex justify-between items-center p-6">
            <div>
              <p className="text-gray-500 text-sm">Địa điểm</p>
              <p className="text-3xl font-bold">
                {[...new Set(audios.map((a) => a.locationCode))].length}
              </p>
              <p className="text-xs text-gray-400">Số điểm thuyết minh</p>
            </div>

            <div className="bg-green-500 p-3 rounded-xl text-white">
              <MapPin />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex justify-between items-center p-6">
            <div>
              <p className="text-gray-500 text-sm">Cập nhật gần nhất</p>
              <p className="text-3xl font-bold">02-03</p>
              <p className="text-xs text-gray-400">2024</p>
            </div>

            <div className="bg-orange-500 p-3 rounded-xl text-white">
              <Clock />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* AUDIO LIST */}
      <Card>
        <CardContent className="p-6 space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="font-semibold text-lg">
              Danh sách Audio ({filteredAudios.length})
            </h2>
          </div>

          {/* SEARCH + FILTER */}
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />

              <Input
                placeholder="Tìm kiếm theo tiêu đề hoặc mã địa điểm..."
                className="pl-10"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <Select value={languageFilter} onValueChange={setLanguageFilter}>
              <SelectTrigger className="w-48">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue placeholder="Ngôn ngữ" />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="all">Tất cả ngôn ngữ</SelectItem>
                <SelectItem value="vi">Tiếng Việt</SelectItem>
                <SelectItem value="en">English</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* TABLE */}
          <div className="border rounded-lg overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left">
                <tr>
                  <th className="p-4">Tiêu đề</th>
                  <th className="p-4">Mã địa điểm</th>
                  <th className="p-4">Ngôn ngữ</th>
                  <th className="p-4">Ngày tải lên</th>
                  <th className="p-4 text-center">Thao tác</th>
                </tr>
              </thead>

              <tbody>
                {filteredAudios.map((audio) => (
                  <tr key={audio.id} className="border-t">
                    <td className="p-4 font-medium">{audio.title}</td>

                    <td className="p-4">
                      <span className="bg-gray-100 px-2 py-1 rounded text-xs">
                        {audio.locationCode}
                      </span>
                    </td>

                    <td className="p-4">
                      <span className="bg-black text-white px-2 py-1 rounded text-xs">
                        {audio.language}
                      </span>
                    </td>

                    <td className="p-4 text-gray-500">{audio.date}</td>

                    <td className="p-4">
                      <div className="flex items-center justify-center gap-3">
                        <audio controls src={audio.url} className="h-8" />

                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => editAudio(audio)}
                        >
                          <Pencil className="w-4 h-4 text-blue-500" />
                        </Button>

                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => deleteAudio(audio.id)}
                        >
                          <Trash2 className="w-4 h-4 text-red-500" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
