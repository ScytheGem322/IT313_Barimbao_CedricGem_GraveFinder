import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useColorScheme } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { AnimatedSplashOverlay } from '@/components/animated-icon';
import { GraveFinderProvider, useGraveFinder } from '@/context/gravefinder-context';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <GraveFinderProvider>
        <RootNavigator />
      </GraveFinderProvider>
    </GestureHandlerRootView>
  );
}

function RootNavigator() {
  const { settings } = useGraveFinder();
  const systemColorScheme = useColorScheme();
  const colorScheme = settings.appearance === 'system' ? systemColorScheme : settings.appearance;
  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <AnimatedSplashOverlay />
      <Stack screenOptions={{ headerShown: false }} />
    </ThemeProvider>
  );
}
