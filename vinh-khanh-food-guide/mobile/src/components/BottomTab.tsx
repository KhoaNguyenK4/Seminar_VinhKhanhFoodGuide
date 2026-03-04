import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/HomeScreen';
import LanguageScreen from '../screens/LanguageScreen';
import { Ionicons } from '@expo/vector-icons';
import { useLanguage } from '../i18n/LanguageContext';

const Tab = createBottomTabNavigator();

export default function BottomTabs() {
  const { t, lang } = useLanguage();

  return (
    <Tab.Navigator
      key={lang} // 🔥 QUAN TRỌNG: re-render khi đổi ngôn ngữ
      screenOptions={{ headerShown: false }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          title: t.home,
          tabBarIcon: ({ color }) => (
            <Ionicons name="home" color={color} size={22} />
          ),
        }}
      />
      <Tab.Screen
        name="Lang"
        component={LanguageScreen}
        options={{
          title: t.lang,
          tabBarIcon: ({ color }) => (
            <Ionicons name="globe" color={color} size={22} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}