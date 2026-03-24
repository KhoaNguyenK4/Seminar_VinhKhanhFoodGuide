import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useLanguage } from "../i18n/LanguageContext";

const LanguageScreen: React.FC = () => {
  const { lang, setLang } = useLanguage();

  const langs = [
  { code: "vi", label: "🇻🇳 Tiếng Việt" },
  { code: "en", label: "🇺🇸 English" },
  { code: "ja", label: "🇯🇵 Japanese" },
  { code: "ko", label: "🇰🇷 Korean" },
  { code: "fr", label: "🇫🇷 French" },
  { code: "zh", label: "🇨🇳 中文" },
  { code: "th", label: "🇹🇭 ไทย" },
] as const;

  return (
    <View style={styles.container}>
      {langs.map((l) => (
        <TouchableOpacity key={l.code} onPress={() => setLang(l.code)}>
          <Text style={[styles.item, lang === l.code && styles.active]}>
            {l.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

export default LanguageScreen;

const styles = StyleSheet.create({
  container: { marginTop: 50 },
  item: { padding: 16 },
  active: { color: "red", fontWeight: "bold" },
});