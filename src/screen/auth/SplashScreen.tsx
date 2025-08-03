import { NavigationProp, useNavigation } from "@react-navigation/native";
import { Image } from "expo-image";
import { StatusBar } from 'expo-status-bar';
import { useColorScheme } from "nativewind";
import React, { useEffect } from 'react';
import { Text, View } from 'react-native';
import Animated, { FadeInRight } from 'react-native-reanimated';
import { SafeAreaView } from "react-native-safe-area-context";


const SplashScreen = ()=> {
  const {colorScheme, toggleColorScheme } = useColorScheme();
  const {navigate}: NavigationProp<SplashNavigationType> = useNavigation();
const blurhash = "L5H2EC=PM+yV0g-mq.wG9c010J}I";


useEffect(() => {
  const timeout = setTimeout(() => {
    navigate("Welcome"); 
  }, 2000); 

  return () => clearTimeout(timeout); 
}, []);

    return (
      <SafeAreaView className='flex-1 justify-center items-center bg-white'>
      <StatusBar style='auto' />
        <View className="w-full items-center px-4">

          <Animated.View
          className="flex-row justify-center items-center"
          entering={FadeInRight.duration(100).springify()}
          >
          <View className="pr-2">
            <View className="w-20 h-20 overflow-hidden">
   <Image 
  source={require("../../../assets/images/logo.png")}
    style={{ width: 80, height: 80 }}
  placeholder={blurhash}
  contentFit="cover"
  transition={1000}
  className="w-full h-full flex-1"
/>

            </View>
            </View> 
          </Animated.View>
             <Animated.View
            className="flex-row justify-center items-center" 
              entering={FadeInRight.duration(100).delay(200).springify()}
             >
            <Text className="text-neutral-600 text-3xl leading-[60px] pl-1"
            style ={{
              fontFamily:"PlusJakartaSans",
            }}
            >STACKS</Text>
              <Text className="text-[#31aca3] text-3xl leading-[60px] pl-1"
                style ={{
              fontFamily:"PlusJakartaBoldItalic",
            }}
              >
                CRYPTO
                </Text>
          </Animated.View>

        </View>
       </SafeAreaView >
    )
  }


export default SplashScreen