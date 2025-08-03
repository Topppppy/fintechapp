import { HomesNavigationType, ScreenNavigationType } from '@/types/Navigation';
import { SearchCoin } from '@/utils/creptoapi';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { Image } from 'expo-image';
import { debounce } from "lodash";
import numeral from 'numeral';
import React, { useCallback, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, Text, TextInput, View } from 'react-native';
import { XMarkIcon } from "react-native-heroicons/outline";
import Animated, { FadeInDown } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';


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

const SearchScreen = () => {
const [loading , setLoading]= useState(false);
const [results, setResult] = useState<any>([]);



const {navigate } : NavigationProp<ScreenNavigationType> = useNavigation();

const {navigate: navigateHome } : NavigationProp<HomesNavigationType> = useNavigation();

const handleSearch = async (search: string) => {
  if(search && search.length) {
    setLoading(true);
 try {
    const results = await SearchCoin(search)
    if(results) {
      setResult(results)
    }
 } catch (error) {
  console.log(error)
  setResult([])
  setLoading(false)
 } finally {
   setLoading(false)

 }

  } 
}

const handleTextDebounce = useCallback(debounce(handleSearch,400), [])

const renderItem = ({ item, index }: { item: Coin; index: number }) => {
  return (
    <Pressable className="w-full flex-row py-4 items-center px-4"
  onPress={() => navigate("CoinDetails", { coinUuid: item.uuid })}

  key={item.uuid}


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
             
          </Text>
        </View>
<View className="w-[35%] justify-center items-end">
  <Text className="text-1xl text-black font-bold">{item.symbol}</Text>
  <Text className="text-sm text-neutral-500 mt-1">
    {item?.marketCap?.length > 9
      ? item.marketCap.slice(0, 9)
      : item.marketCap}
  </Text>
</View>

      
      </Animated.View>
    </Pressable>
  );
};


  return (
    <SafeAreaView className="bg-white flex-1">
      {/* Header */}
   <View className="w-full flex-row justify-between items-center px-4 pb-4">
    <View className='w-3/4 flex-row space-x-2'>
    <Text className="text-3xl font-bold">Search</Text>

    </View>

   </View>
{/* Search Field */}

<View className="mx-4 mb-3 flex-row p-2 border-2 justify-between items-center bg-white rounded-lg shadow-sm">
  <TextInput 
  onChangeText={handleTextDebounce}
  placeholder="Search for your coins"
  placeholderTextColor="gray"
  className="pl-2 font-medium flex-1 text-black tracking-wider"
  />

  <Pressable onPress={() => navigateHome("Homes")}>
<XMarkIcon  size="25" color="black"  />
  </Pressable>
  
</View>

<View className="mt-4">
  {
    loading ? (
      <View>
   <ActivityIndicator  size="large" color="#164bd8" />
    </View>

    ): (
  <FlatList 
  data={results?.data?.coins}
  keyExtractor = {(item) => item.uuid }
  renderItem={renderItem}
showsVerticalScrollIndicator={false}
  
  />
    )
  }
</View>

    </SafeAreaView>
  )
}

export default SearchScreen


