// Homepage & Map()
import MovieCard from "../components/MovieCard";
// hook
import { useState, useEffect } from "react";
import { searchMovies, getPopularMovies } from "../services/api";
import "../css/Home.css";

// nampilin beberapa banyak movie sama bisa search movie
function Home() {
  // state buat semisal ngelakuin searching dia bakal update langsung movie nya
  // state itu ibaratnya kek logic nya dia nanti bakal gimana
  // setiap perubahan state semua component nya bakalan re rendered
  const [searchQuery, setSearchQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  // pass function dan pass some arrays
  // intinya kalau di dalem [] enggak ada yaudah dia gk bakal jalanin apa2
  // common make useeffect buat manggil api
  // useEffect ini buat loading semua movie nya
  useEffect(() => {
    const loadPopularMovies = async () => {
      try {
        const popularMovies = await getPopularMovies();
        setMovies(popularMovies);
      } catch (err) {
        console.log(err);
        setError("Failed to load movies... ");
      } finally {
        setLoading(false);
      }
    };

    loadPopularMovies();
  }, []);

  //   making a function for the onSubmit search form
  const handleSearch = async (e) => {
    // prevent default behaviour so it doesnt actually update the page
    // intinya enggak nge reload page dari ulang pas di submit
    e.preventDefault();
    if (!searchQuery.trim()) return;
    if (loading) return;

    // semisal kalau kita search ada input nya atau ada string atau karakter
    setLoading(true);
    try {
      const searchResults = await searchMovies(searchQuery);
      setMovies(searchResults);
      setError(null);
    } catch (err) {
      console.log(err);
      setError("Failed to search movies...");
    } finally {
      setLoading(false);
    }
  };

  //   display all movies
  return (
    <div className="home">
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          placeholder="Search for movies..."
          className="search-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button type="submit" className="search-button">
          Search
        </button>
      </form>

      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <div className="loading">Loading...</div>
      ) : (
        <div className="movies-grid">
          {movies.map((movie) => (
            <MovieCard movie={movie} key={movie.id} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;
