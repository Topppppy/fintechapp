import { FetchCoinDetails, FetchCoinHistory } from "@/utils/creptoapi";
import { Entypo, MaterialIcons } from '@expo/vector-icons';
import { RouteProp, useNavigation, useRoute } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { Circle, useFont } from "@shopify/react-native-skia";
import { useQuery } from "@tanstack/react-query";
import { format } from "date-fns";
import { Image } from "expo-image";
import numeral from "numeral";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, Pressable, Text, View } from "react-native";
import { SharedValue } from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  CartesianChart, Line, useChartPressState,
} from "victory-native";


type RootStackParamList = {
  CoinDetails: { coinUuid: string };
};



type CoinDetailsRouteProp = RouteProp<RootStackParamList, 'CoinDetails'>;
type CoinDetailsNavigationProp = StackNavigationProp<RootStackParamList, 'CoinDetails'>;



const CoinDetailsScreen = () => {









const [lineData, setLineData] = useState<ChartPoint[] | null>(null);
  const [item , setItem] = useState<any>({})
  const route = useRoute<CoinDetailsRouteProp>();
const navigation = useNavigation<CoinDetailsNavigationProp>();
const { coinUuid } = route.params;
 
type ChartPoint = {
  timestamp: number;
  price: number;
};




const font = useFont (
  require("../../../assets/fonts/PlusJakartaSans-Regular.ttf"),12
)

const {state, isActive} = useChartPressState({ x:0, y: {price: 0 } })

function ToolTip({x , y} : {x: SharedValue<number>; y: SharedValue<number>})
{
 return < Circle cx={x} cy={y} r={8} color="red" />
}
const blurhash = "L5H2EC=PM+yV0g-mq.wG9c010J}I";

 const {data: CoinsDetails, isLoading: CoinDetailsLoading} = useQuery ({
      queryKey: ["CoinDetails",],
      queryFn: () => coinUuid && FetchCoinDetails(coinUuid),
  })


 const {data: CoinsHistory, isLoading: CoinHistoryLoading} = useQuery ({
      queryKey: ["CoinHistory",],
      queryFn: () => coinUuid && FetchCoinHistory(coinUuid),
  });
 useEffect(() => {
  const history = CoinsHistory?.data?.history;
  const coin = CoinsDetails?.data?.coin;

  if (Array.isArray(history)) {
    const datasets = history.map((item: any) => ({
      price: parseFloat(item.price),
      timestamp: item.timestamp,
    }));
    setLineData(datasets);
  }

  if (coin) {
    setItem(coin);
  }
}, [CoinsDetails, CoinsHistory]);



  return (
    <View className="flex-1">
     
     {
      CoinDetailsLoading || CoinHistoryLoading ? (
        <View className="absolute z-50 h-full w-full justify-center items-center">
         <View className="w-full h-full justify-center items-center bg-black opacity-[0.45] ">

         </View>
         <View className="absolute">
          <ActivityIndicator size="large" color="white"/>
         </View>
        </View> 
      ):
      (
        <SafeAreaView>
       <View className="flex-row items-center justify-between px-4 py-2">
  {/* Back Button - Left */}
  <Pressable
    className="border-2 border-neutral-500 rounded-full p-1"
    onPress={() => navigation.goBack()}
  >
    <MaterialIcons name="keyboard-arrow-left" size={24} color="gray" />
  </Pressable>

  {/* Symbol - Center */}
  <Text className="font-bold text-lg text-center">{item.symbol}</Text>

  {/* Dots Menu - Right */}
  <Pressable className="border-2 border-neutral-500 rounded-full p-1">
    <Entypo name="dots-three-horizontal" size={24} color="gray" />
  </Pressable>
</View>

   <View className="px-4 justify-center items-center py-2">
   <Text className={`font-extrabold text-2xl`}>
    {numeral(parseFloat(item?.price)).format("$0,0.00") }
   </Text>
   </View>
       {
        item && (
          <View className="flex-row justify-center items-center space-x-2 px-4 py-2">
            <View className="flex-row w-full h-full py-4 items-center">
              <View className="w-[16%]">
                <View className="w-10 h-10">
                   <Image 
                     source={require("../../../assets/images/money-receive.png")}
                     style={{ width:30, height: 30 }}
                      placeholder={blurhash}
                      contentFit="cover"
                     transition={1000}
                     className="w-full h-full flex-1"
                         />

                </View>
              </View>
              <View className="w-[55] justify-start items-start ">
                <Text>{item.name}</Text>
                <View className="flex-row justify-center items-center space-x-2">
                  <Text className="font-medium text-sm text-neutral-500"> 
                    {numeral(parseFloat(item?.price)).format("$0,0.00")}
                    </Text>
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
                </View>
              </View>
                <View className="w-[35%] justify-center items-end">
                  <Text className="text-1xl text-black font-bold">{item.symbol}</Text>
                  <Text className="text-sm text-neutral-500 mt-1">
                    {item.marketCap?.length > 9
                      ? item.marketCap.slice(0, 9)
                      : item.marketCap}
                  </Text>
                </View>
            </View>
          </View>
        )
       }
</SafeAreaView>
      )}
<View style={{ height: 400, paddingHorizontal: 10 }}>


{lineData && (
  <CartesianChart<ChartPoint, "timestamp", "price">
  chartPressState={state}
  axisOptions={{
    font,
    tickCount: 8,
    labelOffset: { x: -1, y: 0 },
    labelColor: "green",
    formatXLabel: (ms) => format(new Date(ms * 1000), "MM/dd"),
  }}
  data={lineData}
  xKey="timestamp"
  yKeys={["price"]}

>
  {({ points }) => (
    <>
      <Line points={points.price} color="green" strokeWidth={2} />
      {isActive && (
        <ToolTip x={state.x.position} y={state.y.price.position} />
      )}
    </>
  )}
</CartesianChart>

)}

</View>


<View className="px-4 py-4">
{/* All time High */}
<View className="flex-row justify-between">
  <Text className="text-base font-bold text-neutral-500">All Time High</Text>
   <Text className={`font-extrabold text-base`}>
    {numeral(parseFloat(item?.allTimeHigh?.price)).format("$0,0.00") }
   </Text>
</View>

{/* Numbers of Market */}
<View className="flex-row justify-between">
  <Text className="text-base font-bold text-neutral-500">Number of Markets</Text>
   <Text className={`font-bold text-base`}>
    {numeral(parseFloat(item?.numberOfMarkets)).format("$0,0.00") }
   </Text>
</View>
{/* Number of Exchanges */}
<View className="flex-row justify-between">
  <Text className="text-base font-bold text-neutral-500">Number of Exchanges</Text>
   <Text className={`font-bold text-base`}>
    {numeral(parseFloat(item?.numberOfExchanges)).format("$0,0.00") }
   </Text>
</View>

</View>

    </View>
  )
}

export default CoinDetailsScreen