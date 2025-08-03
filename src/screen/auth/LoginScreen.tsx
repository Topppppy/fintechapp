import { supabase } from '@/lib/supabase';
import Breaker from '@/src/component/Breaker';
import Button from '@/src/component/Button';
import ButtonOutline from '@/src/component/ButtonOutline';
import { AntDesign } from '@expo/vector-icons';
import { NavigationProp, useNavigation } from '@react-navigation/native';

import { useUserStore } from '@/store/UserStore';
import React, { useState } from 'react';
import { ActivityIndicator, Alert, Dimensions, Text, View } from 'react-native';
import { Pressable, TextInput } from 'react-native-gesture-handler';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { AuthNavigationType } from '@/types/Navigation';

const {width, height} = Dimensions.get("window")
const LoginScreen = () => {

  const [email, setEmail] = useState("");
  const  [password , setPassword] = useState("");
  const  [isLoading, setIsLoading ] = useState(false);
  const {setUser, setSession} = useUserStore();
  const { navigate: navigateAuth}: NavigationProp<AuthNavigationType> = useNavigation();

async function signInWithEmail() {
  setIsLoading(true);

try {
  const {data,error} = await supabase.auth.signInWithPassword({
  email: email,
  password: password,
})
if(error) {
  setIsLoading(false);
  Alert.alert(error.message)
}

if (data.session && data.user) 
 setSession(data.session)
 setUser(data.user)
  
} catch (error) {
  console.log(error)
}




}



  return (
    <View className='flex-1'>
{
  isLoading && (
    <View className="absolute z-50 h-full   w-full justify-center items-center"> 
    <View className='h-full w-full justify-center items-center  bg-black/50 opacity-[0.50]'>
</View>
    <View className='absolute'>
  <ActivityIndicator size="large" color="white" />
    </View>
    </View>
  )
}
<View className="justify-center items-center relative flex-1">
  <View className=" justify-center w-full px-4 space-y-6"
  style ={{
    height: height * 0.75
  }}
  >
    {/* WelCome Text */}
    <Animated.View 
      entering ={FadeInDown.duration(100).springify()}
    className=" justify-center items-center"
 
    >
      <Text className='text-neutral-800 text-2xl leading-[60px]'
      style={{
        fontFamily: "PlusJakartaSansBold"
      }}
      >
   Welcome Back,User
      </Text>
      <Text className="text-neutral-500 text-sm font-medium">
        Welcome back! Please enter your details.
      </Text>
      
    </Animated.View>


    {/* Email And Password TEXT INPUT */}
<Animated.View 
className="py-8 space-y-8"
entering={FadeInDown.duration(100).delay(200).springify()}
>
{/* EMail */}
<View className='border-2 border-gray-400 rounded-lg mb-8'>
<TextInput 
className="p-4"
onChangeText={(text) => setEmail(text)}
value={email}
placeholder="Email"
autoCapitalize="none"
/>
</View>

{/* Password */}
<View className='border-2 border-gray-400 rounded-lg'>
<TextInput 
className="p-4"
onChangeText={(text) => setPassword(text)}
value={password}
placeholder="Password"
autoCapitalize="none"
// secureTextEntry={true} 
/>
</View>



</Animated.View>


{/* Login Button */}

<Animated.View 
className="w-full justify-start"
entering={FadeInDown.duration(100).delay(300).springify()}
>
<View className='pb-6'>
<Button title={"Login"} action={() => signInWithEmail()} />
</View>
</Animated.View>

   {/* Breaker line */}
  <Breaker />

{/*3rd Party an account */}

<View className="w-full justify-normal">
  <Animated.View 
entering={FadeInDown.duration(100).delay(600).springify()}
className="pb-4"
>
  <ButtonOutline title="Continue with Google">
    <AntDesign name="google" size={20} color="gray"/>
    
    </ButtonOutline> 
  
  </ Animated.View>
</View>

{/* Don't have an account */}
<Animated.View 
className="flex-row justify-between items-center"
entering={FadeInDown.duration(100).delay(700).springify()}
>
<Text className="text-neutral-500 text-lg font-medium leading-[30px] text-center"
style={{
  fontFamily:"plusJakartaSansMedium"
}}
>Don't have an Account ?{""}</Text>
<Pressable 
onPress={()=> navigateAuth("Register")}
>
<Text
style={{
  fontFamily:"plusJakartaSansBold"
}}
className="text-neutral-800 text-lg leading-[38px] text-center font-medium"
>Register</Text>
</Pressable>
</Animated.View>

</View>
</View>
</View>
  )
}

export default LoginScreen