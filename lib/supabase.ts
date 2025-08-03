//import AsyncStorage from "@react-native-async-storage/async-storage"; // ✅ required
import { createClient } from "@supabase/supabase-js";
import "react-native-url-polyfill/auto";

const supabaseUrl = 'https://kfiptkqmfqcronwctusr.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtmaXB0a3FtZnFjcm9ud2N0dXNyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTMxODIzNDIsImV4cCI6MjA2ODc1ODM0Mn0.zghstCojCI4XeI64DyRDGE5iLNAqXpmdc3Z1Owcrzhc';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
   // storage: AsyncStorage, // ✅ enable session persistence
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});


