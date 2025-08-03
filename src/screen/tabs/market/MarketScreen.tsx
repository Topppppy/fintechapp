import { useNavigation } from '@react-navigation/native';
import { useQuery } from '@tanstack/react-query';
import { Image } from 'expo-image';
import numeral from "numeral";
import React, { useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, ScrollView, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FetchAllCoins } from '../../../../utils/creptoapi';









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
const MarketScreen = () => {

const [topGainers, setTopGainers] = useState([]);
const [topLoser, setTopLoser] = useState([]);
const [active, setActive] = useState("all");

const allCoins = () => {
  setActive("all")
}

const calculateTopGainers = () => {
  setActive("gainers");

const gainers = CoinsData.data.coins.filter(
  (coin: { change: string; }) => parseFloat(coin.change) > 0
);

setTopGainers(gainers);

}

const calculateTopLosers = () => {
  setActive("losers");

const losers = CoinsData.data.coins.filter(
  (coin: { change: string; }) => parseFloat(coin.change) < 0
);

setTopLoser(losers);

}




 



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
         <View className=" w-full flex-row  items-center pb-4 px-4">
         <View className="w-3/5 flex-row space-x-2 ">
          <View>
            <Text className="text-3xl font-bold">Market</Text>
          </View>
         </View>

         </View>

    <View className="px-4 flex-row justify-between items-center pb-4">
      {/* All */}
      <Pressable 
      className={`w-1/4 justify-center items-center p-1 ${
        active === "all" ? "border-b-4 border-blue-500": ""
      } `}
      onPress={allCoins}
      >
        <Text className={`text-lg ${active === "all" ? "font-extrabold" : ""}`}>
          All
        </Text>

      </Pressable>

    {/* Gainer */}
       <Pressable 
      className={`w-1/4 justify-center items-center p-1 ${
        active === "gainers" ? "border-b-4 border-blue-500": ""
      } `}
      onPress={calculateTopGainers}
      >
        <Text className={`text-lg ${active === "gainers" ? "font-extrabold" : ""}`}>
          Gainers
        </Text>

      </Pressable>

    { /*Loser */}
    
       <Pressable 
      className={`w-1/4 justify-center items-center p-1 ${
        active === "losers" ? "border-b-4 border-blue-500": ""
      } `}
      onPress={calculateTopLosers}
      >
        <Text className={`text-lg ${active === "losers" ? "font-extrabold" : ""}`}>
          Losers
        </Text>

      </Pressable>
    




    </View>


        </View>
     
      

         {/* Coins */}
    <ScrollView
  contentContainerStyle={{ paddingBottom: 100 }}
  showsVerticalScrollIndicator={false}
>
  <View className="px-4 py-8 items-center">
     {/* All */}
  {
    active === "all" && (
      <View className="px-4 items-center">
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
    )}

    {/* Gainers */}

 {
    active === "gainers" && (
      <View className="px-4 items-center">
     {IsAllCoinsLoading ? (
    <ActivityIndicator size="large" color="black" />
  ) : (
    <FlatList
      nestedScrollEnabled={true}
      scrollEnabled={false}
      data= { active === "gainers" ? topGainers : CoinsData.data.coins}
      keyExtractor={(item) => item.uuid}
      renderItem={renderItem}
      showsVerticalScrollIndicator={false}
    />
  )}
      </View>
    )
  }

{/* Losers */}
 {
    active === "losers" && (
      <View className="px-4 items-center">
     {IsAllCoinsLoading ? (
    <ActivityIndicator size="large" color="black" />
  ) : (
    <FlatList
      nestedScrollEnabled={true}
      scrollEnabled={false}
      data= { active === "losers" ? topLoser : CoinsData.data.coins}
      keyExtractor={(item) => item.uuid}
      renderItem={renderItem}
      showsVerticalScrollIndicator={false}
    />
  )}
      </View>
    )
  }


  </View>
</ScrollView>

      </View>
    </SafeAreaView>
  );
};

export default MarketScreen;