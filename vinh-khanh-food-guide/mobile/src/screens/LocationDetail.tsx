import {
  ScrollView,
  Text,
  View,
  Image,
  Pressable,
  StyleSheet,
  ActivityIndicator
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import MapView, { Marker } from "react-native-maps";
import { useState, useEffect } from "react";
import { Ionicons } from "@expo/vector-icons";
import { useAudioPlayer } from "expo-audio";
import { useNavigation } from "@react-navigation/native";

import { useLanguage } from "../i18n/LanguageContext";
import { getFoods } from "../api/food";

const BASE_URL = "http://10.0.2.2:8080";

export default function LocationDetail({ route }: any) {

  const navigation: any = useNavigation();
  const { location } = route.params;

  const { lang } = useLanguage();

  const [foods, setFoods] = useState<any[]>([]);
  const [loadingFoods, setLoadingFoods] = useState(true);

  const [isPlaying, setIsPlaying] = useState(false);
  const [audioLoading, setAudioLoading] = useState(false);

  const player = useAudioPlayer(null);

  useEffect(() => {
    fetchFoods();
  }, [lang]); // ✅ reload khi đổi ngôn ngữ

  const fetchFoods = async () => {

    try {

      setLoadingFoods(true);

      const data = await getFoods(lang); // ✅ dùng lang

      const filteredFoods = data.filter(
        (food: any) => food.locationId === location.locationId
      );

      setFoods(filteredFoods);

    } catch (error) {

      console.log("Food fetch error:", error);

    } finally {

      setLoadingFoods(false);

    }

  };

  const loadAndPlayAudio = async () => {

    try {

      setAudioLoading(true);

      const response = await fetch(
        `${BASE_URL}/api/audio-guides/location/${location.locationId}?lang=${lang}`
      );

      const data = await response.json();

      if (!data || data.length === 0) return;

      const audio = data.find((item: any) => item.language === lang);

      if (!audio) return;

      const audioUrl = `${BASE_URL}${audio.audioUrl}`;

      player.replace({ uri: audioUrl });
      player.play();

      setIsPlaying(true);

    } catch (error) {

      console.log("Audio error:", error);

    } finally {

      setAudioLoading(false);

    }

  };

  const toggleAudio = () => {

    if (player.playing) {
      player.pause();
      setIsPlaying(false);
    } else {
      player.play();
      setIsPlaying(true);
    }

  };

  return (

    <SafeAreaView style={{ flex: 1, backgroundColor: "#F5F5F5" }}>

      <ScrollView showsVerticalScrollIndicator={false}>

        {/* BACK BUTTON */}
        <Pressable
          style={styles.backButton}
          onPress={() => navigation.navigate("MainTabs")}
        >
          <Ionicons name="arrow-back" size={24} color="black" />
        </Pressable>

        {/* LOCATION NAME */}
        <Text style={styles.title}>
          {location.name}
        </Text>

        {/* DESCRIPTION */}
        <Text style={styles.description}>
          {location.description}
        </Text>

        {/* MAP */}
        <View style={styles.mapContainer}>

          <MapView
            style={styles.map}
            initialRegion={{
              latitude: location.latitude,
              longitude: location.longitude,
              latitudeDelta: 0.005,
              longitudeDelta: 0.005
            }}
          >

            <Marker
              coordinate={{
                latitude: location.latitude,
                longitude: location.longitude
              }}
              title={location.name}
              description={location.description}
            />

          </MapView>

        </View>

        {/* FOODS */}
        <Text style={styles.sectionTitle}>
          Foods
        </Text>

        {loadingFoods ? (

          <ActivityIndicator size="large" style={{ marginTop: 20 }} />

        ) : (

          foods.map((food: any) => {

            const imageUrl = food.imageUrl
              ? `${BASE_URL}${food.imageUrl}`
              : "https://via.placeholder.com/400";

            return (

              <View key={food.foodId} style={styles.foodCard}>

                <Image
                  source={{ uri: imageUrl }}
                  style={styles.foodImage}
                  resizeMode="cover"
                />

                <View style={styles.foodInfo}>

                  <Text style={styles.foodName}>
                    {food.name}
                  </Text>

                  <Text style={styles.foodDesc}>
                    {food.description}
                  </Text>

                </View>

              </View>

            )

          })

        )}

        {/* AUDIO BUTTON */}

        <Pressable
          style={styles.audioButton}
          onPress={isPlaying ? toggleAudio : loadAndPlayAudio}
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

      </ScrollView>

    </SafeAreaView>

  );

}

const styles = StyleSheet.create({

  backButton: {
    marginLeft: 16,
    marginTop: 10
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
    margin: 16
  },

  description: {
    marginHorizontal: 16,
    color: "#555"
  },

  mapContainer: {
    height: 250,
    margin: 16,
    borderRadius: 16,
    overflow: "hidden"
  },

  map: { flex: 1 },

  sectionTitle: {
    marginLeft: 16,
    marginTop: 10,
    fontSize: 18,
    fontWeight: "bold"
  },

  foodCard: {
    backgroundColor: "white",
    marginHorizontal: 16,
    marginTop: 12,
    borderRadius: 16,
    overflow: "hidden",
    elevation: 3
  },

  foodImage: {
    width: "100%",
    height: 180
  },

  foodInfo: {
    padding: 12
  },

  foodName: {
    fontWeight: "bold",
    fontSize: 16
  },

  foodDesc: {
    marginTop: 6,
    color: "#666"
  },

  audioButton: {
    margin: 16,
    backgroundColor: "#FF3B30",
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center"
  }

});