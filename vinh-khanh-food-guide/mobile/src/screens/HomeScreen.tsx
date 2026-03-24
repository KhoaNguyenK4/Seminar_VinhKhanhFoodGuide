import {
  ScrollView,
  Text,
  View,
  Image,
  Pressable,
  StyleSheet,
  TextInput,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import MapView, { Marker } from "react-native-maps";
import { useState, useEffect } from "react";

import Header from "../components/Header";
import { useLanguage } from "../i18n/LanguageContext";
import { getLocations } from "../api/location";
import { getFoods } from "../api/food";
import { Ionicons } from "@expo/vector-icons";

import * as Speech from "expo-speech";
import { voiceMap } from "../i18n/translations";

const BASE_URL = "http://10.0.2.2:8080";

export default function HomeScreen() {
  const { t, lang } = useLanguage();

  const [locations, setLocations] = useState<any[]>([]);
  const [foods, setFoods] = useState<any[]>([]);
  const [selectedFood, setSelectedFood] = useState<any | null>(null);
  const [selectedLocation, setSelectedLocation] = useState<any | null>(null);

  const [loading, setLoading] = useState(true);
  const [searchText, setSearchText] = useState("");
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioLoading, setAudioLoading] = useState(false);

  const [region, setRegion] = useState({
    latitude: 10.742774,
    longitude: 106.699181,
    latitudeDelta: 0.01,
    longitudeDelta: 0.01,
  });

  // 🔥 Fake data
  const fakeLocations = [
    {
      locationId: 1,
      name: "Ốc Vĩnh Khánh",
      latitude: 10.7427,
      longitude: 106.6991,
      description: "Quán ốc nổi tiếng quận 4",
      imageUrl: "https://images.unsplash.com/photo-1559847844-5315695dadae?w=400",
    },
    {
      locationId: 2,
      name: "Bánh tráng nướng",
      latitude: 10.743,
      longitude: 106.6995,
      description: "Đặc sản đường phố",
      imageUrl: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=400",
    },
  ];

  const fakeFoods = [
    {
      foodId: 1,
      name: "Ốc",
      description: "Ốc rất ngon tại Vĩnh Khánh",
      locationId: 1,
      imageUrl: "https://images.unsplash.com/photo-1559847844-5315695dadae?w=400",
    },
    {
      foodId: 2,
      name: "Bánh tráng",
      description: "Bánh tráng nướng hấp dẫn",
      locationId: 2,
      imageUrl: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=400",
    },
  ];

  // 🔥 Fetch data
  const fetchData = async () => {
    try {
      setLoading(true);
      const locationData = await getLocations(lang);
      const foodData = await getFoods(lang);
      setLocations(locationData);
      setFoods(foodData);

      if (foodData.length > 0) setSelectedFood(foodData[0]);
    } catch (error) {
      console.log("🚫 API lỗi → dùng FAKE DATA");
      setLocations(fakeLocations);
      setFoods(fakeFoods);
      setSelectedFood(fakeFoods[0]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [lang]);

  useEffect(() => {
    return () => {
      Speech.stop();
    };
  }, []);

  useEffect(() => {
    if (!selectedFood || !foods.length) return;
    const updatedFood = foods.find(f => f.foodId === selectedFood.foodId);
    if (updatedFood) {
      setSelectedFood(updatedFood);
      if (selectedLocation) speakLocation(selectedLocation, updatedFood);
    }
  }, [lang, foods]);

  const handleSelectLocation = (item: any) => {
    setSelectedLocation(item);
    setRegion({
      latitude: item.latitude,
      longitude: item.longitude,
      latitudeDelta: 0.005,
      longitudeDelta: 0.005,
    });
    Speech.stop();
    setIsPlaying(false);
    speakLocation(item, selectedFood);
  };

  const speakLocation = (item: any, food?: any) => {
    const text =
      food?.description ||
      selectedFood?.description ||
      item.description ||
      item.name;

    Speech.stop();
    Speech.speak(text, {
      language: voiceMap[lang] || "vi-VN",
      rate: 0.9,
    });
    setIsPlaying(true);
  };

  const toggleAudio = () => {
    Speech.stop();
    setIsPlaying(false);
  };

  const loadAndPlayAudio = () => {
    setAudioLoading(true);
    setTimeout(() => {
      speakLocation(selectedLocation, selectedFood);
      setAudioLoading(false);
    }, 500);
  };

  // ✅ CHỈ filter theo food + search (KHÔNG đụng selectedLocation)
  const filteredLocations = locations.filter((location) => {
    const matchFood = selectedFood
      ? location.locationId === selectedFood.locationId
      : true;

    const matchSearch = location.name
      ?.toLowerCase()
      .includes(searchText.toLowerCase());

    return matchFood && matchSearch;
  });

  const getImageUri = (imageUrl?: string) =>
    imageUrl?.startsWith("http")
      ? imageUrl
      : `${BASE_URL}${imageUrl}`;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      <ScrollView>
        <Header />

        <Image
          source={{
            uri: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800",
          }}
          style={styles.banner}
        />

        <Text style={styles.sectionTitle}>{t.category}</Text>

        <ScrollView horizontal style={{ paddingLeft: 16 }}>
          {foods.map((food) => {
            const isActive = selectedFood?.foodId === food.foodId;
            return (
              <Pressable
                key={food.foodId}
                style={[
                  styles.categoryItem,
                  isActive && styles.activeCategory,
                ]}
                onPress={() => setSelectedFood(food)}
              >
                <Text
                  style={[
                    styles.categoryText,
                    isActive && styles.activeCategoryText,
                  ]}
                >
                  {food.name}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <View style={styles.mapContainer}>
          <View style={styles.searchBox}>
            <TextInput
              placeholder="Search"
              value={searchText}
              onChangeText={setSearchText}
              style={{ flex: 1 }}
            />
          </View>

          {loading ? (
            <ActivityIndicator size="large" style={{ marginTop: 40 }} />
          ) : (
            <MapView style={styles.map} region={region}>
              {filteredLocations.map((item) => (
                <Marker
                  key={item.locationId.toString()}
                  coordinate={{
                    latitude: item.latitude,
                    longitude: item.longitude,
                  }}
                  title={item.name}
                  description={item.description}
                  pinColor={
                    selectedLocation?.locationId === item.locationId
                      ? "red"
                      : "gray"
                  }
                  onPress={() => handleSelectLocation(item)}
                />
              ))}
            </MapView>
          )}
        </View>

        {/* ✅ CHỈ ẩn item ở LIST */}
        <ScrollView horizontal style={{ marginTop: 10 }}>
          {filteredLocations
            .filter(
              (item) =>
                item.locationId !== selectedLocation?.locationId
            )
            .map((item) => (
              <Pressable
                key={item.locationId}
                style={styles.locationCard}
                onPress={() => handleSelectLocation(item)}
              >
                <Image
                  source={{ uri: getImageUri(item.imageUrl) }}
                  style={styles.locationImage}
                />
                <Text style={styles.locationName}>
                  {item.name}
                </Text>
              </Pressable>
            ))}
        </ScrollView>

        {selectedLocation && selectedFood && (
          <View style={styles.infoCard}>
            <Image
              source={{ uri: getImageUri(selectedFood.imageUrl) }}
              style={styles.infoImage}
            />

            <Text style={styles.infoTitle}>
              {selectedFood.name}
            </Text>
            <Text style={styles.infoDesc}>
              {selectedFood.description}
            </Text>

            <Pressable
              style={styles.audioButton}
              onPress={
                isPlaying
                  ? toggleAudio
                  : loadAndPlayAudio
              }
              disabled={audioLoading}
            >
              {audioLoading ? (
                <ActivityIndicator color="white" />
              ) : (
                <Ionicons
                  name={
                    isPlaying
                      ? "pause-circle"
                      : "play-circle"
                  }
                  size={32}
                  color="white"
                />
              )}
            </Pressable>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  banner: { width: "100%", height: 200 },
  sectionTitle: {
    marginLeft: 16,
    marginTop: 12,
    fontWeight: "700",
    fontSize: 16,
  },
  categoryItem: {
    marginRight: 12,
    marginTop: 12,
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: "#EAEAEA",
    borderRadius: 20,
  },
  activeCategory: { backgroundColor: "#FF3B30" },
  categoryText: { fontSize: 14 },
  activeCategoryText: {
    color: "white",
    fontWeight: "700",
  },
  mapContainer: {
    height: 350,
    marginTop: 16,
    borderRadius: 20,
    overflow: "hidden",
    marginHorizontal: 16,
  },
  map: { flex: 1 },
  searchBox: {
    position: "absolute",
    top: 10,
    left: 10,
    right: 10,
    backgroundColor: "white",
    borderRadius: 30,
    paddingHorizontal: 16,
    paddingVertical: 8,
    zIndex: 1,
  },
  locationCard: {
    width: 140,
    marginLeft: 16,
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 8,
  },
  locationImage: {
    width: "100%",
    height: 80,
    borderRadius: 8,
  },
  locationName: {
    marginTop: 6,
    fontWeight: "600",
  },
  infoCard: {
    backgroundColor: "white",
    margin: 16,
    borderRadius: 16,
    padding: 16,
  },
  infoImage: {
    width: "100%",
    height: 150,
    borderRadius: 12,
    marginBottom: 8,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: "bold",
  },
  infoDesc: {
    marginTop: 4,
    color: "#666",
  },
  audioButton: {
    marginTop: 12,
    backgroundColor: "#FF3B30",
    paddingVertical: 10,
    borderRadius: 12,
    alignItems: "center",
  },
});