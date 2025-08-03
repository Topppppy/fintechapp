import { useUserStore } from "@/store/UserStore";
import { NavigationContainer } from "@react-navigation/native";


import { createStackNavigator, TransitionPresets } from "@react-navigation/stack";
import React from "react";
import AuthNavigation from "./AuthNavigation";
import TabNavigation from "./TabNavigation";
import NewsNavigation from "./TabNavigation/NewsNavigation";

const Stack = createStackNavigator();

const RootNavigation = () => {
const store = useUserStore();  
const session = store?.session;


  return (
    <NavigationContainer>
       
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
          animation: "slide_from_right",
          gestureEnabled: true,
          gestureDirection: "horizontal",
        }}
      >
        {session?.user ? (
          <>
           <Stack.Screen name="TabNavigation" component={TabNavigation} />
                 <Stack.Screen name="NewsNavigation" component={NewsNavigation} /> 
          </>
     
        ) : (
          <Stack.Screen name="AuthNavigation" component={AuthNavigation} />
        )}
              

      </Stack.Navigator>

    </NavigationContainer>
  );
};

export default RootNavigation;

