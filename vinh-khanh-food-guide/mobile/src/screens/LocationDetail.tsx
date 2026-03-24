import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  Pressable,
} from "react-native";
import MapView, { Marker } from "react-native-maps";
import Tts from "react-native-tts";
import { Ionicons } from "@expo/vector-icons";

import { useLanguage } from "../i18n/LanguageContext";
import { getFoods } from "../api/food";

const BASE_URL = "http://10.0.2.2:8080";

// TYPE
interface Location {
  locationId: number;
  name: string;
  description: string;
  latitude: number;
  longitude: number;
}

interface Food {
  foodId: number;
  name: string;
  imageUrl: string;
  locationId: number;
}

interface Props {
  route: {
    params: {
      location: Location;
    };
  };
}

const LocationDetail: React.FC<Props> = ({ route }) => {
  const { location } = route.params;
  const { lang } = useLanguage();

  const [foods, setFoods] = useState<Food[]>([]);

  useEffect(() => {
    fetchFoods();
  }, [lang]);

  const fetchFoods = async () => {
    const data = await getFoods(lang);
    setFoods(
  (data as Food[]).filter((f) => f.locationId === location.locationId)
);
  };

  const speak = () => {
    Tts.stop();
    Tts.setDefaultLanguage(lang);
    Tts.speak(location.description);
  };

  return (
    <ScrollView>
      <Text style={styles.title}>{location.name}</Text>
      <Text>{location.description}</Text>

      <MapView style={styles.map}>
        <Marker coordinate={{ latitude: location.latitude, longitude: location.longitude }} />
      </MapView>

      {foods.map((f) => (
        <View key={f.foodId}>
          <Image source={{ uri: BASE_URL + f.imageUrl }} style={styles.img} />
          <Text>{f.name}</Text>
        </View>
      ))}

      <Pressable style={styles.btn} onPress={speak}>
        <Ionicons name="volume-high" size={24} color="#fff" />
      </Pressable>
    </ScrollView>
  );
};

export default LocationDetail;

const styles = StyleSheet.create({
  title: { fontSize: 20, fontWeight: "bold", margin: 16 },
  map: { height: 200, margin: 16 },
  img: { height: 120 },
  btn: { margin: 16, backgroundColor: "red", padding: 10 },
});