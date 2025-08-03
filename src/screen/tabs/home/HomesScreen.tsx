import useSupaBaseAuth from '@/hooks/useSupaBase';
import { supabase } from '@/lib/supabase';
import Avatar from '@/src/component/Avatar';
import { useUserStore } from '@/store/UserStore';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { useQuery } from '@tanstack/react-query';
import { Image } from 'expo-image';
import numeral from "numeral";
import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, ScrollView, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FetchAllCoins } from '../../../../utils/creptoapi';




//const AnimatedFlatList = Animated.createAnimatedComponent(FlatList);
//const AnimatedScrollView = Animated.createAnimatedComponent(ScrollView);




interface Coin {
  uuid: string;
  name:string;
  symbol: string;
  iconUrl: string;
  price: string;
  change: number;
  marketCap: string;
}

 const blurhash = "L5H2EC=PM+yV0g-mq.wG9c010J}I";

const HomesScreen = () => {
   const [avatarUrl, setAvatarUrl] = useState("");
  const [username, setUsername] = useState("");
  const [loading, setLoading] = useState(false);

const { session } = useUserStore(); 
  const { getUserProfile } = useSupaBaseAuth();

  async function HandleGetProfile() {
    setLoading(true);
    try {
      const { data, error, status } = await getUserProfile();

      if (error && status !== 406) {
        throw error;
      }

      if (data) {
        setUsername(data.username || "");
        setAvatarUrl(data.avatar_url || "");
      }
    } catch (error) {
      console.log('Error fetching profile:', error);
    } finally {
      setLoading(false);
    }
  }

  useFocusEffect(
    useCallback(() => {
      if (session) {
        HandleGetProfile();
      }
    }, [session])
  );
 useEffect(() => {
    async function fetchProfiles() {
      try {
        const { data, error } = await supabase.from('users').select('*') 

        if (error) {
          console.log('❌ Supabase Error:', error)
        } else {
          console.log('✅ Supabase Data:', data)
        }
      } catch (err) {
        console.log('❌ Network Error:', err)
      }
    }

    fetchProfiles()
  }, [])
const navigation = useNavigation<any>();


  const {data: CoinsData, isLoading: IsAllCoinsLoading} = useQuery ({
      queryKey: ["allCoins"],
      queryFn: FetchAllCoins
  })
const renderItem = ({ item, index }: { item: Coin; index: number }) => {
  return (
    <Pressable className="w-full flex-row py-4 items-center"
  onPress={() => navigation.navigate("CoinDetails", { coinUuid: item.uuid })}


>
      <Animated.View
        entering={FadeInDown.duration(100).delay(index * 200).springify()}
        className="w-full flex-row items-center"
      >
        {/* Icon with price under it */}
        <View className="w-[16%] items-center">
          <Image
            source={{ uri: item.iconUrl }}
            contentFit="cover"
            transition={300}
            style={{ width: 40, height: 40 }}
          />
          </View>

        {/* Name and symbol */}
        <View className="w-[45%] pl-2 justify-center">
          <Text className="font-bold text-base">{item.name}</Text>
          <Text className="text-xs text-neutral-500 mt-1">
            {numeral(parseFloat(item?.price)).format("$0.0a")}
              <Text
            className={`font-medium text-sm ${
              item.change < 0
                ? "text-red-600"
                : item.change > 0
                ? "text-green-600"
                : "text-gray-600"
            }`}
          >
            {item.change}%
          </Text>
          </Text>
        </View>
<View className="w-[35%] justify-center items-end">
  <Text className="text-1xl text-black font-bold">{item.symbol}</Text>
  <Text className="text-sm text-neutral-500 mt-1">
    {item.marketCap.length > 9
      ? item.marketCap.slice(0, 9)
      : item.marketCap}
  </Text>
</View>

      
      </Animated.View>
    </Pressable>
  );
};
 return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-1 bg-white">
        <View className="relative">
          {/* Header */}
          <View className="w-full flex-row justify-between items-center px-4">
            <View className="w-3/4 flex-row space-x-2">
              <View className="justify-center items-center">
                <View className="h-12 w-12 rounded-2xl overflow-hidden">
                  <Avatar
                    size={50}
                    
                    url={avatarUrl || null} 
                    onUpload={(filePath) => {
                      console.log("Uploaded avatar:", filePath);
                    }}
                  />
                </View>
              </View>

              <View>
                <Text className="text-lg font-bold">
                  Hi, {username ? username : "User"}
                </Text>
                <Text className="text-sm text-neutral-500">Have a good day</Text>
              </View>
               </View>
              <View className='py-6'>
                <View className="text-neutral-800 rounded-lg p-1">
                  <Ionicons name="menu" size={34}  color="black"/>
                </View>
              </View>
           
          </View>
        </View>
        {/* Balance */}
        <View className="mx-4 bg-neutral-800 rounded-[34px] overflow-x-hidden mt-4 mb-4">
       <View className="bg-[#0DF69E] justify-center items-center py-6 rounded-[34px]">
   <Text className="text-sm font-medium text-neutral-700">
   Total Balance

   </Text>
   <Text className="text-3xl font-bold">$2,500,00</Text>
</View>

       <View className="justify-between items-center flex-row py-4">
        {/*Send to */}
        <View className="w-1/4 justify-center items-center space-y-2">
        <View className="w-10 h-10 overflow-hidden bg-[#3B363f] rounded-full p-2" >

        <Image 
        source={require("../../../../assets/images/money-send.png")}
        style={{ width:30, height: 30 }}
          placeholder={blurhash}
       contentFit="cover"
         transition={1000}
       className="w-full h-full flex-1"
        
        />
        </View>
        <Text className="text-white">
          Send to
        </Text>
        
        </View>

        {/* Request */}
<View className="w-1/4 justify-center items-center space-y-2">
        <View className="w-10 h-10 overflow-hidden bg-[#3B363f] rounded-full p-2" >

        <Image 
        source={require("../../../../assets/images/money-receive.png")}
        style={{ width:30, height: 30 }}
          placeholder={blurhash}
       contentFit="cover"
         transition={1000}
       className="w-full h-full flex-1"
        
        />
        </View>
        <Text className="text-white">
          Request
        </Text>
        
        </View>
          {/* Top Up */}

<View className="w-1/4 justify-center items-center space-y-2">
        <View className="w-10 h-10 overflow-hidden bg-[#3B363f] rounded-full p-2" >

        <Image 
        source={require("../../../../assets/images/card-add.png")}
        style={{ width:30, height: 30 }}
          placeholder={blurhash}
       contentFit="cover"
         transition={1000}
       className="w-full h-full flex-1"
        
        />
        </View>
        <Text className="text-white">
          Top Up
        </Text>
        
        </View>
            {/* More */}
            <View className="w-1/4 justify-center items-center space-y-2">
        <View className="w-10 h-10 overflow-hidden bg-[#3B363f] rounded-full p-2" >

        <Image 
        source={require("../../../../assets/images/more.png")}
        style={{ width:30, height: 30 }}
          placeholder={blurhash}
       contentFit="cover"
         transition={1000}
       className="w-full h-full flex-1"
        
        />
        </View>
        <Text className="text-white">
          More
        </Text>
        
        </View>

       </View>


        </View>

         {/* Coins */}
    <ScrollView
  contentContainerStyle={{ paddingBottom: 100 }}
  showsVerticalScrollIndicator={false}
>
  <View className="px-4 py-8 items-center">
  {IsAllCoinsLoading ? (
    <ActivityIndicator size="large" color="black" />
  ) : (
    <FlatList
      nestedScrollEnabled={true}
      scrollEnabled={false}
      data={CoinsData.data.coins}
      keyExtractor={(item) => item.uuid}
      renderItem={renderItem}
      showsVerticalScrollIndicator={false}
    />
  )}
  </View>
</ScrollView>

      </View>
    </SafeAreaView>
  );
};


export default HomesScreen