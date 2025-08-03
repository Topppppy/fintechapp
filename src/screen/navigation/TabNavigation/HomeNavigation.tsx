import { TransitionPresets, createStackNavigator } from '@react-navigation/stack';
import React from 'react';

import CoinDetailsScreen from '../../stacks/CoinDetailsScreen';
import HomesScreen from '../../tabs/home/HomesScreen';











const Stack = createStackNavigator();

const HomeNavigation = () => {
  return (
    <Stack.Navigator
    screenOptions={{
      headerShown: false,
      ...TransitionPresets.SlideFromRightIOS,
      animation: "slide_from_right",
      gestureEnabled:true,
      gestureDirection:"horizontal"
    }}
    >


      <Stack.Screen name="HomesScreen" component={HomesScreen} />
      <Stack.Screen name="CoinDetails" component={CoinDetailsScreen} />

    </Stack.Navigator>
  
  
  )
}

export default HomeNavigation