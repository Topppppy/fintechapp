import { FontAwesome } from '@expo/vector-icons';
import * as Font from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect, useState } from 'react';

export default function useCachedResources() {
  const [isLoadingComplete, setIsLoadingComplete] = useState(false);

  useEffect(() => {
    async function loadResourcesAndDataAsync() {
      try {
        await SplashScreen.preventAutoHideAsync();

        await Font.loadAsync({
          PlusJakartaSans: require('../assets/fonts/PlusJakartaSans-Regular.ttf'),
          PlusJakartaSansExtrabold: require('../assets/fonts/PlusJakartaSans-ExtraBold.ttf'),
          PlusJakartaSansBold: require('../assets/fonts/PlusJakartaSans-Bold.ttf'),
          PlusJakartaSansBoldItalic: require('../assets/fonts/PlusJakartaSans-BoldItalic.ttf'),
          PlusJakartaSansMedium: require('../assets/fonts/PlusJakartaSans-Medium.ttf'),
          PlusJakartaSansMediumItalic: require('../assets/fonts/PlusJakartaSans-MediumItalic.ttf'),
          ...FontAwesome.font,
        });
      } catch (error) {
        console.warn('Error loading fonts:', error);
      } finally {
        setIsLoadingComplete(true);
        await SplashScreen.hideAsync();
      }
    }

    loadResourcesAndDataAsync();
  }, []);

  return isLoadingComplete;
}
