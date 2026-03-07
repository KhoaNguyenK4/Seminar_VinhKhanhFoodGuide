import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useLanguage } from '../i18n/LanguageContext';

export default function LanguageScreen() {

  const { setLang, lang } = useLanguage();

  const langs = [
    { code: 'vi', label: '🇻🇳 Tiếng Việt' },
    { code: 'en', label: '🇺🇸 English' },
  ];

  return (

    <View style={styles.box}>

      {langs.map(l => (

        <TouchableOpacity
          key={l.code}
          onPress={() => setLang(l.code as any)}
        >

          <Text
            style={[
              styles.item,
              lang === l.code && styles.active
            ]}
          >
            {l.label}
          </Text>

        </TouchableOpacity>

      ))}

    </View>

  );

}

const styles = StyleSheet.create({

  box: {
    marginTop: 50,
    marginHorizontal: 20,
    backgroundColor: '#fff',
    borderRadius: 14,
    elevation: 4,
  },

  item: {
    padding: 14,
    borderBottomWidth: 0.5,
    borderColor: '#eee',
  },

  active: {
    color: '#ff6b00',
    fontWeight: 'bold',
  },

});