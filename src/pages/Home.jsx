// Homepage & Map()
import MovieCard from "../components/MovieCard";
// hook
import { useState } from "react";
import "../css/Home.css";

// nampilin beberapa banyak movie sama bisa search movie
function Home() {
  // state buat semisal ngelakuin searching dia bakal update langsung movie nya
  // state itu ibaratnya kek logic nya dia nanti bakal gimana
  // setiap perubahan state semua component nya bakalan re rendered
  const [searchQuery, setSearchQuery] = useState("");
  // array of different movies
  // rendering lots of movies dynamically
  const movies = [
    { id: 1, title: "John Wick", release_date: "2020" },
    { id: 2, title: "Terminator", release_date: "2020" },
    { id: 3, title: "The Matrix", release_date: "2020" },
  ];

  //   making a function for the onSubmit search form
  const handleSearch = (e) => {
    // prevent default behaviour so it doesnt actually update the page
    // intinya enggak nge reload page dari ulang pas di submit
    e.preventDefault();
    alert(searchQuery);
    setSearchQuery("");
  };
  //   display all movies
  return (
    <div className="home">
      {/* form search */}
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          placeholder="Search for Movies...."
          className="search-input"
          value={searchQuery}
          //   this onchange is to update everytime u search something and get the data
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        {/* button for submitting the search form */}
        <button type="submit" className="search-button">
          Search
        </button>
      </form>
      {/* render array dynamically */}
      <div className="movies-grid">
        {movies.map(
          (movie) =>
            // displaying components every single movies
            // conditional rendering biar judul yg dicari itu yg muncul aja
            // jadi pas nyari judul lgsg muncul kalau enggak nyari display semua
            movie.title.toLowerCase().startsWith(searchQuery) && (
              <MovieCard movie={movie} key={movie.id} />
            )
        )}
      </div>
    </div>
  );
}

export default Home;
