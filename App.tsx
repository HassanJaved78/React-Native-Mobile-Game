import { StatusBar, StyleSheet, useColorScheme, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import MemoryMatchScreen from './src/screens/MemoryMatchScreen';

import {
  NativeAnimationApiX,
  NativeAnimationApiXY,
} from './src/components/AnimatedApi/NativeAnimationApi';
import Interpolation from './src/components/AnimatedApi/Interpolation';

function AppContent() {
  return (
    <SafeAreaView style={styles.container}>
      {/* <NativeAnimationApiXY /> */}
      {/* <Interpolation /> */}
      <MemoryMatchScreen />
    </SafeAreaView>
  );
}

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: 'transparent',
  },
});

export default App;
