import { useSupabase } from "../utils/supabase";

export default defineEventHandler(async () => {    
    const supabase = useSupabase()

    const { data, error } = await supabase.from('services').select()

    if (error) throw error;

    return data;
})