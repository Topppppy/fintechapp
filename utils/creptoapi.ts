import axios from 'axios';
import { XRapidAPIHost, XRapidAPIHostNews, XRapidAPIKey } from './api';

// Base API URL
const apiBaseUrl = "https://coinranking1.p.rapidapi.com";

// Coins endpoint
const coinsUrl = `${apiBaseUrl}/coins?timePeriod=24h&tiers[0]=1&orderBy=marketCap&orderDirection=desc&limit=30&offset=0`;


// Generic API call function
const CryptoApiCall = async (endpoint: string, params: Record<string, string> = {}) => {
  try {
    const response = await axios.get(endpoint, {
      params,
      headers: {
        "X-RapidAPI-Key": XRapidAPIKey,
        "X-RapidAPI-Host": XRapidAPIHost,
      },
    });

    return response.data;
  } catch (error: any) {
    console.error("API Error:", error.response?.data || error.message || error);
    return {};
  }
};

const newsUrl = "https://min-api.cryptocompare.com/data/v2/news/?lang=EN";





const NewsApiCall = async (endpoint: string) => {
  try {
    const response = await axios.get(endpoint, {
      headers: {
        "X-RapidAPI-Key": XRapidAPIKey,
        "X-RapidAPI-Host": XRapidAPIHostNews,
      },
    });
    return response.data;
  } catch (error: any) {
    console.error("API Error:", error.response?.data || error.message || error);
    return {};
  }
};



const referenceCurrencyUuid = "yhjMzLPhuIDl"; // ✅ Correct USD UUID

export const FetchAllCoins = async () => {
  const params = {
    referenceCurrencyUuid,
    timePeriod: "24h",
    "tiers[0]": "1",
    orderBy: "marketCap",
    orderDirection: "desc",
    limit: "30",
    offset: "0",
  };
  return await CryptoApiCall(`${apiBaseUrl}/coins`, params);
};

export const FetchCoinDetails = async (coinUuid: any) => {
  const params = {
    referenceCurrencyUuid,
    timePeriod: "24h",
  };
  return await CryptoApiCall(`${apiBaseUrl}/coin/${coinUuid}`, params);
};

export const FetchCoinHistory = async (coinUuid: any) => {
  const params = {
    referenceCurrencyUuid,
    timePeriod: "24h",
  };
  return await CryptoApiCall(`${apiBaseUrl}/coin/${coinUuid}/history`, params);
};


export const SearchCoin = async (search: string) => {
  const params = {
    referenceCurrencyUuid,
  };

  return await CryptoApiCall(
    `${apiBaseUrl}/search-suggestions?query=${encodeURIComponent(search)}`,
    params
  );
};
export const FetchCrytoNews = async () => {
  const data = await NewsApiCall(newsUrl);
  console.log("News Data:", data);
  return data;
}



