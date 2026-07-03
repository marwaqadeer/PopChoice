export default function QuestionsView({
    favoriteMovie,
    setFavoriteMovie,
    reason,
    setReason,
    mood,
    setMood,
    tone,
    setTone,
    loading,
    handleSubmit
}) {

    return (
        <form onSubmit={handleSubmit}>

            <input
              type="text"
              placeholder="Favorite Movie"
              value={favoriteMovie}
              onChange={(e) =>
                setFavoriteMovie(e.target.value)
              }
            />

            <textarea
              placeholder="Why do you enjoy it?"
              value={reason}
              onChange={(e) =>
                setReason(e.target.value)
              }
            />

            <select
              value={mood}
              onChange={(e) =>
                setMood(e.target.value)
              }
            >
                <option value="">
                    Select
                </option>

                <option value="new">
                    New
                </option>

                <option value="classic">
                    Classic
                </option>
            </select>

            <select
              value={tone}
              onChange={(e) =>
                setTone(e.target.value)
              }
            >
                <option value="">
                    Select
                </option>

                <option value="fun">
                    Fun
                </option>

                <option value="serious">
                    Serious
                </option>
            </select>

            <button disabled={loading}>
                {
                    loading 
                      ? "Finding Your Perfect Movie..."
                      : "Recommend Movie"
                }
            </button>

        </form>
    );
}