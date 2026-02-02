import { useSupabase } from "../../utils/supabase";

export default defineEventHandler(async (event) => {
    const id = getRouterParam(event, 'id')
    const body = await readBody(event)
    
    if (!id) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Missing id'
        })
    }

    const supabase = useSupabase()

    const { data, error } = await supabase
        .from('services')
        .update(body)
        .eq('id', id)
        .select()

    if (error) throw error;

    return data;
})