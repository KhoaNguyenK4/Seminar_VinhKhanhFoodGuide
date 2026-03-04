import {
  ScrollView,
  Text,
  View,
  Image,
  Pressable,
  StyleSheet,
  TextInput,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MapView, { Marker } from 'react-native-maps';
import { useState, useEffect } from 'react';
import { Audio } from 'expo-av';
import Header from '../components/Header';
import { useLanguage } from '../i18n/LanguageContext';
import { getLocations } from '../api/location';
import { getFoods } from '../api/food';

const BASE_URL = 'http://10.0.2.2:8080'; // 🔥 sửa IP thật

export default function HomeScreen() {
  const { t, lang } = useLanguage();

  const [locations, setLocations] = useState<any[]>([]);
  const [foods, setFoods] = useState<any[]>([]);
  const [selectedFood, setSelectedFood] = useState<any | null>(null);
  const [selectedLocation, setSelectedLocation] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [searchText, setSearchText] = useState('');

  const [sound, setSound] = useState<Audio.Sound | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioLoading, setAudioLoading] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    return () => {
      if (sound) {
        sound.unloadAsync();
      }
    };
  }, [sound]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const locationData = await getLocations();
      const foodData = await getFoods();

      setLocations(locationData);
      setFoods(foodData);

      if (foodData.length > 0) {
        setSelectedFood(foodData[0]);
      }
    } catch (error) {
      console.log('Fetch error:', error);
    } finally {
      setLoading(false);
    }
  };

  // 🎧 LOAD & PLAY AUDIO
  const loadAndPlayAudio = async (locationId: number) => {
    try {
      setAudioLoading(true);

      if (sound) {
        await sound.unloadAsync();
        setSound(null);
      }

      const response = await fetch(
        `${BASE_URL}/api/audio-guides/location/${locationId}/language/${lang}`
      );

      const data = await response.json();

      if (!data.audioUrl) return;

      const { sound: newSound } = await Audio.Sound.createAsync({
        uri: BASE_URL + data.audioUrl,
      });

      setSound(newSound);
      setIsPlaying(true);

      await newSound.playAsync();

      newSound.setOnPlaybackStatusUpdate((status: any) => {
        if (status.isLoaded && status.didJustFinish) {
          setIsPlaying(false);
        }
      });
    } catch (error) {
      console.log('Audio error:', error);
    } finally {
      setAudioLoading(false);
    }
  };

  // ⏸ PAUSE / RESUME
  const toggleAudio = async () => {
    if (!sound) return;

    const status: any = await sound.getStatusAsync();

    if (status.isLoaded) {
      if (status.isPlaying) {
        await sound.pauseAsync();
        setIsPlaying(false);
      } else {
        await sound.playAsync();
        setIsPlaying(true);
      }
    }
  };

  // 🔎 FILTER
  const filteredLocations = locations.filter((location) => {
    const matchFood = selectedFood
      ? location.locationId === selectedFood.locationId
      : true;

    const matchSearch = location.name
      .toLowerCase()
      .includes(searchText.toLowerCase());

    return matchFood && matchSearch;
  });

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#F5F5F5' }}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Header />

        <Image
          source={{
            uri: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836',
          }}
          style={styles.banner}
        />

        <Text style={styles.sectionTitle}>
          {t?.category || 'Món ăn'}
        </Text>

        {/* FOOD LIST */}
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
              placeholder="Tìm nhà hàng..."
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
                    loadAndPlayAudio(item.locationId);
                  }}
                />
              ))}
            </MapView>
          )}
        </View>

        {/* INFO CARD */}
{selectedLocation && (
  <View style={styles.infoCard}>

          {/* IMAGE */}
          {selectedFood && selectedFood.imageUrl ? (
            <Image
              source={{
                uri: `${BASE_URL.replace(/\/$/, "")}${selectedFood.imageUrl}`
              }}
              style={styles.infoImage}
              resizeMode="cover"
            />
          ) : (
            <Text>Không có ảnh</Text>
          )}

          <Text style={styles.infoTitle}>
            {selectedLocation.name}
          </Text>

          <Text style={styles.infoDesc}>
            {selectedLocation.description}
          </Text>

            {/* AUDIO BUTTON */}
            <Pressable
              style={styles.audioButton}
              onPress={
                isPlaying
                  ? toggleAudio
                  : () =>
                      loadAndPlayAudio(selectedLocation.locationId)
              }
              disabled={audioLoading}
            >
              {audioLoading ? (
                <ActivityIndicator color="white" />
              ) : (
                <Text style={styles.audioText}>
                  {isPlaying
                    ? '⏸ Tạm dừng'
                    : '🎧 Nghe thuyết minh'}
                </Text>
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
    width: '100%',
    height: 200,
    resizeMode: 'cover',
  },
  sectionTitle: {
    marginLeft: 16,
    marginTop: 12,
    fontWeight: '700',
    fontSize: 16,
  },
  categoryItem: {
    marginRight: 12,
    marginTop: 12,
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#EAEAEA',
    borderRadius: 20,
  },
  activeCategory: {
    backgroundColor: '#FF3B30',
  },
  categoryText: {
    fontSize: 14,
  },
  activeCategoryText: {
    color: 'white',
    fontWeight: '700',
  },
  mapContainer: {
    height: 350,
    marginTop: 16,
    borderRadius: 20,
    overflow: 'hidden',
    marginHorizontal: 16,
  },
  map: {
    flex: 1,
  },
  searchBox: {
    position: 'absolute',
    top: 10,
    left: 10,
    right: 10,
    backgroundColor: 'white',
    borderRadius: 30,
    paddingHorizontal: 16,
    paddingVertical: 8,
    zIndex: 1,
    elevation: 3,
  },
  infoCard: {
    backgroundColor: 'white',
    margin: 16,
    borderRadius: 16,
    padding: 16,
    elevation: 4,
  },
  infoImage: {
    width: '100%',
    height: 150,
    borderRadius: 12,
    marginBottom: 8,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  infoDesc: {
    marginTop: 4,
    color: '#666',
  },
  audioButton: {
    marginTop: 12,
    backgroundColor: '#FF3B30',
    paddingVertical: 10,
    borderRadius: 12,
    alignItems: 'center',
  },
  audioText: {
    color: 'white',
    fontWeight: 'bold',
  },
});