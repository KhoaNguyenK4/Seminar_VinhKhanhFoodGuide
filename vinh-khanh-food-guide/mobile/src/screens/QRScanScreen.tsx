import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  Alert,
  Pressable,
  Image,
} from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import MapView, { Marker } from "react-native-maps";

import * as Speech from "expo-speech";
import { useLanguage } from "../i18n/LanguageContext";
import { getFoods } from "../api/food";
import { voiceMap } from "../i18n/translations";
import { Ionicons } from "@expo/vector-icons";

const BASE_URL = "http://10.0.2.2:8080";

export default function QRScannerScreen() {
  const { lang } = useLanguage();

  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);

  const [selectedLocation, setSelectedLocation] = useState<any>(null);
  const [selectedFood, setSelectedFood] = useState<any>(null);
  const [foods, setFoods] = useState<any[]>([]);

  const [loading, setLoading] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioLoading, setAudioLoading] = useState(false);

  const [region, setRegion] = useState({
    latitude: 10.742774,
    longitude: 106.699181,
    latitudeDelta: 0.01,
    longitudeDelta: 0.01,
  });

  useEffect(() => {
    if (!permission) return;
    if (!permission.granted) {
      requestPermission();
    }
  }, [permission]);

  // 🔥 load foods theo lang (GIỐNG HOME)
  useEffect(() => {
    const loadFoods = async () => {
      const data = await getFoods(lang);
      setFoods(data);
    };
    loadFoods();
  }, [lang]);

  // 🔥 scan QR
  const handleBarCodeScanned = async ({ data }: any) => {
    setScanned(true);
    setLoading(true);

    try {
      const res = await fetch(`${BASE_URL}/api/qr-scan`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          qrValue: data,
          lang: lang,
        }),
      });

      const location = await res.json();
      setSelectedLocation(location);

      // 🎯 tìm food theo locationId (QUAN TRỌNG)
      const food = foods.find(
        (f) => f.locationId === location.locationId
      );

      setSelectedFood(food);

      setRegion({
        latitude: location.latitude,
        longitude: location.longitude,
        latitudeDelta: 0.005,
        longitudeDelta: 0.005,
      });

      // 🔊 auto speak giống Home
      speakLocation(location, food);
    } catch (err) {
      Alert.alert("Error", "Cannot connect to server");
      setScanned(false);
    } finally {
      setLoading(false);
    }
  };

  // 🔊 giống HomeScreen
  const speakLocation = (item: any, food?: any) => {
    const text =
      food?.description ||
      item?.description ||
      item?.name;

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

  const getImageUri = (url?: string) =>
    url?.startsWith("http") ? url : `${BASE_URL}${url}`;

  const resetScan = () => {
    Speech.stop();
    setSelectedLocation(null);
    setSelectedFood(null);
    setScanned(false);
    setIsPlaying(false);
  };

  if (!permission) return <Text>Loading...</Text>;

  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text>Need camera permission</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      {!selectedLocation && (
        <CameraView
          style={StyleSheet.absoluteFillObject}
          barcodeScannerSettings={{ barcodeTypes: ["qr"] }}
          onBarcodeScanned={
            scanned ? undefined : handleBarCodeScanned
          }
        />
      )}

      {loading && (
        <View style={styles.center}>
          <ActivityIndicator size="large" />
        </View>
      )}

      {selectedLocation && (
        <>
          {/* MAP */}
          <View style={styles.mapContainer}>
            <MapView style={styles.map} region={region}>
              <Marker
                coordinate={{
                  latitude: selectedLocation.latitude,
                  longitude: selectedLocation.longitude,
                }}
                title={selectedLocation.name}
                pinColor="red"
              />
            </MapView>
          </View>

          {/* INFO GIỐNG HOME */}
          {selectedFood && (
            <View style={styles.infoCard}>
              <Image
                source={{
                  uri: getImageUri(selectedFood.imageUrl),
                }}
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

              <Pressable
                style={styles.resetButton}
                onPress={resetScan}
              >
                <Text style={{ color: "white" }}>
                  Scan Again
                </Text>
              </Pressable>
            </View>
          )}
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  mapContainer: {
    height: 300,
    margin: 16,
    borderRadius: 16,
    overflow: "hidden",
  },

  map: {
    flex: 1,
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

  resetButton: {
    marginTop: 10,
    backgroundColor: "#333",
    padding: 10,
    borderRadius: 10,
    alignItems: "center",
  },
});