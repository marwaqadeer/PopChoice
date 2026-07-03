import { supabase } from "../lib/config.js";

export async function searchMovies(
    embedding
) {

    const { data, error } =
      await supabase.rpc(
        "match_movies",
        {
            query_embedding: embedding,
            match_count: 1
        }
      );

    if (error) throw error;

    return data[0];
}