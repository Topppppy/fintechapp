import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { StatusBar } from "expo-status-bar";
import React, { useEffect } from "react";
import { ActivityIndicator, View } from "react-native";
import styled from "styled-components/native";
import "./global.css";

import useCachedResources from "./hooks/useCachedResources";
import RootNavigation from "./src/screen/navigation/RootNavigation";
import { useHydrated, useUserStore } from "./store/UserStore";

const App = () => {
  const isLoadingComplete = useCachedResources();
  const queryClient = new QueryClient();
  const isHydrated = useHydrated();

  const {session, user } = useUserStore();

     useEffect(()=> console.log(user, session),[user, session]);

  if (!isLoadingComplete || !isHydrated) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <Container>
      <StatusBar style="auto" />
     <QueryClientProvider client={queryClient}>
      <RootNavigation />
      </QueryClientProvider>
    </Container>
  );
};

export default App;

const Container = styled(View)`
  flex: 1;
`;


