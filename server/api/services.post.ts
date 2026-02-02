import { useSupabase } from "../utils/supabase";

export default defineEventHandler(async (event) => {
    const body = await readBody(event)

    const supabase = useSupabase()

    const { error } = await supabase
        .from('services')
        .insert(body)

    if (error) throw error;
})
