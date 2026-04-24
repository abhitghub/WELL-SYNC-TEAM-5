import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.REACT_APP_SUPABASE_URL;
const supabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY;

/**
 * 🛠️ DEBUG LOGS
 * These help confirm if Create React App is actually loading the .env
 */
console.log("Supabase URL loaded:", supabaseUrl ? "YES" : "NO");
console.log("Supabase Key loaded:", supabaseAnonKey ? "YES" : "NO");

let supabase;

if (!supabaseUrl || !supabaseAnonKey || supabaseUrl.includes("your-project-id") || supabaseUrl === "") {
  console.error("❌ SUPABASE CONFIGURATION ERROR: Missing or placeholder keys in frontend/.env");
  
  // Mock fallback to prevent crash
  supabase = {
    auth: {
      getSession: async () => ({ data: { session: null }, error: null }),
      onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => {} } } }),
      signInWithPassword: async () => ({ error: { message: "Supabase not configured in .env" } }),
      signUp: async () => ({ error: { message: "Supabase not configured in .env" } }),
      signOut: async () => ({ error: { message: "Supabase not configured in .env" } }),
    }
  };
} else {
  supabase = createClient(supabaseUrl, supabaseAnonKey);
}

export default supabase;
