import { useSupabase } from "../../utils/supabase";

export default defineEventHandler(async (event) => {
    const id = getRouterParam(event, 'id')

    const supabase = useSupabase()

    const { data, error } = await supabase.from('services').select().eq('id', id).single()

    if (error) throw error;

    return data;
})