import { supabase } from "@/lib/supabase";
import { useUserStore } from "@/store/UserStore";

export default function useSupaBaseAuth() {
  const { session, setSession, setUser } = useUserStore();

  async function signInWithEmail(email: string, password: string) {
    const { error, data } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    return {
      error,
      data,
    };
  }

  async function signUpWithEmail(email: string, password: string) {
    const { error, data } = await supabase.auth.signUp({
      email,
      password,
    });

  if (data.session) {
  setSession(data.session);
  setUser(data.user);
}

    return {
      error,
      data,
    };
  }

  async function signOut() {
    const { error } = await supabase.auth.signOut();

    if (!error) {
      setSession(null);
      setUser(null);
    }
    return {
      error,
    };
  }

  async function getUserProfile() {
    if (!session?.user) throw new Error("No user on the session");

    const { data, error, status } = await supabase
      .from("users") // ✅ corrected from "profile"
      .select("*")
      .eq("id", session?.user.id)
      .single();

    return {
      data,
      error,
      status,
    };
  }

  async function updateUserProfile(
    email: string // Adjust fields as needed
  ) {
    if (!session?.user) throw new Error("No user on the session");

    const updates = {
      id: session?.user.id,
      email,
      updated_at: new Date(),
    };

    const { error, data, status } = await supabase
      .from("users") // ✅ corrected from "profiles"
      .upsert([updates]);

    return {
      error,
      data,
      status,
    };
  }

  return {
    signInWithEmail,
    signUpWithEmail,
    signOut,
    getUserProfile,
    updateUserProfile,
  };
}
