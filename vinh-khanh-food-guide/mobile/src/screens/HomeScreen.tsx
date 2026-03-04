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
import Header from '../components/Header';
import { useLanguage } from '../i18n/LanguageContext';
import { getLocations } from '../api/location';
import { getFoods } from '../api/food';
import { Location } from '../types/Location';
import { Food } from '../types/Food';

export default function HomeScreen() {
  const { t } = useLanguage();

  const [locations, setLocations] = useState<Location[]>([]);
  const [foods, setFoods] = useState<Food[]>([]);
  const [selectedFood, setSelectedFood] = useState<Food | null>(null);
  const [loading, setLoading] = useState(true);
  const [searchText, setSearchText] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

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
      console.log('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  // 🔥 Lọc location theo food được chọn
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
                />
              ))}
            </MapView>
          )}
        </View>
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
});