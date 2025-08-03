

// types

type AuthNavigationType = {
  Welcome: undefined; 
  Login: undefined;
  Register: undefined;
  Splash: undefined;
};

type TabNavigationType = {
    Home: undefined;
}

type SplashNavigationType = {
    Welcome:undefined
};

type ScreenNavigationType = {
  CoinDetails: {coinUuid: string};
}

export type RootStackParamList = {
  Home: undefined;
  CoinDetails: { coinUuid: string };
};
export type NewsStackParamList = {
  NewsS: undefined;
  NewsDetails: { item: any }; 
};


type HomesNavigationType = {
  Homes:undefined
  CoinDetails : undefined
}
type SearchNavigationType = {
  SearchS:undefined
  
}


//export type RootStackParamList = {
 // Splash: undefined;
  //Welcome: undefined;
  //Login: undefined;
 // Register: undefined;
//};