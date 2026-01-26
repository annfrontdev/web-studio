import { createClient } from "@supabase/supabase-js";

export function useSupabase() {
    const runtimeConfig = useRuntimeConfig()
    return createClient(runtimeConfig.public.supabaseUrl, runtimeConfig.public.supabaseKey);
}