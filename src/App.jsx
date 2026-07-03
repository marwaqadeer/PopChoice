import { useState } from "react";

import QuestionsView from "./components/QuestionsView";

import ResultView from "./components/ResultView";

import { createEmbedding } from "./utils/createEmbedding";

import { searchMovies } from "./utils/searchMovies";

import { generateExplanation } from "./utils/generateExplanation";

function App() {

  const [favoriteMovie,
  setFavoriteMovie] = useState("");

  const [reason, 
  setReason] = useState("");

  const [mood, 
  setMood] = useState("");

  const [tone, 
  setTone] = useState("");

  const [loading,
  setLoading] = useState(false);

  const [movie,
  setMovie] = useState(null);

  const [explanation,
  setExplanation] = useState("");

  const [error, 
  setError] = useState("");

  async function handleSubmit(e) {

    e.preventDefault();

    setLoading(true);

    setError("");

    try {

      const preferences = `
      My favorite movie is 
      ${favoriteMovie}.

      I enjoy it because
      ${reason}.

      I want something
      ${mood}.

      I prefer something
      ${tone}.
      `;

      console.log("Loading...");

      const embedding =
        await createEmbedding(
          preferences
        );

      console.log("Embedding generated");

      const bestMovie =
        await searchMovies(
          embedding
        );

      console.log("Best movie found");

      const aiExplanation =
        await generateExplanation(
          preferences,
          bestMovie
        );

      console.log("GPT explanation generated");

      setMovie(bestMovie);

      setExplanation(
        aiExplanation
      );

    } catch (err) {

      console.error(err);

      setError(
        "Something went wrong. Please try again."
      );

    } finally {

      setLoading(false);
    }
  }

  function goAgain() {

    setMovie(null);

    setFavoriteMovie("");

    setReason("");

    setMood("");

    setTone("");

    setExplanation("");

    setError("");
  }

  return (

    <main>

      <h1>PopChoice</h1>

      {error && <p>{error}</p>}

      {
        movie
        ?

        <ResultView
          movie={movie}
          explanation={explanation}
          goAgain={goAgain}
        />

        :

        <QuestionsView
          favoriteMovie={favoriteMovie}
          setFavoriteMovie={setFavoriteMovie}
          reason={reason}
          setReason={setReason}
          mood={mood}
          setMood={setMood}
          tone={tone}
          setTone={setTone}
          loading={loading}
          handleSubmit={handleSubmit}
        />
      }

    </main>
  );
}

export default App;