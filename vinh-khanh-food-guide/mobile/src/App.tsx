import { NavigationContainer } from '@react-navigation/native';
import BottomTabs from './components/BottomTab';
import { LanguageProvider } from './i18n/LanguageContext';

export default function App() {
  return (
    <LanguageProvider>
      <NavigationContainer>
        <BottomTabs />
      </NavigationContainer>
    </LanguageProvider>
  );
}