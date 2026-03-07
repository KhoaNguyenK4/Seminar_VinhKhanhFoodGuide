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
import { useAudioPlayer } from "expo-audio";

import Header from "../components/Header";
import { useLanguage } from "../i18n/LanguageContext";
import { getLocations } from "../api/location";
import { getFoods } from "../api/food";
import { Ionicons } from "@expo/vector-icons";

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

  // ✅ FIX expo-audio
  const player = useAudioPlayer(null);

  // LOAD DATA
  useEffect(() => {
    fetchData();
  }, [lang]);

  const fetchData = async () => {

    try {

      setLoading(true);

      const locationData = await getLocations(lang);
      const foodData = await getFoods(lang);

      setLocations(locationData);
      setFoods(foodData);

      if (foodData.length > 0) {
        setSelectedFood(foodData[0]);
      }

    } catch (error) {

      console.log("Fetch error:", error);

    } finally {

      setLoading(false);

    }

  };

 // LOAD AUDIO FROM DATABASE
const loadAndPlayAudio = async (locationId: number) => {

  try {

    setAudioLoading(true);

    console.log("Request audio:", locationId, lang);

    const response = await fetch(
      `${BASE_URL}/api/audio-guides/location/${locationId}?lang=${lang}`
    );

    if (!response.ok) {
      console.log("Audio API error:", response.status);
      return;
    }

    const data = await response.json();

    // console.log("Audio API result:", data);

    // ✅ kiểm tra array rỗng
    if (!data || data.length === 0) {
      console.log("No audio found");
      return;
    }

    // ✅ tìm audio đúng ngôn ngữ
    const audio = data.find((item: any) => item.language === lang);

    if (!audio) {
      // console.log("No audio for language:", lang);
      return;
    }

    const audioUrl = BASE_URL + audio.audioUrl;

    // console.log("Playing audio:", audioUrl);

    // load audio
    player.replace({
      uri: audioUrl,
    });

    player.play();

    setIsPlaying(true);

  } catch (error) {

    console.log("Audio error:", error);

  } finally {

    setAudioLoading(false);

  }

};

  // PLAY / PAUSE
  const toggleAudio = () => {

    if (player.playing) {

      player.pause();
      setIsPlaying(false);

    } else {

      player.play();
      setIsPlaying(true);

    }

  };

  // FILTER LOCATION
  const filteredLocations = locations.filter((location) => {

    const matchFood = selectedFood
      ? location.locationId === selectedFood.locationId
      : true;

    const matchSearch = location.name
      ?.toLowerCase()
      .includes(searchText.toLowerCase());

    return matchFood && matchSearch;

  });

  return (

    <SafeAreaView style={{ flex: 1, backgroundColor: "#F5F5F5" }}>

      <ScrollView showsVerticalScrollIndicator={false}>

        <Header />

        {/* BANNER */}

        <Image
          source={{
            uri: "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
          }}
          style={styles.banner}
        />

        {/* CATEGORY */}

        <Text style={styles.sectionTitle}>
          {t.category}
        </Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ paddingLeft: 16 }}
        >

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

        {/* MAP */}

        <View style={styles.mapContainer}>

          <View style={styles.searchBox}>

            <TextInput
              placeholder={"search"}
              value={searchText}
              onChangeText={setSearchText}
              style={{ flex: 1 }}
            />

          </View>

          {loading ? (

            <ActivityIndicator size="large" style={{ marginTop: 40 }} />

          ) : (

            <MapView
              style={styles.map}
              initialRegion={{
                latitude: 10.742774,
                longitude: 106.699181,
                latitudeDelta: 0.01,
                longitudeDelta: 0.01,
              }}
            >

              {filteredLocations.map((item) => (

                <Marker
                  key={item.locationId.toString()}
                  coordinate={{
                    latitude: item.latitude,
                    longitude: item.longitude,
                  }}
                  title={item.name}
                  description={item.description}
                  onPress={() => {

                    setSelectedLocation(item);

                    // reset audio
                    player.pause();
                    setIsPlaying(false);

                  }}
                />

              ))}

            </MapView>

          )}

        </View>

        {/* INFO CARD */}

        {selectedLocation && selectedFood && (

          <View style={styles.infoCard}>

            {selectedFood.imageUrl ? (

              <Image
                source={{
                  uri: `${BASE_URL}${selectedFood.imageUrl}`,
                }}
                style={styles.infoImage}
              />

            ) : (

              <Text>No image</Text>

            )}

            <Text style={styles.infoTitle}>
              {selectedFood.name}
            </Text>

            <Text style={styles.infoDesc}>
              {selectedFood.description}
            </Text>

            {/* AUDIO */}

            <Pressable
            style={styles.audioButton}
            onPress={
              isPlaying
                ? toggleAudio
                : () => loadAndPlayAudio(selectedLocation.locationId)
            }
            disabled={audioLoading}
          >

            {audioLoading ? (
              <ActivityIndicator color="white" />
            ) : (
              <Ionicons
                name={isPlaying ? "pause-circle" : "play-circle"}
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

  banner: {
    width: "100%",
    height: 200,
    resizeMode: "cover",
  },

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

  activeCategory: {
    backgroundColor: "#FF3B30",
  },

  categoryText: {
    fontSize: 14,
  },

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

  map: {
    flex: 1,
  },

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
    elevation: 3,
  },

  infoCard: {
    backgroundColor: "white",
    margin: 16,
    borderRadius: 16,
    padding: 16,
    elevation: 4,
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

  audioText: {
    color: "white",
    fontWeight: "bold",
  },

});