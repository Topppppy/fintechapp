import { AntDesign } from '@expo/vector-icons';
import { NavigationProp, useNavigation } from "@react-navigation/native";
import { Image } from 'expo-image';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { View } from 'react-native';
import Animated, { FadeInDown, FadeInRight } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import Breaker from '../../component/Breaker';
import Button from '../../component/Button';
import ButtonOutline from '../../component/ButtonOutline';



const  WelcomeScreen =()=> {

  const {navigate: navigateAuth}: NavigationProp<AuthNavigationType> = useNavigation();

   
   const blurhash = "L5H2EC=PM+yV0g-mq.wG9c010J}I";
    return (
      <SafeAreaView className='flex-1 justify-between items-center bg-white'>
       <StatusBar style= "auto" />
       <View className=" w-full px-4 items-center justify-center space-x-6 h-full">
        {/*Logo and Brand */}
        <View className="w-full px-4 items-center mb-6">
          <Animated.View 
          entering={FadeInRight.duration(100).springify()}
          className="flex-row justify-center items-center"
          >
            <View>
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
        </View>
       {/* WELCOME*/}
       <View className="justify-center items-center mb-6 ">

        <Animated.Text 
      entering ={FadeInDown.duration(100).delay(100).springify()}
        className="text-neutral-800 text-3xl font-bold leading-[60px]"
        style ={{
          fontFamily:"PlusJakartaSansExtrabold"
        }}
        >
          Welcome
        </Animated.Text>

       </View>
       {/* Login and Sign Up button */}
     <View className='w-full justify-start'>
      <Animated.View 
      entering={FadeInDown.duration(100).delay(300).springify()
      }
      className="pb-8"
      >
      <Button title="Login" action={() => navigateAuth("Login")} />
      </Animated.View>
         <Animated.View 
      entering={FadeInDown.duration(100).delay(400).springify()
      }
      className="pb-6"
      >
       <ButtonOutline title="Sign Up" action={()=> navigateAuth("Register")}/> 
      </Animated.View>

     </View>

   {/* Breaker line */}
  <Breaker />

{/* 3rd party Auth*/}
<View className="w-full justify-normal">
  <Animated.View 
entering={FadeInDown.duration(100).delay(600).springify()}
className="pb-4"
>
  <ButtonOutline title="Continue with Google">
    <AntDesign name="google" size={20} color="gray"/>
    
    </ButtonOutline> 
  
  </ Animated.View>

<Animated.View 
entering={FadeInDown.duration(100).delay(700).springify()}
className="border border-white p-4"
>
  <ButtonOutline title="Continue with Apple">
    <AntDesign name="apple1" size={20} color="gray"/>
    
    </ButtonOutline> 
  
  </ Animated.View>
  
   </View>

       </View>
    </SafeAreaView>
    )
  }


export default WelcomeScreen