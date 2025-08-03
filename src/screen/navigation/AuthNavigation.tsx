import { createStackNavigator, TransitionPresets } from '@react-navigation/stack';
import React from 'react';
import LoginScreen from '../auth/LoginScreen';
import RegistrationScreen from '../auth/RegisterScreen';
import SplashScreen from '../auth/SplashScreen';
import WelcomeScreen from '../auth/WelcomeScreen';
import CoinDetailsScreen from '../stacks/CoinDetailsScreen';
import Profile from '../tabs/profile/Profile';




const Stack = createStackNavigator();

const AuthNavigation = () => {
  return (
    <Stack.Navigator screenOptions={{ 
      headerShown: false ,
    ...TransitionPresets.SlideFromRightIOS,
    animation: 'slide_from_right',
   gestureEnabled: true,
    gestureDirection: "horizontal",
    
    
    
    }}
     >
      <Stack.Screen name="Splash" component={SplashScreen} 
     
      />
        <Stack.Screen name="Welcome" component={WelcomeScreen} />
     <Stack.Screen name="Login" component={LoginScreen} />
         <Stack.Screen name="Register" component={RegistrationScreen} />
            <Stack.Screen name="CoinDetails" component={CoinDetailsScreen} />
            <Stack.Screen name="ProfileScreen" component={Profile} />
            
        
    </Stack.Navigator>
  );
};

export default AuthNavigation;