import dotenv from "dotenv";
dotenv.config();

import movies from "./src/data/content.js";
import { createEmbedding } from "./src/utils/createEmbedding.js";
import { supabase } from "./src/lib/config.js";

async function uploadMovies() {

    for (const movie of movies) {

        const embedding = 
          await createEmbedding(movie.content);

        const { error } = await supabase
          .from("movies")
          .insert({
            title: movie.title,
            release_year: movie.releaseYear,
            content: movie.content,
            embedding
          });
        if (error) {
            console.error(error);
        }

        console.log(movie.title);
    }
}

uploadMovies();