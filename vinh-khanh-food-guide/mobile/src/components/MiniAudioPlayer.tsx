import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAudio } from '../context/AudioContext';

export default function MiniAudioPlayer() {
  const { isPlaying, pauseAudio, currentTitle } = useAudio();

  if (!currentTitle) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🔊 {currentTitle}</Text>

      <Pressable onPress={pauseAudio}>
        <Ionicons
          name={isPlaying ? 'pause' : 'play'}
          size={24}
          color="black"
        />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 70,
    left: 16,
    right: 16,
    backgroundColor: 'white',
    padding: 12,
    borderRadius: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 8,
  },
  title: {
    fontWeight: '600',
    flex: 1,
  },
});