import { View, Text, Image, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { playGuide } from '../services/audioGuide';
import { useLanguage } from '../i18n/LanguageContext';

interface Props {
  title: string;
  desc: string;
  audioText: string;
}

export default function CategoryCard({ title, desc, audioText }: Props) {
  const { lang } = useLanguage();

  return (
    <View style={styles.card}>
      <Image
        source={{ uri: 'https://i.imgur.com/5Aqgz7o.jpg' }}
        style={styles.image}
      />

      <View style={{ flex: 1 }}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.desc}>{desc}</Text>
        <Text style={styles.address}>
          <Ionicons name="location-outline" size={12} /> Số 15, Phố Vĩnh Khánh
        </Text>
      </View>

      <Pressable onPress={() => playGuide(audioText, lang)}>
        <Ionicons name="volume-high" size={20} color="#FF7A00" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 12,
    padding: 10,
    elevation: 3,
  },
  image: {
    width: 70,
    height: 70,
    borderRadius: 10,
    marginRight: 10,
  },
  title: { fontWeight: '700' },
  desc: { fontSize: 12, color: '#666' },
  address: { fontSize: 11, color: '#999', marginTop: 4 },
});