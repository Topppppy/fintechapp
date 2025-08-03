import { TransitionPresets, createStackNavigator } from '@react-navigation/stack';
import React from 'react';


import SearchScreen from '../../tabs/search/SearchScreen';

const Stack = createStackNavigator();

const SearchNavigation = () => {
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


        <Stack.Screen name="SearchS" component={SearchScreen} />
    

    </Stack.Navigator>
  
  
  )
}

export default SearchNavigation