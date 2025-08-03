import { TransitionPresets, createStackNavigator } from '@react-navigation/stack';
import React from 'react';

import Profile from '../../tabs/profile/Profile';

const Stack = createStackNavigator();

const ProfileNavigation = () => {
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


        <Stack.Screen name="ProfileScreen" component={Profile} />
    

    </Stack.Navigator>
  
  
  )
}

export default ProfileNavigation