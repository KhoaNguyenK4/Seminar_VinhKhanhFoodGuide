import {
  ScrollView,
  Text,
  View,
  Image,
  Pressable,
  StyleSheet,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MapView, { Marker } from 'react-native-maps';
import { useState } from 'react';
import Header from '../components/Header';
import { useLanguage } from '../i18n/LanguageContext';

export default function HomeScreen() {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('Việt Nam');

  const categories = [
    { name: 'Nhật Bản', image: 'https://images.unsplash.com/photo-1553621042-f6e147245754' },
    { name: 'Hàn Quốc', image: 'https://images.unsplash.com/photo-1604908177522-402c8d9f3e2d' },
    { name: 'Việt Nam', image: 'https://images.unsplash.com/photo-1604909053196-11f6b6fa11a1' },
    { name: 'Thái Lan', image: 'https://images.unsplash.com/photo-1559847844-5315695dadae' },
  ];

  // 🔥 Danh sách nhà hàng có category
  const restaurants = [
    // Nhật
    {
      id: 1,
      name: 'Sushi Tokyo',
      category: 'Nhật Bản',
      latitude: 10.762622,
      longitude: 106.660172,
    },
    {
      id: 2,
      name: 'Ramen Ichiban',
      category: 'Nhật Bản',
      latitude: 10.764,
      longitude: 106.662,
    },

    // Hàn
    {
      id: 3,
      name: 'Kimchi House',
      category: 'Hàn Quốc',
      latitude: 10.7605,
      longitude: 106.659,
    },

    // Việt
    {
      id: 4,
      name: 'Bún Bò Huế 24h',
      category: 'Việt Nam',
      latitude: 10.761,
      longitude: 106.665,
    },

    // Thái
    {
      id: 5,
      name: 'Thai Express',
      category: 'Thái Lan',
      latitude: 10.758,
      longitude: 106.663,
    },
  ];

  // 🔥 Filter theo category
  const filteredRestaurants = restaurants.filter(
    (item) => item.category === selectedCategory
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#F5F5F5' }}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Header />

        {/* BANNER */}
        <Image
          source={{
            uri: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836',
          }}
          style={styles.banner}
        />

        {/* DANH MỤC */}
        <Text style={styles.sectionTitle}>{t?.category}</Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ paddingLeft: 16 }}
        >
          {categories.map((item) => {
            const isActive = selectedCategory === item.name;

            return (
              <Pressable
                key={item.name}
                style={styles.categoryItem}
                onPress={() => setSelectedCategory(item.name)}
              >
                <Image
                  source={{ uri: item.image }}
                  style={[
                    styles.categoryImage,
                    isActive && { borderWidth: 3, borderColor: '#FF3B30' },
                  ]}
                />
                <Text
                  style={[
                    styles.categoryText,
                    isActive && { color: '#FF3B30', fontWeight: '700' },
                  ]}
                >
                  {item.name}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {/* MAP */}
        <View style={styles.mapContainer}>
          <View style={styles.searchBox}>
            <TextInput placeholder="Tìm nhà hàng..." style={{ flex: 1 }} />
          </View>

          <MapView
            style={styles.map}
            initialRegion={{
              latitude: 10.762622,
              longitude: 106.660172,
              latitudeDelta: 0.02,
              longitudeDelta: 0.02,
            }}
          >
            {filteredRestaurants.map((item) => (
              <Marker
                key={item.id}
                coordinate={{
                  latitude: item.latitude,
                  longitude: item.longitude,
                }}
                title={item.name}
              />
            ))}
          </MapView>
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
    alignItems: 'center',
    marginRight: 16,
    marginTop: 12,
  },

  categoryImage: {
    width: 70,
    height: 70,
    borderRadius: 35,
  },

  categoryText: {
    marginTop: 6,
    fontSize: 12,
  },

  mapContainer: {
    height: 320,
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