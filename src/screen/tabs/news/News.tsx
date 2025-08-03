import { NewsStackParamList } from '@/types/Navigation'
import { FetchCrytoNews } from '@/utils/creptoapi'
import { StackNavigationProp } from '@react-navigation/stack'
import { useQuery } from '@tanstack/react-query'
import { Image } from 'expo-image'
import { useNavigation } from 'expo-router'
import React from 'react'
import { ActivityIndicator, FlatList, Pressable, Text, View } from 'react-native'
import { BookmarkSquareIcon } from 'react-native-heroicons/outline'
import { heightPercentageToDP as hp } from "react-native-responsive-screen"


import { SafeAreaView } from 'react-native-safe-area-context'

const News = () => {
  const { data: newsData, isLoading } = useQuery({
    queryKey: ['cryptonews'],
    queryFn: FetchCrytoNews,
  });
type NewsScreenNavigationProp = StackNavigationProp<NewsStackParamList, 'NewsS'>;
const navigation = useNavigation<NewsScreenNavigationProp>();



  //const navigation = useNavigation();

 const handleClick = (item: any) => {
 navigation.navigate('NewsDetails', { item });

};


  const renderItem = ({ item, index }: { item: any; index: number }) => {
    return (
      <Pressable
        className="mb-4 mx-4 space-x-1"
        key={index}
        onPress={() => handleClick(item)}
      >
        <View className="flex-row justify-start w-full shadow-sm">
          <View className="items-start justify-start w-[20%]">
            <Image
              source={{
                uri: item.imageurl,
              }}
              style={{
                width: hp(9),
                height: hp(10),
              }}
              resizeMode="cover"
              className="rounded-lg"
            />
          </View>

          <View className="w-[70%] pl-4 justify-center space-x-1">
            <Text className="text-base font-semibold text-black dark:text-white">
              {item.title}
            </Text>
            <Text className="text-sm text-gray-500 dark:text-gray-300 mt-1">
              {item.body?.slice(0, 80)}...
            </Text>
          </View>
             {/* Bookmark */}
        <View className="w-[10%] justify-center">
          <BookmarkSquareIcon color="gray" />
        </View>
        </View>
     
      </Pressable>
    );
  };

  return (
    <SafeAreaView className="bg-white dark:bg-neutral-800 flex-1">
      {/* Header */}
      <View className="w-full flex-row justify-between items-center px-4 pb-4">
        <Text className="text-3xl font-bold text-black dark:text-white">Crypto News</Text>
      </View>

      {/* News List */}
      <View className="flex-1">
        {isLoading ? (
          <ActivityIndicator size="large" color="black" />
        ) : newsData?.Data?.length > 0 ? (
          <FlatList
            data={newsData.Data}
            keyExtractor={(_, index) => index.toString()}
            renderItem={renderItem}
            showsVerticalScrollIndicator={false}
          />
        ) : (
          <Text className="text-center mt-4 text-gray-500">No news available</Text>
        )}
      </View>
    </SafeAreaView>
  );
};

export default News;