import { useSupabase } from "../../utils/supabase";

export default defineEventHandler(async (event) => {
    const id = getRouterParam(event, 'id')


    if (!id) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Missing id'
        })
    }

    const supabase = useSupabase()

    const { data, error } = await supabase
        .from('services')
        .delete()
        .eq('id', id)

    if (error) throw error;

    return data;
})