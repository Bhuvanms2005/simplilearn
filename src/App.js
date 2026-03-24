import { useState } from "react";
import SearchBar from "./components/SearchBar";
import MovieList from "./components/MovieList";
import Loader from "./components/Loader";
import ErrorMessage from "./components/ErrorMessage";
import { fetchMovies } from "./services/api";

function App() {
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

 const handleSearch = async (query, type) => {
  setLoading(true);
  setError("");

  try {
    const data = await fetchMovies(query, type);

    if (data.Response === "True") {
      setMovies(data.Search);
    } else {
      setMovies([]);
      setError(data.Error);
    }
  } catch (err) {
    setError("Something went wrong!");
  }

  setLoading(false);
};

  return (
  <div style={{ textAlign: "center", fontFamily: "Arial" }}>
    <h1>🎬 Streamify</h1>

    <SearchBar onSearch={handleSearch} />

    {loading && <Loader />}
    {error && <ErrorMessage message={error} />}
    {!loading && !error && <MovieList movies={movies} />}
  </div>
);
}

export default App;