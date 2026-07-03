import { openai } from "../lib/config.js";

export async function generateExplanation(
    preferences,
    movie
) {

    const response =
      await openai.chat.completions.create({
        model:
          "meta-llama/llama-3.1-8b-instruct",

        messages: [
            {
                role: "system",
                content:
                  "You are a movie recommendation expert."
            },

            {
                role: "user",
                content: `
                User Preferences: 

                ${preferences}

                Movie:

                ${movie.title}

                Description: 

                ${movie.content}

                Explain briefly why this movie is a good recommendation.
                `

            }
        ]
      });

      return response
        .choices[0]
        .message.content;
}