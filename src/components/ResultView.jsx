export default function ResultView({ movie, explanation, goAgain }) {
    return (
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>

            <h2>
                {movie.title}
            </h2>

            <p>
                {movie.release_year}
            </p>

            <div style={{ background: "#0f172a", padding: "10px", borderRadius: "8px" }}>
                <p>
                {movie.content}
                </p>
            </div>
            

            <h3>
                Why We Recommend It
            </h3>

            <p>
                {explanation}
            </p>

            <button 
              onClick={goAgain}
            >
                Go Again
            </button>

        </div>
    );
}